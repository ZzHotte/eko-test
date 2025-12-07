import {
  pgTable,
  text,
  serial,
  integer,
  boolean,
  timestamp,
  real,
  decimal,
  foreignKey,
  varchar,
  uuid,
  jsonb,
  pgEnum,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const institutionType = pgEnum("institution_type", [
  "GOVERNMENT",
  "UNIVERSITY",
  "COMPANY",
  "NGO",
]);
export const userRole = pgEnum("user_role", [
  "ADMIN",
  "STAFF",
  "STUDENT",
  "CITIZEN",
  "UNASSIGNED",
]);
export const USER_TYPES = {
  INDIVIDUAL: "INDIVIDUAL",
  BUSINESS: "BUSINESS",
  GOVERNMENT: "GOVERNMENT",
  EDUCATION: "EDUCATION",
} as const;

export const userTypeSchema = z.enum([
  "INDIVIDUAL",
  "BUSINESS",
  "GOVERNMENT",
  "EDUCATION",
]);

export type UserType = z.infer<typeof userTypeSchema>;

// Extended user table with type-specific fields
export const users = pgTable(
  "users",
  {
    id: serial("id").primaryKey(),
    username: text("username").notNull().unique(),
    passwordHash: varchar("password_hash", { length: 255 }), // Hashed password
    role: userRole("role").notNull().default("UNASSIGNED"), // staff, student, citizen, admin
    organizationName: text("organization_name"),
    organizationSize: integer("organization_size"),
    points: integer("points").notNull().default(0),
    totalCo2Saved: real("total_co2_saved").notNull().default(0),
    totalPlasticReduced: real("total_plastic_reduced").notNull().default(0),
    totalEnergySaved: real("total_energy_saved").notNull().default(0),
    totalDistance: real("total_distance").notNull().default(0),
    totalWaterSaved: real("total_water_saved").notNull().default(0),
    // Additional fields for different user types
    jurisdiction: text("jurisdiction"), // For government users
    educationalLevel: text("educational_level"), // For educational institutions
    industryType: text("industry_type"), // For businesses
    preferences: text("preferences"), // JSON string for UI preferences
    email: text("email").unique().notNull(),
    ecoCoins: decimal("eco_coins", { precision: 10, scale: 2 })
      .notNull()
      .default("0"),
    organizationId: integer("organization_id"),
    institutionId: uuid("institution_id"),
    institutionType: institutionType("institution_type"), // individual, business, government, education
    statusActive: boolean("status_active").notNull().default(true),
    failedAttempts: integer("failed_attempts").notNull().default(0),
    lockUntil: timestamp("lock_until", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (table) => [
    foreignKey({
      columns: [table.organizationId],
      foreignColumns: [organizations.id],
      name: "users_organization_id_fkey",
    }),
    foreignKey({
      columns: [table.institutionId],
      foreignColumns: [institutions.id],
      name: "users_institution_fk",
    }),
  ]
);

export const actions = pgTable("actions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  type: text("type").notNull(),
  points: integer("points").notNull(),
  completed: boolean("completed").notNull().default(false),
  completedAt: timestamp("completed_at"),
  co2Saved: real("co2_saved").notNull().default(0),
  plasticReduced: real("plastic_reduced").notNull().default(0),
  energySaved: real("energy_saved").notNull().default(0),
  distance: real("distance").notNull().default(0),
});

export const achievements = pgTable("achievements", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  type: text("type").notNull(),
  unlockedAt: timestamp("unlocked_at").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  passwordHash: true,
  organizationName: true,
  organizationSize: true,
  jurisdiction: true,
  educationalLevel: true,
  industryType: true,
  preferences: true,
  email: true,
});

export const insertActionSchema = createInsertSchema(actions).pick({
  type: true,
  points: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertAction = z.infer<typeof insertActionSchema>;
export type User = typeof users.$inferSelect;
export type Action = typeof actions.$inferSelect;
export type Achievement = typeof achievements.$inferSelect;

export const ACTION_TYPES = {
  RECYCLE: {
    type: "RECYCLE",
    points: 10,
    label: "Recycled Items",
    co2Saved: 2.5,
    plasticReduced: 0.5,
    energySaved: 0,
    validationType: "PHOTO",
    validationInstructions: "Upload a photo of your sorted recycling items",
  },
  TRANSPORT: {
    type: "TRANSPORT",
    points: 15,
    label: "Used Public Transport",
    co2Saved: 3.6,
    plasticReduced: 0,
    energySaved: 0,
    validationType: "TICKET",
    validationInstructions:
      "Upload a photo of your public transport ticket or pass",
  },
  ENERGY: {
    type: "ENERGY",
    points: 20,
    label: "Saved Energy",
    co2Saved: 1.5,
    plasticReduced: 0,
    energySaved: 5,
    validationType: "METER",
    validationInstructions:
      "Upload a photo of your utility meter reading or bill showing reduced consumption",
  },
  CYCLING: {
    type: "CYCLING",
    points: 0, // Changed from 25 to 0 since points will be calculated based on distance
    label: "Cycled Instead of Driving",
    co2Saved: 0.168, // CO2 saved per km cycled
    plasticReduced: 0,
    energySaved: 0,
    distancePoints: 0.168, // 1 eco-coin per kg of CO2 saved
    validationType: "GPS",
    validationInstructions: "Track your cycling route using GPS",
  },
  GARDENING: {
    type: "GARDENING",
    points: 30,
    label: "Garden Activity",
    co2Saved: 0.5,
    plasticReduced: 0,
    energySaved: 0,
    validationType: "PHOTO_WITH_DESCRIPTION",
    validationInstructions:
      "Upload a photo of your garden activity with a brief description",
  },
  TREE_PLANTING: {
    type: "TREE_PLANTING",
    points: 40,
    label: "Planted a Tree",
    co2Saved: 21.7, // Average CO2 absorption per tree per year
    plasticReduced: 0,
    energySaved: 0,
    validationType: "PHOTO_WITH_DESCRIPTION",
    validationInstructions:
      "Upload a photo of your planted tree with location details",
  },
  CAR_POOLING: {
    type: "CAR_POOLING",
    points: 15,
    label: "Shared a Ride",
    co2Saved: 2.4, // Average per journey
    plasticReduced: 0,
    energySaved: 1.2,
    validationType: "PHOTO_WITH_DESCRIPTION",
    validationInstructions:
      "Upload a photo showing you carpooling with details of the journey",
  },
  ZERO_WASTE: {
    type: "ZERO_WASTE",
    points: 20,
    label: "Zero Waste Action",
    co2Saved: 1.2,
    plasticReduced: 0.8,
    energySaved: 0.5,
    validationType: "PHOTO_WITH_DESCRIPTION",
    validationInstructions:
      "Upload a photo of your zero-waste alternatives or practices",
  },
  WATER_SAVING: {
    type: "WATER_SAVING",
    points: 18,
    label: "Saved Water",
    co2Saved: 0.9,
    plasticReduced: 0,
    energySaved: 0.8,
    validationType: "METER",
    validationInstructions:
      "Upload a photo of your water bill showing reduced consumption",
  },
  RENEWABLE_ENERGY_USE: {
    type: "RENEWABLE_ENERGY_USE",
    points: 35,
    label: "Used Renewable Energy",
    co2Saved: 8.5,
    plasticReduced: 0,
    energySaved: 12.0,
    validationType: "PHOTO_WITH_DESCRIPTION",
    validationInstructions:
      "Upload a photo of your renewable energy installation or contract",
  },
} as const;

export const BASE_CHALLENGE_TYPES = {
  CYCLING_CHALLENGE: {
    type: "CYCLING_CHALLENGE",
    label: "Cycling Challenge",
    description:
      "Track your cycling routes and contribute to sustainable transport",
    validationType: "GPS",
    validationInstructions:
      "Use GPS tracking to record your cycling activities",
    defaultDuration: 30,
    pointsPerActivity: 50,
    unit: "km",
    sdgGoals: [3, 11, 13],
    defaultTarget: 100,
  },
  WALKING_CHALLENGE: {
    type: "WALKING_CHALLENGE",
    label: "Walking Challenge",
    description: "Track your walking activities for a greener commute",
    validationType: "GPS",
    validationInstructions:
      "Use GPS tracking to record your walking activities",
    defaultDuration: 30,
    pointsPerActivity: 30,
    unit: "km",
    sdgGoals: [3, 11, 13],
    defaultTarget: 50,
  },
  PUBLIC_TRANSPORT: {
    type: "PUBLIC_TRANSPORT",
    label: "Public Transport Champion",
    description:
      "Use public transport instead of driving. Track your journeys and reduce carbon emissions.",
    validationType: "TICKET",
    validationInstructions: "Upload your public transport tickets or passes",
    defaultDuration: 20,
    pointsPerActivity: 75,
    unit: "trips",
    sdgGoals: [11, 13, 3],
    defaultTarget: 20,
  },
  ENERGY_REDUCTION: {
    type: "ENERGY_REDUCTION",
    label: "Energy Saver",
    description: "Reduce your household energy consumption",
    validationType: "METER",
    validationInstructions:
      "Upload utility meter readings showing reduced consumption",
    defaultDuration: 30,
    pointsPerActivity: 100,
    unit: "readings",
    sdgGoals: [7, 13, 11],
    defaultTarget: 4,
  },
  TREE_PLANTING: {
    type: "TREE_PLANTING",
    label: "Tree Planting",
    description:
      "Plant trees to combat climate change and restore biodiversity",
    validationType: "PHOTO_WITH_DESCRIPTION",
    validationInstructions:
      "Upload photos of your planted trees with location details",
    defaultDuration: 60,
    pointsPerActivity: 120,
    unit: "trees",
    sdgGoals: [13, 15, 11],
    defaultTarget: 10,
  },
  CAR_POOLING: {
    type: "CAR_POOLING",
    label: "Car-pooling",
    description:
      "Share rides to reduce the number of vehicles on the road and decrease emissions",
    validationType: "PHOTO_WITH_DESCRIPTION",
    validationInstructions:
      "Upload photos of your carpooling activity with details about the shared journey",
    defaultDuration: 30,
    pointsPerActivity: 60,
    unit: "trips",
    sdgGoals: [11, 13, 7],
    defaultTarget: 15,
  },
  ZERO_WASTE_CHALLENGE: {
    type: "ZERO_WASTE_CHALLENGE",
    label: "Zero Waste Challenge",
    description:
      "Reduce personal waste by minimizing disposable products and single-use plastics",
    validationType: "PHOTO_WITH_DESCRIPTION",
    validationInstructions:
      "Upload photos of your zero-waste practices and reusable alternatives",
    defaultDuration: 30,
    pointsPerActivity: 80,
    unit: "days",
    sdgGoals: [12, 11, 14],
    defaultTarget: 30,
  },
  WATER_CONSERVATION: {
    type: "WATER_CONSERVATION",
    label: "Water Conservation",
    description: "Reduce water usage and implement water-saving practices",
    validationType: "METER",
    validationInstructions:
      "Upload water bill readings showing reduced consumption",
    defaultDuration: 30,
    pointsPerActivity: 90,
    unit: "readings",
    sdgGoals: [6, 12, 13],
    defaultTarget: 4,
  },
  RENEWABLE_ENERGY: {
    type: "RENEWABLE_ENERGY",
    label: "Renewable Energy",
    description: "Switch to or increase use of renewable energy sources",
    validationType: "PHOTO_WITH_DESCRIPTION",
    validationInstructions:
      "Upload photos and documentation of renewable energy installations or contracts",
    defaultDuration: 90,
    pointsPerActivity: 200,
    unit: "installations",
    sdgGoals: [7, 13, 11],
    defaultTarget: 1,
  },
} as const;

// Export the combined challenge types
export const CHALLENGE_TYPES = BASE_CHALLENGE_TYPES;

// Community challenge types remain the same
export const COMMUNITY_CHALLENGE_TYPES = {
  COMMUNITY_CLEANUP: {
    type: "COMMUNITY_CLEANUP",
    label: "Community Cleanup",
    description: "Organize a cleanup event in your community",
    validationType: "PHOTO_WITH_DESCRIPTION",
    validationInstructions: "Upload photos and describe your cleanup activity",
    defaultDuration: 1,
    pointsPerActivity: 200,
    unit: "events",
    sdgGoals: [11, 12, 13],
    defaultTarget: 1,
  },
  COMMUNITY_GARDEN: {
    type: "COMMUNITY_GARDEN",
    label: "Community Garden",
    description: "Start or maintain a community garden",
    validationType: "PHOTO_WITH_DESCRIPTION",
    validationInstructions: "Upload photos of your gardening activity",
    defaultDuration: 7,
    pointsPerActivity: 150,
    unit: "days",
    sdgGoals: [2, 11, 13],
    defaultTarget: 7,
  },
} as const;

// Update the challengeTypeSchema
export const challengeTypeSchema = z.enum([
  ...Object.keys(CHALLENGE_TYPES),
  ...Object.keys(COMMUNITY_CHALLENGE_TYPES),
] as [string, ...string[]]);

export type ChallengeType = z.infer<typeof challengeTypeSchema>;

export const challenges = pgTable("challenges", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  type: text("type").notNull(),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  targetValue: integer("target").notNull(),
  unit: text("unit").notNull(),
  sdgGoals: integer("sdg_goals").array().notNull(),
  points: integer("points").notNull().default(0),
  createdBy: integer("creator_id").references(() => users.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  status: text("status").notNull().default("upcoming"), // upcoming, active, expired
  progress: integer("progress").notNull().default(0),
  co2Saved: real("co2_saved").notNull().default(0),
  participants: integer("participant").notNull().default(0),
  validationType: text("validation_type"),
});

export const userChallenges = pgTable("user_challenges", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id),
  challengeId: integer("challenge_id")
    .notNull()
    .references(() => challenges.id),
  joinedAt: timestamp("joined_at").notNull().defaultNow(),
  progress: integer("progress").notNull().default(0),
  status: text("status").notNull().default("not_started"), // not_started, in_progress, completed
  completedAt: timestamp("completed_at"),
  rewardsClaimed: boolean("rewards_claimed").notNull().default(false),
});

// Validation schema for creating new challenges
export const insertChallengeSchema = createInsertSchema(challenges)
  .pick({
    title: true,
    description: true,
    type: true,
    startDate: true,
    endDate: true,
    targetValue: true,
    unit: true,
    createdBy: true,
    status: true,
    points: true,
    sdgGoals: true,
    participants: true,
  })
  .refine((data) => new Date(data.startDate) < new Date(data.endDate), {
    message: "Start date must be before end date",
    path: ["endDate"],
  })
  .refine((data) => data.targetValue > 0, {
    message: "Target must be a positive number",
    path: ["target"],
  })
  .refine(
    (data) => {
      const validTypes = [
        ...Object.keys(BASE_CHALLENGE_TYPES),
        ...Object.keys(COMMUNITY_CHALLENGE_TYPES),
      ];
      return validTypes.includes(data.type);
    },
    {
      message: `Challenge type must be one of: ${[
        ...Object.keys(BASE_CHALLENGE_TYPES),
        ...Object.keys(COMMUNITY_CHALLENGE_TYPES),
      ].join(", ")}`,
      path: ["type"],
    }
  )
  .refine(
    (data) => {
      const challengeType = {
        ...BASE_CHALLENGE_TYPES,
        ...COMMUNITY_CHALLENGE_TYPES,
      }[data.type];
      return challengeType ? challengeType.unit === data.unit : false;
    },
    {
      message: "Unit must match the predefined unit for this challenge type",
      path: ["unit"],
    }
  );

// Validation schema for user challenge enrollment
export const insertUserChallengeSchema = createInsertSchema(
  userChallenges
).pick({
  userId: true,
  challengeId: true,
  joinedAt: true,
  progress: true,
  status: true,
  rewardsClaimed: true,
  completedAt: true,
});

// TypeScript types inferred from schemas
type BaseChallenge = typeof challenges.$inferSelect;
export type Challenge = BaseChallenge & {
  creatorOrgId?: string | null;
};
export type UserChallenge = typeof userChallenges.$inferSelect;
export type InsertChallenge = z.infer<typeof insertChallengeSchema>;
export type InsertUserChallenge = z.infer<typeof insertUserChallengeSchema>;

export const notificationStatus = pgEnum("notification_status", [
  "UNREAD",
  "READ",
  "EXPIRED",
]);

export const audienceType = pgEnum("audience_type", [
  "all",
  "student",
  "staff",
]);

export const notifications = pgTable("notifications", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  message: text("message").notNull(),
  audienceType: audienceType("audience_type").notNull().default("all"),
  adminId: integer("admin_id")
    .notNull()
    .references(() => users.id),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const insertNotificationSchema = createInsertSchema(notifications).pick({
  title: true,
  message: true,
  audienceType: true,
  adminId: true,
});

export const notificationUserStatus = pgTable("notification_user_status", {
  id: serial("id").primaryKey(),
  notificationId: integer("notification_id")
    .notNull()
    .references(() => notifications.id, { onDelete: "cascade" }),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id),
  status: notificationStatus("status").notNull().default("UNREAD"),
  readAt: timestamp("read_at", { withTimezone: true }),
});

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = z.infer<typeof insertNotificationSchema>;

export const ACHIEVEMENT_TYPES = {
  BEGINNER: {
    type: "BEGINNER",
    label: "Eco Beginner",
    requirement: 100,
    description: "Start your sustainability journey",
    xpPoints: 100,
    rewards: {
      ecoCoins: 50,
      badge: "beginner",
    },
    criteria: "Earn your first 100 eco-points",
  },
  ECO_WARRIOR: {
    type: "ECO_WARRIOR",
    label: "Eco Warrior",
    requirement: 500,
    description: "Become a champion of sustainable living",
    xpPoints: 250,
    rewards: {
      ecoCoins: 200,
      badge: "warrior",
    },
    criteria: "Complete 10 challenges and earn 500 eco-points",
  },
  EARTH_GUARDIAN: {
    type: "EARTH_GUARDIAN",
    label: "Earth Guardian",
    requirement: 1000,
    description: "Rise to the highest level of environmental stewardship",
    xpPoints: 500,
    rewards: {
      ecoCoins: 500,
      badge: "guardian",
    },
    criteria: "Complete 25 challenges and earn 1000 eco-points",
  },
  CYCLING_CHAMPION: {
    type: "CYCLING_CHAMPION",
    label: "Cycling Champion",
    requirement: 50,
    description: "Master of sustainable transportation",
    xpPoints: 300,
    rewards: {
      ecoCoins: 150,
      badge: "cycling",
    },
    criteria: "Complete 50km of cycling challenges",
  },
  WASTE_WARRIOR: {
    type: "WASTE_WARRIOR",
    label: "Waste Warrior",
    requirement: 30,
    description: "Champion of zero waste living",
    xpPoints: 200,
    rewards: {
      ecoCoins: 100,
      badge: "recycling",
    },
    criteria: "Complete 10 recycling challenges",
  },
  ENERGY_MASTER: {
    type: "ENERGY_MASTER",
    label: "Energy Master",
    requirement: 40,
    description: "Expert in energy conservation",
    xpPoints: 250,
    rewards: {
      ecoCoins: 125,
      badge: "energy",
    },
    criteria: "Save 1000kWh through energy challenges",
  },
  TREE_PLANTER: {
    type: "TREE_PLANTER",
    label: "Tree Planter",
    requirement: 20,
    description: "Reforestation champion helping to combat climate change",
    xpPoints: 350,
    rewards: {
      ecoCoins: 175,
      badge: "treeplanter",
    },
    criteria: "Plant 20 trees through tree planting challenges",
  },
  CARPOOLING_HERO: {
    type: "CARPOOLING_HERO",
    label: "Carpooling Hero",
    requirement: 25,
    description: "Shared mobility advocate reducing carbon emissions",
    xpPoints: 280,
    rewards: {
      ecoCoins: 140,
      badge: "carpool",
    },
    criteria: "Complete 25 carpooling trips",
  },
  WATER_GUARDIAN: {
    type: "WATER_GUARDIAN",
    label: "Water Guardian",
    requirement: 35,
    description: "Protector of our planet's most precious resource",
    xpPoints: 300,
    rewards: {
      ecoCoins: 150,
      badge: "water",
    },
    criteria: "Save 5000 liters of water through water conservation challenges",
  },
};

// Add achievement unlocking type
export const achievementUnlock = pgTable("achievement_unlocks", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  achievementType: text("achievement_type").notNull(),
  unlockedAt: timestamp("unlocked_at").notNull().defaultNow(),
  notified: boolean("notified").notNull().default(false),
  xpEarned: integer("xp_earned").notNull(),
  coinsEarned: integer("coins_earned").notNull(),
});

export type AchievementUnlock = typeof achievementUnlock.$inferSelect;
export type InsertAchievementUnlock = typeof achievementUnlock.$inferInsert;

// Update the TRANSACTION_TYPES constant
export const TRANSACTION_TYPES = {
  EARNING: "EARNING",
  PARTNER_REDEMPTION: "PARTNER_REDEMPTION",
  MARKETPLACE_PURCHASE: "MARKETPLACE_PURCHASE",
  MARKETPLACE_SALE: "MARKETPLACE_SALE",
  GIFT_SENT: "GIFT_SENT",
  GIFT_RECEIVED: "GIFT_RECEIVED",
} as const;

export const transactionTypeSchema = z.enum([
  "EARNING",
  "PARTNER_REDEMPTION",
  "MARKETPLACE_PURCHASE",
  "MARKETPLACE_SALE",
  "GIFT_SENT",
  "GIFT_RECEIVED",
]);

export type TransactionType = z.infer<typeof transactionTypeSchema>;

export const ecoCoinTransactions = pgTable("eco_coin_transactions", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  type: text("type").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  co2Saved: decimal("co2_saved", { precision: 10, scale: 2 }),
  partnerCode: text("partner_code"),
  marketplaceItemId: integer("marketplace_item_id"),
  description: text("description"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const partners = pgTable("partners", {
  id: serial("id").primaryKey(),
  code: text("code").notNull().unique(),
  name: text("name").notNull(),
  conversionRate: decimal("conversion_rate", {
    precision: 10,
    scale: 2,
  }).notNull(),
  active: boolean("active").notNull().default(true),
  minRedemption: decimal("min_redemption", {
    precision: 10,
    scale: 2,
  }).notNull(),
  maxRedemption: decimal("max_redemption", {
    precision: 10,
    scale: 2,
  }).notNull(),
});

export const marketplaceItems = pgTable("marketplace_items", {
  id: serial("id").primaryKey(),
  sellerId: integer("seller_id").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  priceInCoins: decimal("price_in_coins", {
    precision: 10,
    scale: 2,
  }).notNull(),
  imageUrl: text("image_url"),
  status: text("status").notNull().default("ACTIVE"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Create insert schemas for new tables
export const insertEcoCoinTransactionSchema = createInsertSchema(
  ecoCoinTransactions
).pick({
  userId: true,
  type: true,
  amount: true,
  co2Saved: true,
  partnerCode: true,
  marketplaceItemId: true,
  description: true,
});

export const insertPartnerSchema = createInsertSchema(partners).pick({
  code: true,
  name: true,
  conversionRate: true,
  active: true,
  minRedemption: true,
  maxRedemption: true,
});

export const insertMarketplaceItemSchema = createInsertSchema(
  marketplaceItems
).pick({
  sellerId: true,
  title: true,
  description: true,
  priceInCoins: true,
  imageUrl: true,
});

// Export types for new tables
export type EcoCoinTransaction = typeof ecoCoinTransactions.$inferSelect;
export type InsertEcoCoinTransaction = z.infer<
  typeof insertEcoCoinTransactionSchema
>;
export type Partner = typeof partners.$inferSelect;
export type InsertPartner = z.infer<typeof insertPartnerSchema>;
export type MarketplaceItem = typeof marketplaceItems.$inferSelect;
export type InsertMarketplaceItem = z.infer<typeof insertMarketplaceItemSchema>;

// Constants for eco-coin conversion rates
export const ECO_COIN_RATES = {
  PARTNER_VALUE: 0.15, // $0.15 per coin for partner redemptions
  MARKETPLACE_VALUE: 0.5, // $0.50 per coin for marketplace transactions
  CO2_TO_COIN_RATE: 1, // 1 coin per kg of CO2 saved
} as const;

// Add after the marketplaceItems table definition
export const videos = pgTable("videos", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  videoUrl: text("video_url").notNull(),
  thumbnailUrl: text("thumbnail_url"),
  duration: integer("duration").notNull(), // in seconds
  views: integer("views").notNull().default(0),
  likes: integer("likes").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  status: text("status").notNull().default("PENDING"), // PENDING, APPROVED, REJECTED
  moderationFlags: text("moderation_flags"), // JSON string for AI moderation results
});

export const videoComments = pgTable("video_comments", {
  id: serial("id").primaryKey(),
  videoId: integer("video_id").notNull(),
  userId: integer("user_id").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const videoInteractions = pgTable("video_interactions", {
  id: serial("id").primaryKey(),
  videoId: integer("video_id").notNull(),
  userId: integer("user_id").notNull(),
  type: text("type").notNull(), // WATCH, LIKE, COMMENT
  createdAt: timestamp("created_at").notNull().defaultNow(),
  ecoCoinsEarned: decimal("eco_coins_earned", {
    precision: 10,
    scale: 2,
  }).notNull(),
});

// Add insert schemas
export const insertVideoSchema = createInsertSchema(videos).pick({
  userId: true,
  title: true,
  description: true,
  videoUrl: true,
  thumbnailUrl: true,
  duration: true,
});

export const insertVideoCommentSchema = createInsertSchema(videoComments).pick({
  videoId: true,
  userId: true,
  content: true,
});

export const insertVideoInteractionSchema = createInsertSchema(
  videoInteractions
).pick({
  videoId: true,
  userId: true,
  type: true,
  ecoCoinsEarned: true,
});

// Add types
export type Video = typeof videos.$inferSelect;
export type InsertVideo = z.infer<typeof insertVideoSchema>;
export type VideoComment = typeof videoComments.$inferSelect;
export type InsertVideoComment = z.infer<typeof insertVideoCommentSchema>;
export type VideoInteraction = typeof videoInteractions.$inferSelect;
export type InsertVideoInteraction = z.infer<
  typeof insertVideoInteractionSchema
>;
// Add video interaction constants
export const VIDEO_INTERACTION_REWARDS = {
  WATCH: 0.5, // eco-coins per watch
  UPLOAD: 1.0, // eco-coins per upload
  LIKE: 0.2, // eco-coins per like
  COMMENT: 0.2, // eco-coins per comment
} as const;

export const VIDEO_INTERACTION_LIMITS = {
  WATCH_PER_DAY: 5,
  UPLOAD_PER_WEEK: 2,
  INTERACTIONS_PER_DAY: 10, // likes + comments combined
} as const;

// EkoVerse schema
export const ekoVerseWorlds = pgTable("ekoverse_worlds", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  name: text("name").notNull(),
  description: text("description"),
  worldState: text("world_state").notNull(), // JSON string representing world state
  worldLevel: integer("world_level").notNull().default(1),
  lastVisited: timestamp("last_visited").notNull().defaultNow(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  isPublic: boolean("is_public").notNull().default(false),
});

export const ekoVerseElements = pgTable("ekoverse_elements", {
  id: serial("id").primaryKey(),
  worldId: integer("world_id").notNull(),
  type: text("type").notNull(), // TREE, WATER, BUILDING, etc.
  position: text("position").notNull(), // JSON string with x,y,z coordinates
  scale: text("scale").notNull(), // JSON string with scale factors
  rotation: text("rotation").notNull(), // JSON string with rotation values
  state: text("state").notNull(), // JSON string with element state
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const ekoVerseInteractions = pgTable("ekoverse_interactions", {
  id: serial("id").primaryKey(),
  worldId: integer("world_id").notNull(),
  userId: integer("user_id").notNull(), // The user interacting with the world
  type: text("type").notNull(), // VISIT, MODIFY, COLLABORATE, etc.
  details: text("details"), // JSON string with interaction details
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Insert schemas for EkoVerse
export const insertEkoVerseWorldSchema = createInsertSchema(
  ekoVerseWorlds
).pick({
  userId: true,
  name: true,
  description: true,
  worldState: true,
  worldLevel: true,
  isPublic: true,
});

export const insertEkoVerseElementSchema = createInsertSchema(
  ekoVerseElements
).pick({
  worldId: true,
  type: true,
  position: true,
  scale: true,
  rotation: true,
  state: true,
});

export const insertEkoVerseInteractionSchema = createInsertSchema(
  ekoVerseInteractions
).pick({
  worldId: true,
  userId: true,
  type: true,
  details: true,
});

// Types for EkoVerse
export type EkoVerseWorld = typeof ekoVerseWorlds.$inferSelect;
export type InsertEkoVerseWorld = z.infer<typeof insertEkoVerseWorldSchema>;
export type EkoVerseElement = typeof ekoVerseElements.$inferSelect;
export type InsertEkoVerseElement = z.infer<typeof insertEkoVerseElementSchema>;
export type EkoVerseInteraction = typeof ekoVerseInteractions.$inferSelect;
export type InsertEkoVerseInteraction = z.infer<
  typeof insertEkoVerseInteractionSchema
>;

// Constants for EkoVerse
export const EKOVERSE_ELEMENT_TYPES = {
  TREE: "TREE",
  WATER: "WATER",
  BUILDING: "BUILDING",
  SOLAR_PANEL: "SOLAR_PANEL",
  WIND_TURBINE: "WIND_TURBINE",
  GARDEN: "GARDEN",
  RECYCLING_CENTER: "RECYCLING_CENTER",
} as const;

export const EKOVERSE_INTERACTION_TYPES = {
  VISIT: "VISIT",
  MODIFY: "MODIFY",
  COLLABORATE: "COLLABORATE",
  SHARE: "SHARE",
} as const;

// Mapping between real-world actions and EkoVerse elements
export const ACTION_TO_EKOVERSE_MAPPING = {
  RECYCLE: {
    elements: [EKOVERSE_ELEMENT_TYPES.RECYCLING_CENTER],
    growthFactor: 0.1, // Element growth per action
  },
  TRANSPORT: {
    elements: [EKOVERSE_ELEMENT_TYPES.BUILDING],
    growthFactor: 0.15,
  },
  ENERGY: {
    elements: [
      EKOVERSE_ELEMENT_TYPES.SOLAR_PANEL,
      EKOVERSE_ELEMENT_TYPES.WIND_TURBINE,
    ],
    growthFactor: 0.2,
  },
  CYCLING: {
    elements: [EKOVERSE_ELEMENT_TYPES.TREE],
    growthFactor: 0.05, // Per km
  },
  GARDENING: {
    elements: [EKOVERSE_ELEMENT_TYPES.GARDEN],
    growthFactor: 0.3,
  },
  TREE_PLANTING: {
    elements: [EKOVERSE_ELEMENT_TYPES.TREE],
    growthFactor: 0.4, // Higher impact for direct tree planting
  },
  CAR_POOLING: {
    elements: [EKOVERSE_ELEMENT_TYPES.BUILDING],
    growthFactor: 0.15,
  },
  ZERO_WASTE_CHALLENGE: {
    elements: [EKOVERSE_ELEMENT_TYPES.RECYCLING_CENTER],
    growthFactor: 0.25,
  },
  WATER_CONSERVATION: {
    elements: [EKOVERSE_ELEMENT_TYPES.WATER],
    growthFactor: 0.2,
  },
  RENEWABLE_ENERGY: {
    elements: [
      EKOVERSE_ELEMENT_TYPES.SOLAR_PANEL,
      EKOVERSE_ELEMENT_TYPES.WIND_TURBINE,
    ],
    growthFactor: 0.35,
  },
} as const;

// Scope 3 Emissions Schema for Education Dashboard
export const scope3Categories = pgTable("scope3_categories", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  inputFields: text("input_fields").notNull(), // JSON array of required input fields
  formula: text("formula").notNull(), // Formula for calculating CO2e
  sdgGoals: text("sdg_goals").notNull(), // JSON array of related SDG numbers
  active: boolean("active").notNull().default(true),
});

export const scope3Entries = pgTable("scope3_entries", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull(),
  categoryId: integer("category_id").notNull(),
  department: text("department"),
  inputData: text("input_data").notNull(), // JSON object with input values
  calculatedCo2e: decimal("calculated_co2e", {
    precision: 12,
    scale: 3,
  }).notNull(),
  relatedSdgs: text("related_sdgs").notNull(), // JSON array of related SDG numbers
  evidenceId: integer("evidence_id"), // Reference to evidence table
  submittedAt: timestamp("submitted_at").notNull().defaultNow(),
  validatedAt: timestamp("validated_at"),
  validatedBy: integer("validated_by"),
});

export const scope3Evidence = pgTable("scope3_evidence", {
  id: serial("id").primaryKey(),
  submitterName: text("submitter_name").notNull(),
  submitterDepartment: text("submitter_department"),
  submitterEmail: text("submitter_email").notNull(),
  submitterPhone: text("submitter_phone"),
  imageUrls: text("image_urls").notNull(), // JSON array of image URLs
  uploadedAt: timestamp("uploaded_at").notNull().defaultNow(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const scope3EmissionFactors = pgTable("scope3_emission_factors", {
  id: serial("id").primaryKey(),
  scope3Category: text("scope3_category").notNull(),
  method: text("method").notNull(),
  itemName: text("item_name"),
  epa2024Factor: decimal("EPA_2024_factor", {
    precision: 10,
    scale: 6,
  }).notNull(),
  defra2023Factor: decimal("DEFRA_2023_factor", {
    precision: 10,
    scale: 6,
  }).notNull(),
  nger2024Factor: decimal("NGER_2024_factor", {
    precision: 10,
    scale: 6,
  }).notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const departmentsTable = pgTable("departments_table", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
  organizationId: integer("organization_id"),
  userCount: integer("user_count").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
});

export const organizations = pgTable("organizations", {
  id: integer().primaryKey().generatedAlwaysAsIdentity({
    name: "organizations_id_seq",
    startWith: 1,
    increment: 1,
    minValue: 1,
    maxValue: 2147483647,
    cache: 1,
  }),
  name: text().notNull(),
  type: text().notNull(),
  description: text(),
  location: text(),
  createdAt: timestamp("created_at", { mode: "string" })
    .default(sql`CURRENT_TIMESTAMP`)
    .notNull(),
  websiteUrl: text("website_url"),
  verified: boolean().default(false),
});

export const adminAuditLogs = pgTable("admin_audit_logs", {
  id: uuid("id").primaryKey().defaultRandom(),
  adminId: integer("admin_id").notNull(),
  action: varchar("action", { length: 128 }).notNull(),
  targetUserId: integer("target_user_id"),
  details: jsonb("details"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const passwordResetTokens = pgTable("password_reset_tokens", {
  id: serial("id").primaryKey().notNull(),
  userId: integer("user_id").notNull(),
  tokenHash: varchar("token_hash", { length: 255 }).notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  used: boolean("used").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const sessions = pgTable(
  "sessions",
  {
    id: uuid("id").defaultRandom().primaryKey().notNull(),
    userId: integer("user_id").notNull(),
    expiresAt: timestamp("expires_at", { mode: "string" }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.userId],
      foreignColumns: [users.id],
      name: "sessions_user_id_fkey",
    }),
  ]
);

export const institutions = pgTable("institutions", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 255 }).notNull(),
  type: institutionType("type").notNull(),
  emailDomains: text("email_domains").array(),
  autoEnrollEnabled: boolean("auto_enroll_enabled").notNull().default(false),
  samlEntityId: varchar("saml_entity_id", { length: 512 }),
  samlSsoUrl: varchar("saml_sso_url", { length: 1024 }),
  samlCert: text("saml_cert"),
  ssoEnabled: boolean("sso_enabled").notNull().default(false),
});

// Insert schemas for Scope 3 tables
export const insertScope3CategorySchema = createInsertSchema(
  scope3Categories
).pick({
  name: true,
  description: true,
  inputFields: true,
  formula: true,
  sdgGoals: true,
  active: true,
});

export const insertScope3EntrySchema = createInsertSchema(scope3Entries).pick({
  userId: true,
  categoryId: true,
  department: true,
  inputData: true,
  calculatedCo2e: true,
  relatedSdgs: true,
  evidenceId: true,
});

export const insertScope3EvidenceSchema = createInsertSchema(scope3Evidence).pick({
  submitterName: true,
  submitterDepartment: true,
  submitterEmail: true,
  submitterPhone: true,
  imageUrls: true,
});

export const insertScope3EmissionFactorSchema = createInsertSchema(
  scope3EmissionFactors
).pick({
  scope3Category: true,
  method: true,
  itemName: true,
  epa2024Factor: true,
  defra2023Factor: true,
  nger2024Factor: true,
});

export const insertDepartmentTableSchema = createInsertSchema(
  departmentsTable
).pick({
  name: true,
  organizationId: true,
  userCount: true,
  isActive: true,
});

// Types for Scope 3 tables
export type Scope3Category = typeof scope3Categories.$inferSelect;
export type InsertScope3Category = z.infer<typeof insertScope3CategorySchema>;
export type Scope3Entry = typeof scope3Entries.$inferSelect;
export type InsertScope3Entry = z.infer<typeof insertScope3EntrySchema>;
export type Scope3Evidence = typeof scope3Evidence.$inferSelect;
export type InsertScope3Evidence = z.infer<typeof insertScope3EvidenceSchema>;
export type Scope3EmissionFactor = typeof scope3EmissionFactors.$inferSelect;
export type InsertScope3EmissionFactor = z.infer<
  typeof insertScope3EmissionFactorSchema
>;
export type DepartmentTable = typeof departmentsTable.$inferSelect;
export type InsertDepartmentTable = z.infer<typeof insertDepartmentTableSchema>;

// Scope 3 Categories Configuration (GHG Protocol)
export const SCOPE3_CATEGORIES_CONFIG = {
  FUEL_ENERGY_ACTIVITIES: {
    id: 1,
    name: "Fuel- and Energy-related Activities",
    description: "Upstream emissions of purchased fuels and energy not included in Scope 1 or 2",
    inputFields: {
      "supplier-specific": ["supplier_emission_quantity"],
      "average-data-default": ["energy_type", "energy_amount"],
      "average-data-customised": ["energy_type", "energy_amount"]
    },
    formula: {
      "supplier-specific": "CO2e = supplier_emission_quantity",
      "average-data-default": "CO2e = energy_amount * 0.06 * emission_factor (from database)",
      "average-data-customised": "CO2e = energy_amount * upstream_factor + energy_amount * lc_factor * (td_loss_rate/100)"
    },
    sdgGoals: [7, 13],
  },
  CAPITAL_GOODS: {
    id: 2,
    name: "Capital Goods",
    description: "Cradle-to-gate emissions of purchased capital goods",
    inputFields: {
      "supplier-specific": ["supplier_emission_quantity"],
      "average-data": ["spend_category", "spend_amount_weight"],
      "spend-based": ["spend_category", "spend_amount_usd"]
    },
    formula: {
      "supplier-specific": "CO2e = supplier_emission_quantity",
      "average-data": "CO2e = spend_amount_weight * emission_factor (from database)",
      "spend-based": "CO2e = spend_amount_usd * emission_factor (from database)"
    },
    sdgGoals: [9, 12, 13],
  },
  WASTE_OPERATIONS: {
    id: 3,
    name: "Waste Generated in Operations",
    description: "Third-party disposal and treatment of waste generated in operations",
    inputFields: {
      "waste-type-specific": ["waste_type", "waste_kg"],
      "average-data": ["waste_type", "waste_kg"]
    },
    formula: {
      "waste-type-specific": "CO2e = waste_kg * emission_factor (from database)",
      "average-data": "CO2e = waste_kg * emission_factor (from database)"
    },
    sdgGoals: [12, 13, 6],
  },
  BUSINESS_TRAVEL: {
    id: 4,
    name: "Business Travel",
    description: "Transportation of employees for business-related activities",
    inputFields: {
      "distance-based": ["travel_distance_km", "transport_mode", "number_of_travelers"],
      "spend-based": ["transport_category", "total_spend_usd"]
    },
    formula: {
      "distance-based": "CO2e = travel_distance_km * number_of_travelers * emission_factor (from database)",
      "spend-based": "CO2e = total_spend_usd * emission_factor (from database)"
    },
    sdgGoals: [11, 13, 3],
  },
  EMPLOYEE_COMMUTING: {
    id: 5,
    name: "Employee Commuting",
    description: "Transportation of employees between homes and worksites",
    inputFields: {
      "distance-based": ["commute_distance_km", "transport_mode", "commute_days_per_year", "number_of_commuters"]
    },
    formula: {
      "distance-based": "CO2e = commute_distance_km * commute_days_per_year * number_of_commuters * emission_factor (from database)"
    },
    sdgGoals: [11, 13, 3],
  },
  DOWNSTREAM_TRANSPORT: {
    id: 6,
    name: "Downstream Transportation and Distribution",
    description: "Transportation and distribution of products sold by the organization",
    inputFields: {
      "distance-based": ["freight_distance_km", "transport_mode", "freight_weight_kg"],
      "spend-based": ["transport_category", "spend_amount_usd"]
    },
    formula: {
      "distance-based": "CO2e = freight_distance_km * (freight_weight_kg/1000) * emission_factor (from database)",
      "spend-based": "CO2e = spend_amount_usd * emission_factor (from database)"
    },
    sdgGoals: [9, 11, 13],
  },
  PURCHASED_GOODS: {
    id: 7,
    name: "Purchased Goods & Services",
    description: "Cradle-to-gate emissions of purchased goods and services",
    inputFields: {
      "supplier-specific": ["supplier_emission_quantity"],
      "average-data": ["spend_category", "spend_amount_weight"],
      "spend-based": ["spend_category", "spend_amount_usd"]
    },
    formula: {
      "supplier-specific": "CO2e = supplier_emission_quantity",
      "average-data": "CO2e = spend_amount_weight * emission_factor (from database)",
      "spend-based": "CO2e = spend_amount_usd * emission_factor (from database)"
    },
    sdgGoals: [12, 8, 13],
  },
  UPSTREAM_LEASED_ASSETS: {
    id: 8,
    name: "Upstream Leased Assets",
    description: "Emissions from assets leased by the organization",
    inputFields: {
      "lessor-specific": ["supplier_emission_quantity"],
      "asset-specific": ["building_type", "total_floor_space_m2"],
      "average-data": ["building_type", "total_floor_space_m2"]
    },
    formula: {
      "lessor-specific": "CO2e = supplier_emission_quantity",
      "asset-specific": "CO2e = (reporting_company_area_m2 / (building_total_area_m2 * building_occupancy_rate)) * energy_usage_amount * emission_factor (from database)",
      "average-data": "CO2e = total_floor_space_m2 * emission_factor (from database)"
    },
    sdgGoals: [7, 11, 13],
  },
  UPSTREAM_TRANSPORT: {
    id: 9,
    name: "Upstream Transportation and Distribution",
    description: "Transportation and distribution of products purchased by the organization",
    inputFields: {
      "distance-based": ["freight_distance_km", "transport_mode", "freight_weight_kg"],
      "spend-based": ["transport_category", "spend_amount_usd"]
    },
    formula: {
      "distance-based": "CO2e = freight_distance_km * (freight_weight_kg/1000) * emission_factor (from database)",
      "spend-based": "CO2e = spend_amount_usd * emission_factor (from database)"
    },
    sdgGoals: [9, 11, 13],
  },
  PROCESSING_SOLD_PRODUCTS: {
    id: 10,
    name: "Processing of Sold Products",
    description: "Emissions from processing of intermediate products sold by the organization",
    inputFields: {
      "site-specific": ["product_consumed", "amount_kwh_kg"],
      "average-data": ["process", "mass_sold_intermediate_product_kg"]
    },
    formula: {
      "site-specific": "CO2e = amount_kwh_kg * emission_factor (from database)",
      "average-data": "CO2e = mass_sold_intermediate_product_kg * emission_factor (from database)"
    },
    sdgGoals: [9, 12, 13],
  },
  USE_SOLD_PRODUCTS: {
    id: 11,
    name: "Use of Sold Products",
    description: "Emissions from the use of products sold by the organization",
    inputFields: {
      "direct-product-use": ["product", "total_uses_over_lifetime", "number_sold", "electricity_consumed_per_use_kwh"],
      "indirect-product-use": ["usage_temperature_setting", "lifetime_uses_per_product", "consumers_using_temperature_setting_percent", "products_sold", "electricity_consumed_per_use_kwh"],
      "sold-intermediate-product": ["intermediate_product", "number_sold", "percentage_used_with_final_product", "total_lifetime_uses_final_products"]
    },
    formula: {
      "direct-product-use": "CO2e = total_uses_over_lifetime * number_sold * electricity_consumed_per_use_kwh * emission_factor (from database)",
      "indirect-product-use": "CO2e = lifetime_uses_per_product * (consumers_using_temperature_setting_percent/100) * products_sold * electricity_consumed_per_use_kwh * emission_factor (from database)",
      "sold-intermediate-product": "CO2e = number_sold * (percentage_used_with_final_product/100) * total_lifetime_uses_final_products * emission_factor (from database)"
    },
    sdgGoals: [9, 12, 13],
  },
  END_OF_LIFE_TREATMENT: {
    id: 12,
    name: "End-of-Life Treatment of Sold Products",
    description: "Emissions from the disposal and treatment of products sold by the organization",
    inputFields: {
      "waste-type-specific": ["waste_treatment", "mass_waste_after_consumer_use_kg", "proportion_waste_produced_percent"]
    },
    formula: {
      "waste-type-specific": "CO2e = mass_waste_after_consumer_use_kg * (proportion_waste_produced_percent/100) * emission_factor (from database)"
    },
    sdgGoals: [9, 12, 13],
  },
  DOWNSTREAM_LEASED_ASSETS: {
    id: 13,
    name: "Downstream Leased Assets",
    description: "Emissions from assets leased by the organization to other entities",
    inputFields: {
      "supplier-specific": ["combined_total_scope1_scope2_emissions_kg_co2e", "percentage_allocation_towards_downstream_percent"]
    },
    formula: {
      "supplier-specific": "CO2e = combined_total_scope1_scope2_emissions_kg_co2e * (percentage_allocation_towards_downstream_percent/100)"
    },
    sdgGoals: [9, 12, 13],
  },
  FRANCHISES: {
    id: 14,
    name: "Franchises",
    description: "Emissions from franchise operations based on franchise-provided Scope 1 and Scope 2 data",
    inputFields: {
      "supplier-specific": ["scope1_emissions_kg_co2e", "scope2_emissions_kg_co2e"]
    },
    formula: {
      "supplier-specific": "CO2e = scope1_emissions_kg_co2e + scope2_emissions_kg_co2e"
    },
    sdgGoals: [9, 12, 13],
  },
  INVESTMENTS: {
    id: 15,
    name: "Investments",
    description: "Emissions from investments in other companies based on equity share and company emissions data",
    inputFields: {
      "investment-specific": ["scope1_scope2_emissions_tonnes_co2e", "reporting_company_share_equity_percent"],
      "average-data": ["revenue_investee_company_usd", "reporting_company_share_equity_percent", "investee_company_sector", "investee_company_revenue_sector_percent"]
    },
    formula: {
      "investment-specific": "CO2e = scope1_scope2_emissions_tonnes_co2e * (reporting_company_share_equity_percent/100)",
      "average-data": "CO2e = revenue_investee_company_usd * (reporting_company_share_equity_percent/100) * emission_factor (from database) * (investee_company_revenue_sector_percent/100)"
    },
    sdgGoals: [9, 12, 13],
  },
} as const;

// SDG Goals mapping
export const SDG_GOALS = {
  1: { name: "No Poverty", color: "#E5243B" },
  2: { name: "Zero Hunger", color: "#DDA63A" },
  3: { name: "Good Health and Well-being", color: "#4C9F38" },
  4: { name: "Quality Education", color: "#C5192D" },
  5: { name: "Gender Equality", color: "#FF3A21" },
  6: { name: "Clean Water and Sanitation", color: "#26BDE2" },
  7: { name: "Affordable and Clean Energy", color: "#FCC30B" },
  8: { name: "Decent Work and Economic Growth", color: "#A21942" },
  9: { name: "Industry, Innovation and Infrastructure", color: "#FD6925" },
  10: { name: "Reduced Inequalities", color: "#DD1367" },
  11: { name: "Sustainable Cities and Communities", color: "#FD9D24" },
  12: { name: "Responsible Consumption and Production", color: "#BF8B2E" },
  13: { name: "Climate Action", color: "#3F7E44" },
  14: { name: "Life Below Water", color: "#0A97D9" },
  15: { name: "Life on Land", color: "#56C02B" },
  16: { name: "Peace, Justice and Strong Institutions", color: "#00689D" },
  17: { name: "Partnerships for the Goals", color: "#19486A" },
} as const;
