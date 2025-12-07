var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// shared/schema.ts
var schema_exports = {};
__export(schema_exports, {
  ACHIEVEMENT_TYPES: () => ACHIEVEMENT_TYPES,
  ACTION_TO_EKOVERSE_MAPPING: () => ACTION_TO_EKOVERSE_MAPPING,
  ACTION_TYPES: () => ACTION_TYPES,
  BASE_CHALLENGE_TYPES: () => BASE_CHALLENGE_TYPES,
  CHALLENGE_TYPES: () => CHALLENGE_TYPES,
  COMMUNITY_CHALLENGE_TYPES: () => COMMUNITY_CHALLENGE_TYPES,
  ECO_COIN_RATES: () => ECO_COIN_RATES,
  EKOVERSE_ELEMENT_TYPES: () => EKOVERSE_ELEMENT_TYPES,
  EKOVERSE_INTERACTION_TYPES: () => EKOVERSE_INTERACTION_TYPES,
  SCOPE3_CATEGORIES_CONFIG: () => SCOPE3_CATEGORIES_CONFIG,
  SDG_GOALS: () => SDG_GOALS,
  TRANSACTION_TYPES: () => TRANSACTION_TYPES,
  USER_TYPES: () => USER_TYPES,
  VIDEO_INTERACTION_LIMITS: () => VIDEO_INTERACTION_LIMITS,
  VIDEO_INTERACTION_REWARDS: () => VIDEO_INTERACTION_REWARDS,
  achievementUnlock: () => achievementUnlock,
  achievements: () => achievements,
  actions: () => actions,
  adminAuditLogs: () => adminAuditLogs,
  audienceType: () => audienceType,
  challengeTypeSchema: () => challengeTypeSchema,
  challenges: () => challenges,
  departmentsTable: () => departmentsTable,
  ecoCoinTransactions: () => ecoCoinTransactions,
  ekoVerseElements: () => ekoVerseElements,
  ekoVerseInteractions: () => ekoVerseInteractions,
  ekoVerseWorlds: () => ekoVerseWorlds,
  insertActionSchema: () => insertActionSchema,
  insertChallengeSchema: () => insertChallengeSchema,
  insertDepartmentTableSchema: () => insertDepartmentTableSchema,
  insertEcoCoinTransactionSchema: () => insertEcoCoinTransactionSchema,
  insertEkoVerseElementSchema: () => insertEkoVerseElementSchema,
  insertEkoVerseInteractionSchema: () => insertEkoVerseInteractionSchema,
  insertEkoVerseWorldSchema: () => insertEkoVerseWorldSchema,
  insertMarketplaceItemSchema: () => insertMarketplaceItemSchema,
  insertNotificationSchema: () => insertNotificationSchema,
  insertPartnerSchema: () => insertPartnerSchema,
  insertScope3CategorySchema: () => insertScope3CategorySchema,
  insertScope3EmissionFactorSchema: () => insertScope3EmissionFactorSchema,
  insertScope3EntrySchema: () => insertScope3EntrySchema,
  insertScope3EvidenceSchema: () => insertScope3EvidenceSchema,
  insertUserChallengeSchema: () => insertUserChallengeSchema,
  insertUserSchema: () => insertUserSchema,
  insertVideoCommentSchema: () => insertVideoCommentSchema,
  insertVideoInteractionSchema: () => insertVideoInteractionSchema,
  insertVideoSchema: () => insertVideoSchema,
  institutionType: () => institutionType,
  institutions: () => institutions,
  marketplaceItems: () => marketplaceItems,
  notificationStatus: () => notificationStatus,
  notificationUserStatus: () => notificationUserStatus,
  notifications: () => notifications,
  organizations: () => organizations,
  partners: () => partners,
  passwordResetTokens: () => passwordResetTokens,
  scope3Categories: () => scope3Categories,
  scope3EmissionFactors: () => scope3EmissionFactors,
  scope3Entries: () => scope3Entries,
  scope3Evidence: () => scope3Evidence,
  sessions: () => sessions,
  transactionTypeSchema: () => transactionTypeSchema,
  userChallenges: () => userChallenges,
  userRole: () => userRole,
  userTypeSchema: () => userTypeSchema,
  users: () => users,
  videoComments: () => videoComments,
  videoInteractions: () => videoInteractions,
  videos: () => videos
});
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
  pgEnum
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
var institutionType, userRole, USER_TYPES, userTypeSchema, users, actions, achievements, insertUserSchema, insertActionSchema, ACTION_TYPES, BASE_CHALLENGE_TYPES, CHALLENGE_TYPES, COMMUNITY_CHALLENGE_TYPES, challengeTypeSchema, challenges, userChallenges, insertChallengeSchema, insertUserChallengeSchema, notificationStatus, audienceType, notifications, insertNotificationSchema, notificationUserStatus, ACHIEVEMENT_TYPES, achievementUnlock, TRANSACTION_TYPES, transactionTypeSchema, ecoCoinTransactions, partners, marketplaceItems, insertEcoCoinTransactionSchema, insertPartnerSchema, insertMarketplaceItemSchema, ECO_COIN_RATES, videos, videoComments, videoInteractions, insertVideoSchema, insertVideoCommentSchema, insertVideoInteractionSchema, VIDEO_INTERACTION_REWARDS, VIDEO_INTERACTION_LIMITS, ekoVerseWorlds, ekoVerseElements, ekoVerseInteractions, insertEkoVerseWorldSchema, insertEkoVerseElementSchema, insertEkoVerseInteractionSchema, EKOVERSE_ELEMENT_TYPES, EKOVERSE_INTERACTION_TYPES, ACTION_TO_EKOVERSE_MAPPING, scope3Categories, scope3Entries, scope3Evidence, scope3EmissionFactors, departmentsTable, organizations, adminAuditLogs, passwordResetTokens, sessions, institutions, insertScope3CategorySchema, insertScope3EntrySchema, insertScope3EvidenceSchema, insertScope3EmissionFactorSchema, insertDepartmentTableSchema, SCOPE3_CATEGORIES_CONFIG, SDG_GOALS;
var init_schema = __esm({
  "shared/schema.ts"() {
    "use strict";
    institutionType = pgEnum("institution_type", [
      "GOVERNMENT",
      "UNIVERSITY",
      "COMPANY",
      "NGO"
    ]);
    userRole = pgEnum("user_role", [
      "ADMIN",
      "STAFF",
      "STUDENT",
      "CITIZEN",
      "UNASSIGNED"
    ]);
    USER_TYPES = {
      INDIVIDUAL: "INDIVIDUAL",
      BUSINESS: "BUSINESS",
      GOVERNMENT: "GOVERNMENT",
      EDUCATION: "EDUCATION"
    };
    userTypeSchema = z.enum([
      "INDIVIDUAL",
      "BUSINESS",
      "GOVERNMENT",
      "EDUCATION"
    ]);
    users = pgTable(
      "users",
      {
        id: serial("id").primaryKey(),
        username: text("username").notNull().unique(),
        passwordHash: varchar("password_hash", { length: 255 }),
        // Hashed password
        role: userRole("role").notNull().default("UNASSIGNED"),
        // staff, student, citizen, admin
        organizationName: text("organization_name"),
        organizationSize: integer("organization_size"),
        points: integer("points").notNull().default(0),
        totalCo2Saved: real("total_co2_saved").notNull().default(0),
        totalPlasticReduced: real("total_plastic_reduced").notNull().default(0),
        totalEnergySaved: real("total_energy_saved").notNull().default(0),
        totalDistance: real("total_distance").notNull().default(0),
        totalWaterSaved: real("total_water_saved").notNull().default(0),
        // Additional fields for different user types
        jurisdiction: text("jurisdiction"),
        // For government users
        educationalLevel: text("educational_level"),
        // For educational institutions
        industryType: text("industry_type"),
        // For businesses
        preferences: text("preferences"),
        // JSON string for UI preferences
        email: text("email").unique().notNull(),
        ecoCoins: decimal("eco_coins", { precision: 10, scale: 2 }).notNull().default("0"),
        organizationId: integer("organization_id"),
        institutionId: uuid("institution_id"),
        institutionType: institutionType("institution_type"),
        // individual, business, government, education
        statusActive: boolean("status_active").notNull().default(true),
        failedAttempts: integer("failed_attempts").notNull().default(0),
        lockUntil: timestamp("lock_until", { withTimezone: true }),
        createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
        updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow()
      },
      (table) => [
        foreignKey({
          columns: [table.organizationId],
          foreignColumns: [organizations.id],
          name: "users_organization_id_fkey"
        }),
        foreignKey({
          columns: [table.institutionId],
          foreignColumns: [institutions.id],
          name: "users_institution_fk"
        })
      ]
    );
    actions = pgTable("actions", {
      id: serial("id").primaryKey(),
      userId: integer("user_id").notNull(),
      type: text("type").notNull(),
      points: integer("points").notNull(),
      completed: boolean("completed").notNull().default(false),
      completedAt: timestamp("completed_at"),
      co2Saved: real("co2_saved").notNull().default(0),
      plasticReduced: real("plastic_reduced").notNull().default(0),
      energySaved: real("energy_saved").notNull().default(0),
      distance: real("distance").notNull().default(0)
    });
    achievements = pgTable("achievements", {
      id: serial("id").primaryKey(),
      userId: integer("user_id").notNull(),
      type: text("type").notNull(),
      unlockedAt: timestamp("unlocked_at").notNull()
    });
    insertUserSchema = createInsertSchema(users).pick({
      username: true,
      passwordHash: true,
      organizationName: true,
      organizationSize: true,
      jurisdiction: true,
      educationalLevel: true,
      industryType: true,
      preferences: true,
      email: true
    });
    insertActionSchema = createInsertSchema(actions).pick({
      type: true,
      points: true
    });
    ACTION_TYPES = {
      RECYCLE: {
        type: "RECYCLE",
        points: 10,
        label: "Recycled Items",
        co2Saved: 2.5,
        plasticReduced: 0.5,
        energySaved: 0,
        validationType: "PHOTO",
        validationInstructions: "Upload a photo of your sorted recycling items"
      },
      TRANSPORT: {
        type: "TRANSPORT",
        points: 15,
        label: "Used Public Transport",
        co2Saved: 3.6,
        plasticReduced: 0,
        energySaved: 0,
        validationType: "TICKET",
        validationInstructions: "Upload a photo of your public transport ticket or pass"
      },
      ENERGY: {
        type: "ENERGY",
        points: 20,
        label: "Saved Energy",
        co2Saved: 1.5,
        plasticReduced: 0,
        energySaved: 5,
        validationType: "METER",
        validationInstructions: "Upload a photo of your utility meter reading or bill showing reduced consumption"
      },
      CYCLING: {
        type: "CYCLING",
        points: 0,
        // Changed from 25 to 0 since points will be calculated based on distance
        label: "Cycled Instead of Driving",
        co2Saved: 0.168,
        // CO2 saved per km cycled
        plasticReduced: 0,
        energySaved: 0,
        distancePoints: 0.168,
        // 1 eco-coin per kg of CO2 saved
        validationType: "GPS",
        validationInstructions: "Track your cycling route using GPS"
      },
      GARDENING: {
        type: "GARDENING",
        points: 30,
        label: "Garden Activity",
        co2Saved: 0.5,
        plasticReduced: 0,
        energySaved: 0,
        validationType: "PHOTO_WITH_DESCRIPTION",
        validationInstructions: "Upload a photo of your garden activity with a brief description"
      },
      TREE_PLANTING: {
        type: "TREE_PLANTING",
        points: 40,
        label: "Planted a Tree",
        co2Saved: 21.7,
        // Average CO2 absorption per tree per year
        plasticReduced: 0,
        energySaved: 0,
        validationType: "PHOTO_WITH_DESCRIPTION",
        validationInstructions: "Upload a photo of your planted tree with location details"
      },
      CAR_POOLING: {
        type: "CAR_POOLING",
        points: 15,
        label: "Shared a Ride",
        co2Saved: 2.4,
        // Average per journey
        plasticReduced: 0,
        energySaved: 1.2,
        validationType: "PHOTO_WITH_DESCRIPTION",
        validationInstructions: "Upload a photo showing you carpooling with details of the journey"
      },
      ZERO_WASTE: {
        type: "ZERO_WASTE",
        points: 20,
        label: "Zero Waste Action",
        co2Saved: 1.2,
        plasticReduced: 0.8,
        energySaved: 0.5,
        validationType: "PHOTO_WITH_DESCRIPTION",
        validationInstructions: "Upload a photo of your zero-waste alternatives or practices"
      },
      WATER_SAVING: {
        type: "WATER_SAVING",
        points: 18,
        label: "Saved Water",
        co2Saved: 0.9,
        plasticReduced: 0,
        energySaved: 0.8,
        validationType: "METER",
        validationInstructions: "Upload a photo of your water bill showing reduced consumption"
      },
      RENEWABLE_ENERGY_USE: {
        type: "RENEWABLE_ENERGY_USE",
        points: 35,
        label: "Used Renewable Energy",
        co2Saved: 8.5,
        plasticReduced: 0,
        energySaved: 12,
        validationType: "PHOTO_WITH_DESCRIPTION",
        validationInstructions: "Upload a photo of your renewable energy installation or contract"
      }
    };
    BASE_CHALLENGE_TYPES = {
      CYCLING_CHALLENGE: {
        type: "CYCLING_CHALLENGE",
        label: "Cycling Challenge",
        description: "Track your cycling routes and contribute to sustainable transport",
        validationType: "GPS",
        validationInstructions: "Use GPS tracking to record your cycling activities",
        defaultDuration: 30,
        pointsPerActivity: 50,
        unit: "km",
        sdgGoals: [3, 11, 13],
        defaultTarget: 100
      },
      WALKING_CHALLENGE: {
        type: "WALKING_CHALLENGE",
        label: "Walking Challenge",
        description: "Track your walking activities for a greener commute",
        validationType: "GPS",
        validationInstructions: "Use GPS tracking to record your walking activities",
        defaultDuration: 30,
        pointsPerActivity: 30,
        unit: "km",
        sdgGoals: [3, 11, 13],
        defaultTarget: 50
      },
      PUBLIC_TRANSPORT: {
        type: "PUBLIC_TRANSPORT",
        label: "Public Transport Champion",
        description: "Use public transport instead of driving. Track your journeys and reduce carbon emissions.",
        validationType: "TICKET",
        validationInstructions: "Upload your public transport tickets or passes",
        defaultDuration: 20,
        pointsPerActivity: 75,
        unit: "trips",
        sdgGoals: [11, 13, 3],
        defaultTarget: 20
      },
      ENERGY_REDUCTION: {
        type: "ENERGY_REDUCTION",
        label: "Energy Saver",
        description: "Reduce your household energy consumption",
        validationType: "METER",
        validationInstructions: "Upload utility meter readings showing reduced consumption",
        defaultDuration: 30,
        pointsPerActivity: 100,
        unit: "readings",
        sdgGoals: [7, 13, 11],
        defaultTarget: 4
      },
      TREE_PLANTING: {
        type: "TREE_PLANTING",
        label: "Tree Planting",
        description: "Plant trees to combat climate change and restore biodiversity",
        validationType: "PHOTO_WITH_DESCRIPTION",
        validationInstructions: "Upload photos of your planted trees with location details",
        defaultDuration: 60,
        pointsPerActivity: 120,
        unit: "trees",
        sdgGoals: [13, 15, 11],
        defaultTarget: 10
      },
      CAR_POOLING: {
        type: "CAR_POOLING",
        label: "Car-pooling",
        description: "Share rides to reduce the number of vehicles on the road and decrease emissions",
        validationType: "PHOTO_WITH_DESCRIPTION",
        validationInstructions: "Upload photos of your carpooling activity with details about the shared journey",
        defaultDuration: 30,
        pointsPerActivity: 60,
        unit: "trips",
        sdgGoals: [11, 13, 7],
        defaultTarget: 15
      },
      ZERO_WASTE_CHALLENGE: {
        type: "ZERO_WASTE_CHALLENGE",
        label: "Zero Waste Challenge",
        description: "Reduce personal waste by minimizing disposable products and single-use plastics",
        validationType: "PHOTO_WITH_DESCRIPTION",
        validationInstructions: "Upload photos of your zero-waste practices and reusable alternatives",
        defaultDuration: 30,
        pointsPerActivity: 80,
        unit: "days",
        sdgGoals: [12, 11, 14],
        defaultTarget: 30
      },
      WATER_CONSERVATION: {
        type: "WATER_CONSERVATION",
        label: "Water Conservation",
        description: "Reduce water usage and implement water-saving practices",
        validationType: "METER",
        validationInstructions: "Upload water bill readings showing reduced consumption",
        defaultDuration: 30,
        pointsPerActivity: 90,
        unit: "readings",
        sdgGoals: [6, 12, 13],
        defaultTarget: 4
      },
      RENEWABLE_ENERGY: {
        type: "RENEWABLE_ENERGY",
        label: "Renewable Energy",
        description: "Switch to or increase use of renewable energy sources",
        validationType: "PHOTO_WITH_DESCRIPTION",
        validationInstructions: "Upload photos and documentation of renewable energy installations or contracts",
        defaultDuration: 90,
        pointsPerActivity: 200,
        unit: "installations",
        sdgGoals: [7, 13, 11],
        defaultTarget: 1
      }
    };
    CHALLENGE_TYPES = BASE_CHALLENGE_TYPES;
    COMMUNITY_CHALLENGE_TYPES = {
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
        defaultTarget: 1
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
        defaultTarget: 7
      }
    };
    challengeTypeSchema = z.enum([
      ...Object.keys(CHALLENGE_TYPES),
      ...Object.keys(COMMUNITY_CHALLENGE_TYPES)
    ]);
    challenges = pgTable("challenges", {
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
      status: text("status").notNull().default("upcoming"),
      // upcoming, active, expired
      progress: integer("progress").notNull().default(0),
      co2Saved: real("co2_saved").notNull().default(0),
      participants: integer("participant").notNull().default(0),
      validationType: text("validation_type")
    });
    userChallenges = pgTable("user_challenges", {
      id: serial("id").primaryKey(),
      userId: integer("user_id").notNull().references(() => users.id),
      challengeId: integer("challenge_id").notNull().references(() => challenges.id),
      joinedAt: timestamp("joined_at").notNull().defaultNow(),
      progress: integer("progress").notNull().default(0),
      status: text("status").notNull().default("not_started"),
      // not_started, in_progress, completed
      completedAt: timestamp("completed_at"),
      rewardsClaimed: boolean("rewards_claimed").notNull().default(false)
    });
    insertChallengeSchema = createInsertSchema(challenges).pick({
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
      participants: true
    }).refine((data) => new Date(data.startDate) < new Date(data.endDate), {
      message: "Start date must be before end date",
      path: ["endDate"]
    }).refine((data) => data.targetValue > 0, {
      message: "Target must be a positive number",
      path: ["target"]
    }).refine(
      (data) => {
        const validTypes = [
          ...Object.keys(BASE_CHALLENGE_TYPES),
          ...Object.keys(COMMUNITY_CHALLENGE_TYPES)
        ];
        return validTypes.includes(data.type);
      },
      {
        message: `Challenge type must be one of: ${[
          ...Object.keys(BASE_CHALLENGE_TYPES),
          ...Object.keys(COMMUNITY_CHALLENGE_TYPES)
        ].join(", ")}`,
        path: ["type"]
      }
    ).refine(
      (data) => {
        const challengeType = {
          ...BASE_CHALLENGE_TYPES,
          ...COMMUNITY_CHALLENGE_TYPES
        }[data.type];
        return challengeType ? challengeType.unit === data.unit : false;
      },
      {
        message: "Unit must match the predefined unit for this challenge type",
        path: ["unit"]
      }
    );
    insertUserChallengeSchema = createInsertSchema(
      userChallenges
    ).pick({
      userId: true,
      challengeId: true,
      joinedAt: true,
      progress: true,
      status: true,
      rewardsClaimed: true,
      completedAt: true
    });
    notificationStatus = pgEnum("notification_status", [
      "UNREAD",
      "READ",
      "EXPIRED"
    ]);
    audienceType = pgEnum("audience_type", [
      "all",
      "student",
      "staff"
    ]);
    notifications = pgTable("notifications", {
      id: serial("id").primaryKey(),
      title: text("title").notNull(),
      message: text("message").notNull(),
      audienceType: audienceType("audience_type").notNull().default("all"),
      adminId: integer("admin_id").notNull().references(() => users.id),
      createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow()
    });
    insertNotificationSchema = createInsertSchema(notifications).pick({
      title: true,
      message: true,
      audienceType: true,
      adminId: true
    });
    notificationUserStatus = pgTable("notification_user_status", {
      id: serial("id").primaryKey(),
      notificationId: integer("notification_id").notNull().references(() => notifications.id, { onDelete: "cascade" }),
      userId: integer("user_id").notNull().references(() => users.id),
      status: notificationStatus("status").notNull().default("UNREAD"),
      readAt: timestamp("read_at", { withTimezone: true })
    });
    ACHIEVEMENT_TYPES = {
      BEGINNER: {
        type: "BEGINNER",
        label: "Eco Beginner",
        requirement: 100,
        description: "Start your sustainability journey",
        xpPoints: 100,
        rewards: {
          ecoCoins: 50,
          badge: "beginner"
        },
        criteria: "Earn your first 100 eco-points"
      },
      ECO_WARRIOR: {
        type: "ECO_WARRIOR",
        label: "Eco Warrior",
        requirement: 500,
        description: "Become a champion of sustainable living",
        xpPoints: 250,
        rewards: {
          ecoCoins: 200,
          badge: "warrior"
        },
        criteria: "Complete 10 challenges and earn 500 eco-points"
      },
      EARTH_GUARDIAN: {
        type: "EARTH_GUARDIAN",
        label: "Earth Guardian",
        requirement: 1e3,
        description: "Rise to the highest level of environmental stewardship",
        xpPoints: 500,
        rewards: {
          ecoCoins: 500,
          badge: "guardian"
        },
        criteria: "Complete 25 challenges and earn 1000 eco-points"
      },
      CYCLING_CHAMPION: {
        type: "CYCLING_CHAMPION",
        label: "Cycling Champion",
        requirement: 50,
        description: "Master of sustainable transportation",
        xpPoints: 300,
        rewards: {
          ecoCoins: 150,
          badge: "cycling"
        },
        criteria: "Complete 50km of cycling challenges"
      },
      WASTE_WARRIOR: {
        type: "WASTE_WARRIOR",
        label: "Waste Warrior",
        requirement: 30,
        description: "Champion of zero waste living",
        xpPoints: 200,
        rewards: {
          ecoCoins: 100,
          badge: "recycling"
        },
        criteria: "Complete 10 recycling challenges"
      },
      ENERGY_MASTER: {
        type: "ENERGY_MASTER",
        label: "Energy Master",
        requirement: 40,
        description: "Expert in energy conservation",
        xpPoints: 250,
        rewards: {
          ecoCoins: 125,
          badge: "energy"
        },
        criteria: "Save 1000kWh through energy challenges"
      },
      TREE_PLANTER: {
        type: "TREE_PLANTER",
        label: "Tree Planter",
        requirement: 20,
        description: "Reforestation champion helping to combat climate change",
        xpPoints: 350,
        rewards: {
          ecoCoins: 175,
          badge: "treeplanter"
        },
        criteria: "Plant 20 trees through tree planting challenges"
      },
      CARPOOLING_HERO: {
        type: "CARPOOLING_HERO",
        label: "Carpooling Hero",
        requirement: 25,
        description: "Shared mobility advocate reducing carbon emissions",
        xpPoints: 280,
        rewards: {
          ecoCoins: 140,
          badge: "carpool"
        },
        criteria: "Complete 25 carpooling trips"
      },
      WATER_GUARDIAN: {
        type: "WATER_GUARDIAN",
        label: "Water Guardian",
        requirement: 35,
        description: "Protector of our planet's most precious resource",
        xpPoints: 300,
        rewards: {
          ecoCoins: 150,
          badge: "water"
        },
        criteria: "Save 5000 liters of water through water conservation challenges"
      }
    };
    achievementUnlock = pgTable("achievement_unlocks", {
      id: serial("id").primaryKey(),
      userId: integer("user_id").notNull(),
      achievementType: text("achievement_type").notNull(),
      unlockedAt: timestamp("unlocked_at").notNull().defaultNow(),
      notified: boolean("notified").notNull().default(false),
      xpEarned: integer("xp_earned").notNull(),
      coinsEarned: integer("coins_earned").notNull()
    });
    TRANSACTION_TYPES = {
      EARNING: "EARNING",
      PARTNER_REDEMPTION: "PARTNER_REDEMPTION",
      MARKETPLACE_PURCHASE: "MARKETPLACE_PURCHASE",
      MARKETPLACE_SALE: "MARKETPLACE_SALE",
      GIFT_SENT: "GIFT_SENT",
      GIFT_RECEIVED: "GIFT_RECEIVED"
    };
    transactionTypeSchema = z.enum([
      "EARNING",
      "PARTNER_REDEMPTION",
      "MARKETPLACE_PURCHASE",
      "MARKETPLACE_SALE",
      "GIFT_SENT",
      "GIFT_RECEIVED"
    ]);
    ecoCoinTransactions = pgTable("eco_coin_transactions", {
      id: serial("id").primaryKey(),
      userId: integer("user_id").notNull(),
      type: text("type").notNull(),
      amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
      co2Saved: decimal("co2_saved", { precision: 10, scale: 2 }),
      partnerCode: text("partner_code"),
      marketplaceItemId: integer("marketplace_item_id"),
      description: text("description"),
      createdAt: timestamp("created_at").notNull().defaultNow()
    });
    partners = pgTable("partners", {
      id: serial("id").primaryKey(),
      code: text("code").notNull().unique(),
      name: text("name").notNull(),
      conversionRate: decimal("conversion_rate", {
        precision: 10,
        scale: 2
      }).notNull(),
      active: boolean("active").notNull().default(true),
      minRedemption: decimal("min_redemption", {
        precision: 10,
        scale: 2
      }).notNull(),
      maxRedemption: decimal("max_redemption", {
        precision: 10,
        scale: 2
      }).notNull()
    });
    marketplaceItems = pgTable("marketplace_items", {
      id: serial("id").primaryKey(),
      sellerId: integer("seller_id").notNull(),
      title: text("title").notNull(),
      description: text("description"),
      priceInCoins: decimal("price_in_coins", {
        precision: 10,
        scale: 2
      }).notNull(),
      imageUrl: text("image_url"),
      status: text("status").notNull().default("ACTIVE"),
      createdAt: timestamp("created_at").notNull().defaultNow()
    });
    insertEcoCoinTransactionSchema = createInsertSchema(
      ecoCoinTransactions
    ).pick({
      userId: true,
      type: true,
      amount: true,
      co2Saved: true,
      partnerCode: true,
      marketplaceItemId: true,
      description: true
    });
    insertPartnerSchema = createInsertSchema(partners).pick({
      code: true,
      name: true,
      conversionRate: true,
      active: true,
      minRedemption: true,
      maxRedemption: true
    });
    insertMarketplaceItemSchema = createInsertSchema(
      marketplaceItems
    ).pick({
      sellerId: true,
      title: true,
      description: true,
      priceInCoins: true,
      imageUrl: true
    });
    ECO_COIN_RATES = {
      PARTNER_VALUE: 0.15,
      // $0.15 per coin for partner redemptions
      MARKETPLACE_VALUE: 0.5,
      // $0.50 per coin for marketplace transactions
      CO2_TO_COIN_RATE: 1
      // 1 coin per kg of CO2 saved
    };
    videos = pgTable("videos", {
      id: serial("id").primaryKey(),
      userId: integer("user_id").notNull(),
      title: text("title").notNull(),
      description: text("description"),
      videoUrl: text("video_url").notNull(),
      thumbnailUrl: text("thumbnail_url"),
      duration: integer("duration").notNull(),
      // in seconds
      views: integer("views").notNull().default(0),
      likes: integer("likes").notNull().default(0),
      createdAt: timestamp("created_at").notNull().defaultNow(),
      status: text("status").notNull().default("PENDING"),
      // PENDING, APPROVED, REJECTED
      moderationFlags: text("moderation_flags")
      // JSON string for AI moderation results
    });
    videoComments = pgTable("video_comments", {
      id: serial("id").primaryKey(),
      videoId: integer("video_id").notNull(),
      userId: integer("user_id").notNull(),
      content: text("content").notNull(),
      createdAt: timestamp("created_at").notNull().defaultNow()
    });
    videoInteractions = pgTable("video_interactions", {
      id: serial("id").primaryKey(),
      videoId: integer("video_id").notNull(),
      userId: integer("user_id").notNull(),
      type: text("type").notNull(),
      // WATCH, LIKE, COMMENT
      createdAt: timestamp("created_at").notNull().defaultNow(),
      ecoCoinsEarned: decimal("eco_coins_earned", {
        precision: 10,
        scale: 2
      }).notNull()
    });
    insertVideoSchema = createInsertSchema(videos).pick({
      userId: true,
      title: true,
      description: true,
      videoUrl: true,
      thumbnailUrl: true,
      duration: true
    });
    insertVideoCommentSchema = createInsertSchema(videoComments).pick({
      videoId: true,
      userId: true,
      content: true
    });
    insertVideoInteractionSchema = createInsertSchema(
      videoInteractions
    ).pick({
      videoId: true,
      userId: true,
      type: true,
      ecoCoinsEarned: true
    });
    VIDEO_INTERACTION_REWARDS = {
      WATCH: 0.5,
      // eco-coins per watch
      UPLOAD: 1,
      // eco-coins per upload
      LIKE: 0.2,
      // eco-coins per like
      COMMENT: 0.2
      // eco-coins per comment
    };
    VIDEO_INTERACTION_LIMITS = {
      WATCH_PER_DAY: 5,
      UPLOAD_PER_WEEK: 2,
      INTERACTIONS_PER_DAY: 10
      // likes + comments combined
    };
    ekoVerseWorlds = pgTable("ekoverse_worlds", {
      id: serial("id").primaryKey(),
      userId: integer("user_id").notNull(),
      name: text("name").notNull(),
      description: text("description"),
      worldState: text("world_state").notNull(),
      // JSON string representing world state
      worldLevel: integer("world_level").notNull().default(1),
      lastVisited: timestamp("last_visited").notNull().defaultNow(),
      createdAt: timestamp("created_at").notNull().defaultNow(),
      isPublic: boolean("is_public").notNull().default(false)
    });
    ekoVerseElements = pgTable("ekoverse_elements", {
      id: serial("id").primaryKey(),
      worldId: integer("world_id").notNull(),
      type: text("type").notNull(),
      // TREE, WATER, BUILDING, etc.
      position: text("position").notNull(),
      // JSON string with x,y,z coordinates
      scale: text("scale").notNull(),
      // JSON string with scale factors
      rotation: text("rotation").notNull(),
      // JSON string with rotation values
      state: text("state").notNull(),
      // JSON string with element state
      createdAt: timestamp("created_at").notNull().defaultNow()
    });
    ekoVerseInteractions = pgTable("ekoverse_interactions", {
      id: serial("id").primaryKey(),
      worldId: integer("world_id").notNull(),
      userId: integer("user_id").notNull(),
      // The user interacting with the world
      type: text("type").notNull(),
      // VISIT, MODIFY, COLLABORATE, etc.
      details: text("details"),
      // JSON string with interaction details
      createdAt: timestamp("created_at").notNull().defaultNow()
    });
    insertEkoVerseWorldSchema = createInsertSchema(
      ekoVerseWorlds
    ).pick({
      userId: true,
      name: true,
      description: true,
      worldState: true,
      worldLevel: true,
      isPublic: true
    });
    insertEkoVerseElementSchema = createInsertSchema(
      ekoVerseElements
    ).pick({
      worldId: true,
      type: true,
      position: true,
      scale: true,
      rotation: true,
      state: true
    });
    insertEkoVerseInteractionSchema = createInsertSchema(
      ekoVerseInteractions
    ).pick({
      worldId: true,
      userId: true,
      type: true,
      details: true
    });
    EKOVERSE_ELEMENT_TYPES = {
      TREE: "TREE",
      WATER: "WATER",
      BUILDING: "BUILDING",
      SOLAR_PANEL: "SOLAR_PANEL",
      WIND_TURBINE: "WIND_TURBINE",
      GARDEN: "GARDEN",
      RECYCLING_CENTER: "RECYCLING_CENTER"
    };
    EKOVERSE_INTERACTION_TYPES = {
      VISIT: "VISIT",
      MODIFY: "MODIFY",
      COLLABORATE: "COLLABORATE",
      SHARE: "SHARE"
    };
    ACTION_TO_EKOVERSE_MAPPING = {
      RECYCLE: {
        elements: [EKOVERSE_ELEMENT_TYPES.RECYCLING_CENTER],
        growthFactor: 0.1
        // Element growth per action
      },
      TRANSPORT: {
        elements: [EKOVERSE_ELEMENT_TYPES.BUILDING],
        growthFactor: 0.15
      },
      ENERGY: {
        elements: [
          EKOVERSE_ELEMENT_TYPES.SOLAR_PANEL,
          EKOVERSE_ELEMENT_TYPES.WIND_TURBINE
        ],
        growthFactor: 0.2
      },
      CYCLING: {
        elements: [EKOVERSE_ELEMENT_TYPES.TREE],
        growthFactor: 0.05
        // Per km
      },
      GARDENING: {
        elements: [EKOVERSE_ELEMENT_TYPES.GARDEN],
        growthFactor: 0.3
      },
      TREE_PLANTING: {
        elements: [EKOVERSE_ELEMENT_TYPES.TREE],
        growthFactor: 0.4
        // Higher impact for direct tree planting
      },
      CAR_POOLING: {
        elements: [EKOVERSE_ELEMENT_TYPES.BUILDING],
        growthFactor: 0.15
      },
      ZERO_WASTE_CHALLENGE: {
        elements: [EKOVERSE_ELEMENT_TYPES.RECYCLING_CENTER],
        growthFactor: 0.25
      },
      WATER_CONSERVATION: {
        elements: [EKOVERSE_ELEMENT_TYPES.WATER],
        growthFactor: 0.2
      },
      RENEWABLE_ENERGY: {
        elements: [
          EKOVERSE_ELEMENT_TYPES.SOLAR_PANEL,
          EKOVERSE_ELEMENT_TYPES.WIND_TURBINE
        ],
        growthFactor: 0.35
      }
    };
    scope3Categories = pgTable("scope3_categories", {
      id: serial("id").primaryKey(),
      name: text("name").notNull(),
      description: text("description").notNull(),
      inputFields: text("input_fields").notNull(),
      // JSON array of required input fields
      formula: text("formula").notNull(),
      // Formula for calculating CO2e
      sdgGoals: text("sdg_goals").notNull(),
      // JSON array of related SDG numbers
      active: boolean("active").notNull().default(true)
    });
    scope3Entries = pgTable("scope3_entries", {
      id: serial("id").primaryKey(),
      userId: integer("user_id").notNull(),
      categoryId: integer("category_id").notNull(),
      department: text("department"),
      inputData: text("input_data").notNull(),
      // JSON object with input values
      calculatedCo2e: decimal("calculated_co2e", {
        precision: 12,
        scale: 3
      }).notNull(),
      relatedSdgs: text("related_sdgs").notNull(),
      // JSON array of related SDG numbers
      evidenceId: integer("evidence_id"),
      // Reference to evidence table
      submittedAt: timestamp("submitted_at").notNull().defaultNow(),
      validatedAt: timestamp("validated_at"),
      validatedBy: integer("validated_by")
    });
    scope3Evidence = pgTable("scope3_evidence", {
      id: serial("id").primaryKey(),
      submitterName: text("submitter_name").notNull(),
      submitterDepartment: text("submitter_department"),
      submitterEmail: text("submitter_email").notNull(),
      submitterPhone: text("submitter_phone"),
      imageUrls: text("image_urls").notNull(),
      // JSON array of image URLs
      uploadedAt: timestamp("uploaded_at").notNull().defaultNow(),
      createdAt: timestamp("created_at").notNull().defaultNow()
    });
    scope3EmissionFactors = pgTable("scope3_emission_factors", {
      id: serial("id").primaryKey(),
      scope3Category: text("scope3_category").notNull(),
      method: text("method").notNull(),
      itemName: text("item_name"),
      epa2024Factor: decimal("EPA_2024_factor", {
        precision: 10,
        scale: 6
      }).notNull(),
      defra2023Factor: decimal("DEFRA_2023_factor", {
        precision: 10,
        scale: 6
      }).notNull(),
      nger2024Factor: decimal("NGER_2024_factor", {
        precision: 10,
        scale: 6
      }).notNull(),
      createdAt: timestamp("created_at").notNull().defaultNow(),
      updatedAt: timestamp("updated_at").notNull().defaultNow()
    });
    departmentsTable = pgTable("departments_table", {
      id: serial("id").primaryKey(),
      name: text("name").notNull().unique(),
      organizationId: integer("organization_id"),
      userCount: integer("user_count").notNull().default(0),
      isActive: boolean("is_active").notNull().default(true)
    });
    organizations = pgTable("organizations", {
      id: integer().primaryKey().generatedAlwaysAsIdentity({
        name: "organizations_id_seq",
        startWith: 1,
        increment: 1,
        minValue: 1,
        maxValue: 2147483647,
        cache: 1
      }),
      name: text().notNull(),
      type: text().notNull(),
      description: text(),
      location: text(),
      createdAt: timestamp("created_at", { mode: "string" }).default(sql`CURRENT_TIMESTAMP`).notNull(),
      websiteUrl: text("website_url"),
      verified: boolean().default(false)
    });
    adminAuditLogs = pgTable("admin_audit_logs", {
      id: uuid("id").primaryKey().defaultRandom(),
      adminId: integer("admin_id").notNull(),
      action: varchar("action", { length: 128 }).notNull(),
      targetUserId: integer("target_user_id"),
      details: jsonb("details"),
      createdAt: timestamp("created_at", { withTimezone: true }).defaultNow()
    });
    passwordResetTokens = pgTable("password_reset_tokens", {
      id: serial("id").primaryKey().notNull(),
      userId: integer("user_id").notNull(),
      tokenHash: varchar("token_hash", { length: 255 }).notNull(),
      expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
      used: boolean("used").notNull().default(false),
      createdAt: timestamp("created_at", { withTimezone: true }).defaultNow()
    });
    sessions = pgTable(
      "sessions",
      {
        id: uuid("id").defaultRandom().primaryKey().notNull(),
        userId: integer("user_id").notNull(),
        expiresAt: timestamp("expires_at", { mode: "string" }).notNull()
      },
      (table) => [
        foreignKey({
          columns: [table.userId],
          foreignColumns: [users.id],
          name: "sessions_user_id_fkey"
        })
      ]
    );
    institutions = pgTable("institutions", {
      id: uuid("id").primaryKey().defaultRandom(),
      name: varchar("name", { length: 255 }).notNull(),
      type: institutionType("type").notNull(),
      emailDomains: text("email_domains").array(),
      autoEnrollEnabled: boolean("auto_enroll_enabled").notNull().default(false),
      samlEntityId: varchar("saml_entity_id", { length: 512 }),
      samlSsoUrl: varchar("saml_sso_url", { length: 1024 }),
      samlCert: text("saml_cert"),
      ssoEnabled: boolean("sso_enabled").notNull().default(false)
    });
    insertScope3CategorySchema = createInsertSchema(
      scope3Categories
    ).pick({
      name: true,
      description: true,
      inputFields: true,
      formula: true,
      sdgGoals: true,
      active: true
    });
    insertScope3EntrySchema = createInsertSchema(scope3Entries).pick({
      userId: true,
      categoryId: true,
      department: true,
      inputData: true,
      calculatedCo2e: true,
      relatedSdgs: true,
      evidenceId: true
    });
    insertScope3EvidenceSchema = createInsertSchema(scope3Evidence).pick({
      submitterName: true,
      submitterDepartment: true,
      submitterEmail: true,
      submitterPhone: true,
      imageUrls: true
    });
    insertScope3EmissionFactorSchema = createInsertSchema(
      scope3EmissionFactors
    ).pick({
      scope3Category: true,
      method: true,
      itemName: true,
      epa2024Factor: true,
      defra2023Factor: true,
      nger2024Factor: true
    });
    insertDepartmentTableSchema = createInsertSchema(
      departmentsTable
    ).pick({
      name: true,
      organizationId: true,
      userCount: true,
      isActive: true
    });
    SCOPE3_CATEGORIES_CONFIG = {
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
        sdgGoals: [7, 13]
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
        sdgGoals: [9, 12, 13]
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
        sdgGoals: [12, 13, 6]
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
        sdgGoals: [11, 13, 3]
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
        sdgGoals: [11, 13, 3]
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
        sdgGoals: [9, 11, 13]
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
        sdgGoals: [12, 8, 13]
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
        sdgGoals: [7, 11, 13]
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
        sdgGoals: [9, 11, 13]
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
        sdgGoals: [9, 12, 13]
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
        sdgGoals: [9, 12, 13]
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
        sdgGoals: [9, 12, 13]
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
        sdgGoals: [9, 12, 13]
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
        sdgGoals: [9, 12, 13]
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
        sdgGoals: [9, 12, 13]
      }
    };
    SDG_GOALS = {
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
      17: { name: "Partnerships for the Goals", color: "#19486A" }
    };
  }
});

// server/db.ts
import { Pool, neonConfig } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-serverless";
import ws from "ws";
import "dotenv/config";
var pool, db;
var init_db = __esm({
  "server/db.ts"() {
    "use strict";
    init_schema();
    neonConfig.webSocketConstructor = ws;
    if (!process.env.DATABASE_URL) {
      throw new Error(
        "DATABASE_URL must be set. Did you forget to provision a database?"
      );
    }
    pool = new Pool({ connectionString: process.env.DATABASE_URL });
    db = drizzle({ client: pool, schema: schema_exports });
  }
});

// server/storage.ts
var storage_exports = {};
__export(storage_exports, {
  DatabaseStorage: () => DatabaseStorage,
  storage: () => storage
});
import {
  eq,
  desc,
  sql as sql2,
  and,
  or,
  isNull
} from "drizzle-orm";
var DatabaseStorage, storage;
var init_storage = __esm({
  "server/storage.ts"() {
    "use strict";
    init_schema();
    init_db();
    DatabaseStorage = class {
      async getUser(id) {
        const [user] = await db.select().from(users).where(eq(users.id, id));
        return user;
      }
      async getUserByEmail(email) {
        const [user] = await db.select().from(users).where(eq(users.email, email));
        return user;
      }
      async getAllUsers() {
        return db.select().from(users);
      }
      async getUserByUsername(username) {
        const [user] = await db.select().from(users).where(eq(users.username, username));
        return user;
      }
      async createUser(insertUser) {
        const [user] = await db.insert(users).values(insertUser).returning();
        return user;
      }
      async getUserActions(userId) {
        return db.select().from(actions).where(eq(actions.userId, userId));
      }
      async getAction(id) {
        const [action] = await db.select().from(actions).where(eq(actions.id, id));
        return action;
      }
      async createAction(userId, insertAction) {
        const [action] = await db.insert(actions).values({
          ...insertAction,
          userId,
          completed: false,
          completedAt: null,
          co2Saved: insertAction.co2Saved,
          plasticReduced: insertAction.plasticReduced,
          energySaved: insertAction.energySaved,
          distance: insertAction.distance || 0
        }).returning();
        return action;
      }
      async completeAction(actionId) {
        const [action] = await db.update(actions).set({ completed: true, completedAt: /* @__PURE__ */ new Date() }).where(eq(actions.id, actionId)).returning();
        return action;
      }
      async getUserAchievements(userId) {
        return db.select().from(achievements).where(eq(achievements.userId, userId));
      }
      async createAchievement(userId, type) {
        const [achievement] = await db.insert(achievements).values({ userId, type, unlockedAt: /* @__PURE__ */ new Date() }).returning();
        return achievement;
      }
      async getLeaderboard() {
        return db.select().from(users).orderBy(desc(users.points)).limit(10);
      }
      async updateUserPoints(userId, points, impactMetrics) {
        const [user] = await db.update(users).set({
          points: sql2`${users.points} + ${points}`,
          totalCo2Saved: sql2`${users.totalCo2Saved} + ${impactMetrics.co2Saved}`,
          totalPlasticReduced: sql2`${users.totalPlasticReduced} + ${impactMetrics.plasticReduced}`,
          totalEnergySaved: sql2`${users.totalEnergySaved} + ${impactMetrics.energySaved}`,
          totalDistance: sql2`${users.totalDistance} + ${impactMetrics.distance || 0}`
        }).where(eq(users.id, userId)).returning();
        return user;
      }
      // New methods implementation
      async getUserEcoCoins(userId) {
        const [user] = await db.select({ ecoCoins: users.ecoCoins }).from(users).where(eq(users.id, userId));
        return user ? parseFloat(user.ecoCoins.toString()) : 0;
      }
      async createEcoCoinTransaction(transaction) {
        const [newTransaction] = await db.insert(ecoCoinTransactions).values({
          ...transaction,
          createdAt: /* @__PURE__ */ new Date()
        }).returning();
        return newTransaction;
      }
      async getUserTransactions(userId) {
        return db.select().from(ecoCoinTransactions).where(eq(ecoCoinTransactions.userId, userId)).orderBy(desc(ecoCoinTransactions.createdAt));
      }
      async getPartner(code) {
        const [partner] = await db.select().from(partners).where(eq(partners.code, code));
        return partner;
      }
      async createPartner(partner) {
        const [newPartner] = await db.insert(partners).values(partner).returning();
        return newPartner;
      }
      async getMarketplaceItem(id) {
        const [item] = await db.select().from(marketplaceItems).where(eq(marketplaceItems.id, id));
        return item;
      }
      async createMarketplaceItem(item) {
        const [newItem] = await db.insert(marketplaceItems).values(item).returning();
        return newItem;
      }
      async updateUserEcoCoins(userId, amount) {
        const [user] = await db.update(users).set({
          ecoCoins: sql2`${users.ecoCoins} + ${amount}`
        }).where(eq(users.id, userId)).returning();
        return user;
      }
      async getActivePartners() {
        return db.select().from(partners).where(eq(partners.active, true));
      }
      async getMarketplaceItems(status = "ACTIVE") {
        return db.select().from(marketplaceItems).where(eq(marketplaceItems.status, status)).orderBy(desc(marketplaceItems.createdAt));
      }
      async getTransaction(id) {
        const [transaction] = await db.select().from(ecoCoinTransactions).where(eq(ecoCoinTransactions.id, id));
        return transaction;
      }
      async deleteTransaction(id) {
        await db.delete(ecoCoinTransactions).where(eq(ecoCoinTransactions.id, id));
      }
      // Implement video-related methods
      async createVideo(video) {
        const [newVideo] = await db.insert(videos).values(video).returning();
        return newVideo;
      }
      async getVideos() {
        return db.select().from(videos).where(sql2`${videos.status} IN ('APPROVED', 'PENDING')`).orderBy(desc(videos.createdAt));
      }
      async getVideo(id) {
        const [video] = await db.select().from(videos).where(eq(videos.id, id));
        return video;
      }
      async updateVideoStatus(id, status) {
        const [video] = await db.update(videos).set({ status }).where(eq(videos.id, id)).returning();
        return video;
      }
      async incrementVideoViews(id) {
        const [video] = await db.update(videos).set({ views: sql2`${videos.views} + 1` }).where(eq(videos.id, id)).returning();
        return video;
      }
      async incrementVideoLikes(id) {
        const [video] = await db.update(videos).set({ likes: sql2`${videos.likes} + 1` }).where(eq(videos.id, id)).returning();
        return video;
      }
      async createVideoComment(comment) {
        const [newComment] = await db.insert(videoComments).values(comment).returning();
        return newComment;
      }
      async getVideoComments(videoId) {
        return db.select().from(videoComments).where(eq(videoComments.videoId, videoId)).orderBy(desc(videoComments.createdAt));
      }
      async createVideoInteraction(interaction) {
        const [newInteraction] = await db.insert(videoInteractions).values(interaction).returning();
        return newInteraction;
      }
      async getUserInteractions(userId, type, timeframe) {
        const date = /* @__PURE__ */ new Date();
        if (timeframe === "day") {
          date.setDate(date.getDate() - 1);
        } else if (timeframe === "week") {
          date.setDate(date.getDate() - 7);
        }
        return db.select().from(videoInteractions).where(
          sql2`${videoInteractions.userId} = ${userId} 
        AND ${videoInteractions.type} = ${type}
        AND ${videoInteractions.createdAt} >= ${date.toISOString()}`
        ).orderBy(desc(videoInteractions.createdAt));
      }
      async deleteVideo(id) {
        await db.delete(videos).where(eq(videos.id, id));
      }
      // EkoVerse methods implementation
      async createEkoVerseWorld(world) {
        const [newWorld] = await db.insert(ekoVerseWorlds).values({
          ...world,
          createdAt: /* @__PURE__ */ new Date(),
          lastVisited: /* @__PURE__ */ new Date()
        }).returning();
        return newWorld;
      }
      async getEkoVerseWorld(id) {
        const [world] = await db.select().from(ekoVerseWorlds).where(eq(ekoVerseWorlds.id, id));
        return world;
      }
      async getUserEkoVerseWorld(userId) {
        const [world] = await db.select().from(ekoVerseWorlds).where(eq(ekoVerseWorlds.userId, userId)).orderBy(desc(ekoVerseWorlds.createdAt)).limit(1);
        return world;
      }
      async updateEkoVerseWorld(id, data) {
        const [world] = await db.update(ekoVerseWorlds).set({
          ...data,
          lastVisited: /* @__PURE__ */ new Date()
        }).where(eq(ekoVerseWorlds.id, id)).returning();
        return world;
      }
      async createEkoVerseElement(element) {
        const [newElement] = await db.insert(ekoVerseElements).values({
          ...element,
          createdAt: /* @__PURE__ */ new Date()
        }).returning();
        return newElement;
      }
      async getEkoVerseElements(worldId) {
        return db.select().from(ekoVerseElements).where(eq(ekoVerseElements.worldId, worldId));
      }
      async updateEkoVerseElement(id, data) {
        const [element] = await db.update(ekoVerseElements).set(data).where(eq(ekoVerseElements.id, id)).returning();
        return element;
      }
      async removeEkoVerseElement(id) {
        await db.delete(ekoVerseElements).where(eq(ekoVerseElements.id, id));
      }
      async createEkoVerseInteraction(interaction) {
        const [newInteraction] = await db.insert(ekoVerseInteractions).values({
          ...interaction,
          createdAt: /* @__PURE__ */ new Date()
        }).returning();
        return newInteraction;
      }
      async getEkoVerseInteractions(worldId) {
        return db.select().from(ekoVerseInteractions).where(eq(ekoVerseInteractions.worldId, worldId)).orderBy(desc(ekoVerseInteractions.createdAt));
      }
      async getPublicEkoVerseWorlds() {
        return db.select().from(ekoVerseWorlds).where(eq(ekoVerseWorlds.isPublic, true)).orderBy(desc(ekoVerseWorlds.lastVisited)).limit(10);
      }
      async processUserActionForEkoVerse(userId, actionType, actionData) {
        let world = await this.getUserEkoVerseWorld(userId);
        if (!world) {
          world = await this.createEkoVerseWorld({
            userId,
            name: "My EkoVerse",
            description: "My personal sustainability world",
            worldState: JSON.stringify({
              level: 1,
              environment: "GRASSLAND",
              weather: "CLEAR",
              time: "DAY"
            }),
            worldLevel: 1,
            isPublic: false
          });
        }
        const { ACTION_TO_EKOVERSE_MAPPING: ACTION_TO_EKOVERSE_MAPPING2 } = await Promise.resolve().then(() => (init_schema(), schema_exports));
        if (!(actionType in ACTION_TO_EKOVERSE_MAPPING2)) return;
        const mapping = ACTION_TO_EKOVERSE_MAPPING2[actionType];
        for (const elementType of mapping.elements) {
          const elements2 = await this.getEkoVerseElements(world.id);
          const existingElements = elements2.filter(
            (e) => JSON.parse(e.type) === elementType
          );
          if (existingElements.length > 0) {
            const element = existingElements[Math.floor(Math.random() * existingElements.length)];
            const state = JSON.parse(element.state);
            const scale = JSON.parse(element.scale);
            const growthFactor = mapping.growthFactor;
            const newScale = {
              x: scale.x * (1 + growthFactor),
              y: scale.y * (1 + growthFactor),
              z: scale.z * (1 + growthFactor)
            };
            state.health = Math.min(100, (state.health || 50) + 10);
            state.lastInteraction = (/* @__PURE__ */ new Date()).toISOString();
            await this.updateEkoVerseElement(element.id, {
              scale: JSON.stringify(newScale),
              state: JSON.stringify(state)
            });
          } else {
            const position = {
              x: Math.random() * 100 - 50,
              // -50 to 50
              y: 0,
              // Ground level
              z: Math.random() * 100 - 50
              // -50 to 50
            };
            const scale = {
              x: 1,
              y: 1,
              z: 1
            };
            const rotation = {
              x: 0,
              y: Math.random() * Math.PI * 2,
              // Random rotation around Y axis
              z: 0
            };
            const state = {
              health: 50,
              age: 0,
              lastInteraction: (/* @__PURE__ */ new Date()).toISOString()
            };
            await this.createEkoVerseElement({
              worldId: world.id,
              type: JSON.stringify(elementType),
              position: JSON.stringify(position),
              scale: JSON.stringify(scale),
              rotation: JSON.stringify(rotation),
              state: JSON.stringify(state)
            });
          }
        }
        await this.createEkoVerseInteraction({
          worldId: world.id,
          userId,
          type: "MODIFY",
          details: JSON.stringify({
            actionType,
            actionData,
            timestamp: (/* @__PURE__ */ new Date()).toISOString()
          })
        });
        const elements = await this.getEkoVerseElements(world.id);
        if (elements.length >= world.worldLevel * 5) {
          await this.updateEkoVerseWorld(world.id, {
            worldLevel: world.worldLevel + 1,
            worldState: JSON.stringify({
              ...JSON.parse(world.worldState),
              level: world.worldLevel + 1
            })
          });
        }
      }
      // Scope 3 Emissions methods implementation
      async getScope3Categories() {
        return db.select().from(scope3Categories).where(eq(scope3Categories.active, true));
      }
      async getScope3Category(id) {
        const [category] = await db.select().from(scope3Categories).where(eq(scope3Categories.id, id));
        return category;
      }
      async createScope3Category(category) {
        const [created] = await db.insert(scope3Categories).values(category).returning();
        return created;
      }
      async createScope3Entry(entry) {
        const [created] = await db.insert(scope3Entries).values(entry).returning();
        return created;
      }
      // Scope 3 Evidence methods
      async createScope3Evidence(evidence) {
        const [created] = await db.insert(scope3Evidence).values(evidence).returning();
        return created;
      }
      async getScope3Evidence(id) {
        const [evidence] = await db.select().from(scope3Evidence).where(eq(scope3Evidence.id, id)).limit(1);
        return evidence;
      }
      async getScope3Entries(options) {
        const conditions = [];
        if (options?.userId) {
          conditions.push(eq(scope3Entries.userId, options.userId));
        }
        if (options?.categoryId) {
          conditions.push(eq(scope3Entries.categoryId, options.categoryId));
        }
        if (options?.department) {
          conditions.push(eq(scope3Entries.department, options.department));
        }
        if (conditions.length === 0) {
          return db.select().from(scope3Entries);
        }
        return db.select().from(scope3Entries).where(conditions[0]);
      }
      async getDepartments() {
        return db.select().from(departmentsTable).where(eq(departmentsTable.isActive, true));
      }
      async createDepartment(department) {
        const [created] = await db.insert(departmentsTable).values(department).returning();
        return created;
      }
      async getScope3EntriesForDashboard(startDate, endDate) {
        return db.select().from(scope3Entries).where(
          sql2`${scope3Entries.submittedAt} >= ${startDate} AND ${scope3Entries.submittedAt} <= ${endDate}`
        ).orderBy(desc(scope3Entries.submittedAt));
      }
      async getDailyActiveUsersScope3(startDate, endDate) {
        const result = await db.select({
          date: sql2`DATE(${scope3Entries.submittedAt})`,
          count: sql2`COUNT(DISTINCT ${scope3Entries.userId})`
        }).from(scope3Entries).where(
          sql2`${scope3Entries.submittedAt} >= ${startDate} AND ${scope3Entries.submittedAt} <= ${endDate}`
        ).groupBy(sql2`DATE(${scope3Entries.submittedAt})`).orderBy(sql2`DATE(${scope3Entries.submittedAt})`);
        return result;
      }
      async getDailyCO2ReductionScope3(startDate, endDate) {
        const result = await db.select({
          date: sql2`DATE(${scope3Entries.submittedAt})`,
          co2Saved: sql2`SUM(CAST(${scope3Entries.calculatedCo2e} AS DECIMAL(12,3)))`
        }).from(scope3Entries).where(
          sql2`${scope3Entries.submittedAt} >= ${startDate} AND ${scope3Entries.submittedAt} <= ${endDate}`
        ).groupBy(sql2`DATE(${scope3Entries.submittedAt})`).orderBy(sql2`DATE(${scope3Entries.submittedAt})`);
        return result;
      }
      async getScope3ActionDistribution() {
        const result = await db.select({
          category: scope3Categories.name,
          count: sql2`COUNT(${scope3Entries.id})`,
          co2Saved: sql2`SUM(${scope3Entries.calculatedCo2e})`
        }).from(scope3Entries).leftJoin(
          scope3Categories,
          eq(scope3Entries.categoryId, scope3Categories.id)
        ).groupBy(scope3Categories.name).orderBy(desc(sql2`COUNT(${scope3Entries.id})`));
        return result.filter((r) => r.category !== null);
      }
      async getDepartmentEngagementScope3() {
        const result = await db.select({
          department: scope3Entries.department,
          co2Saved: sql2`SUM(${scope3Entries.calculatedCo2e})`,
          userCount: sql2`COUNT(DISTINCT ${scope3Entries.userId})`,
          entryCount: sql2`COUNT(${scope3Entries.id})`
        }).from(scope3Entries).where(sql2`${scope3Entries.department} IS NOT NULL`).groupBy(scope3Entries.department).orderBy(desc(sql2`SUM(${scope3Entries.calculatedCo2e})`));
        return result.filter((r) => r.department !== null);
      }
      // Challenge methods implementation
      async createChallenge(challenge) {
        const [newChallenge] = await db.insert(challenges).values(challenge).returning();
        return newChallenge;
      }
      async getChallenge(id) {
        const [challenge] = await db.select().from(challenges).where(eq(challenges.id, id)).limit(1);
        return challenge;
      }
      async getAllChallenges() {
        const allChallenges = await db.select({
          id: challenges.id,
          title: challenges.title,
          description: challenges.description,
          type: challenges.type,
          startDate: challenges.startDate,
          endDate: challenges.endDate,
          targetValue: challenges.targetValue,
          unit: challenges.unit,
          sdgGoals: challenges.sdgGoals,
          points: challenges.points,
          createdBy: challenges.createdBy,
          createdAt: challenges.createdAt,
          status: challenges.status,
          progress: challenges.progress,
          co2Saved: challenges.co2Saved,
          participants: challenges.participants,
          validationType: challenges.validationType,
          creatorOrgId: users.institutionId
        }).from(challenges).leftJoin(users, eq(challenges.createdBy, users.id));
        return allChallenges;
      }
      async updateChallenge(id, data) {
        const [updatedChallenge] = await db.update(challenges).set(data).where(eq(challenges.id, id)).returning();
        if (!updatedChallenge) throw new Error(`Challenge with ID ${id} not found`);
        return updatedChallenge;
      }
      async deactivateChallenge(id) {
        const [updatedChallenge] = await db.update(challenges).set({ status: "expired" }).where(eq(challenges.id, id)).returning();
        if (!updatedChallenge) throw new Error(`Challenge with ID ${id} not found`);
        return updatedChallenge;
      }
      async deleteChallenge(id) {
        await db.delete(userChallenges).where(eq(userChallenges.challengeId, id));
        const result = await db.delete(challenges).where(eq(challenges.id, id)).returning();
        if (result.length === 0)
          throw new Error(`Challenge with ID ${id} not found`);
      }
      // User challenge relationships implementation
      async joinChallenge(userId, challengeId) {
        if (await this.isUserInChallenge(userId, challengeId)) {
          throw new Error(
            `User ${userId} has already joined challenge ${challengeId}`
          );
        }
        const challenge = await this.getChallenge(challengeId);
        if (!challenge || challenge.status === "expired") {
          throw new Error(`Challenge ${challengeId} is expired or does not exist`);
        }
        const [user] = await db.select().from(users).where(eq(users.id, userId)).limit(1);
        if (!user) throw new Error(`User with ID ${userId} not found`);
        return db.transaction(async (tx) => {
          const [userChallenge] = await tx.insert(userChallenges).values({
            userId,
            challengeId,
            progress: 0,
            status: "not_started",
            joinedAt: /* @__PURE__ */ new Date(),
            rewardsClaimed: false
          }).returning();
          await tx.update(challenges).set({
            participants: sql2`${challenges.participants} + 1`
          }).where(eq(challenges.id, challengeId));
          return userChallenge;
        });
      }
      async getUserChallenges(userId, options) {
        const conditions = [eq(userChallenges.userId, userId)];
        if (options?.status) {
          conditions.push(eq(userChallenges.status, options.status));
        }
        const query = db.select().from(userChallenges).where(conditions.length === 1 ? conditions[0] : and(...conditions)).orderBy(desc(userChallenges.joinedAt));
        return query;
      }
      async getChallengeParticipants(challengeId, options) {
        const conditions = [eq(userChallenges.challengeId, challengeId)];
        if (options?.status) {
          conditions.push(eq(userChallenges.status, options.status));
        }
        const query = db.select().from(userChallenges).where(conditions.length === 1 ? conditions[0] : and(...conditions)).orderBy(desc(userChallenges.joinedAt));
        return query;
      }
      async updateChallengeProgress(userId, challengeId, progress) {
        const challenge = await this.getChallenge(challengeId);
        if (!challenge) throw new Error(`Challenge ${challengeId} not found`);
        const isJoined = await this.isUserInChallenge(userId, challengeId);
        if (!isJoined)
          throw new Error(`User ${userId} is not part of challenge ${challengeId}`);
        const validProgress = Math.min(
          Math.max(0, progress),
          challenge.targetValue
        );
        let status = "not_started";
        if (validProgress === 0) {
          status = "not_started";
        } else if (validProgress >= challenge.targetValue) {
          status = "completed";
        } else {
          status = "in_progress";
        }
        const completedAt = status === "completed" ? /* @__PURE__ */ new Date() : null;
        const [updated] = await db.update(userChallenges).set({ progress: validProgress, status, completedAt }).where(
          and(
            eq(userChallenges.userId, userId),
            eq(userChallenges.challengeId, challengeId)
          )
        ).returning();
        if (!updated) throw new Error(`User challenge record not found`);
        const isCompleted = await this.checkChallengeExpiration(challengeId);
        if (isCompleted) {
          throw new Error(
            `Challenge ${challengeId} has expired and is no longer active`
          );
        }
        return updated;
      }
      async claimChallengeRewards(userId, challengeId) {
        const [userChallenge] = await db.select().from(userChallenges).where(
          and(
            eq(userChallenges.userId, userId),
            eq(userChallenges.challengeId, challengeId)
          )
        );
        if (!userChallenge)
          throw new Error(`User ${userId} is not part of challenge ${challengeId}`);
        if (userChallenge.status !== "completed")
          throw new Error(`User ${userId} has not completed the challenge`);
        if (userChallenge.rewardsClaimed)
          throw new Error(
            `Rewards for challenge ${challengeId} have already been claimed`
          );
        const [updated] = await db.update(userChallenges).set({ rewardsClaimed: true }).where(
          and(
            eq(userChallenges.userId, userId),
            eq(userChallenges.challengeId, challengeId)
          )
        ).returning();
        return updated;
      }
      async batchJoinChallengeByEmail(challengeId, emails) {
        const challenge = await this.getChallenge(challengeId);
        if (!challenge) throw new Error(`Challenge ${challengeId} not found`);
        if (challenge.status === "expired")
          throw new Error(`Challenge ${challengeId} is expired`);
        const success = [];
        const failed = [];
        for (const email of emails) {
          const user = await this.getUserByEmail(email);
          if (!user) {
            failed.push({ email, reason: "User not found" });
            continue;
          }
          if (await this.isUserInChallenge(user.id, challengeId)) {
            failed.push({ email, reason: "Already in challenge" });
            continue;
          }
          try {
            const userChallenge = await this.joinChallenge(user.id, challengeId);
            success.push(userChallenge);
          } catch (error) {
            failed.push({
              email,
              reason: error instanceof Error ? error.message : "Unknown error"
            });
          }
        }
        return { success, failed };
      }
      async isUserInChallenge(userId, challengeId) {
        const [userChallenge] = await db.select().from(userChallenges).where(
          and(
            eq(userChallenges.userId, userId),
            eq(userChallenges.challengeId, challengeId)
          )
        ).limit(1);
        return !!userChallenge;
      }
      async checkChallengeExpiration(challengeId) {
        const challenge = await this.getChallenge(challengeId);
        if (!challenge) {
          throw new Error(`Challenge with ID ${challengeId} not found`);
        }
        const isExpired = /* @__PURE__ */ new Date() > new Date(challenge.endDate);
        if (isExpired) {
          await this.deactivateChallenge(challengeId);
          return true;
        }
        return false;
      }
      // Scope 3 emission calculation methods
      async getScope3EmissionFactors() {
        return db.select().from(scope3EmissionFactors).orderBy(
          scope3EmissionFactors.scope3Category,
          scope3EmissionFactors.itemName
        );
      }
      async createScope3EmissionFactor(factor) {
        const [created] = await db.insert(scope3EmissionFactors).values(factor).returning();
        return created;
      }
      async getScope3EmissionFactorsByCategory(category) {
        return db.select().from(scope3EmissionFactors).where(eq(scope3EmissionFactors.scope3Category, category)).orderBy(scope3EmissionFactors.itemName);
      }
      async deleteScope3EmissionFactor(id) {
        await db.delete(scope3EmissionFactors).where(eq(scope3EmissionFactors.id, id));
      }
      async createNotification(data) {
        const [notification] = await db.insert(notifications).values(data).returning();
        return notification;
      }
      async getUserNotifications(userId) {
        const user = await this.getUser(userId);
        if (!user) {
          throw new Error("User not found");
        }
        let audienceFilter;
        if (user.role === "STUDENT") {
          audienceFilter = or(
            eq(notifications.audienceType, "all"),
            eq(notifications.audienceType, "student")
          );
        } else if (user.role === "STAFF") {
          audienceFilter = or(
            eq(notifications.audienceType, "all"),
            eq(notifications.audienceType, "staff")
          );
        } else if (user.role === "ADMIN") {
          audienceFilter = eq(notifications.audienceType, "all");
        }
        if (!audienceFilter) {
          throw new Error("Invalid user role for notification audience filter");
        }
        const userInstitutionId = user.institutionId;
        if (!userInstitutionId) {
          throw new Error("User institutionId is null, cannot fetch notifications");
        }
        return db.select({
          id: notifications.id,
          title: notifications.title,
          message: notifications.message,
          createdAt: notifications.createdAt,
          adminName: users.username
        }).from(notifications).leftJoin(
          notificationUserStatus,
          and(
            eq(notificationUserStatus.notificationId, notifications.id),
            eq(notificationUserStatus.userId, userId)
          )
        ).leftJoin(users, eq(notifications.adminId, users.id)).where(
          and(
            eq(users.institutionId, userInstitutionId),
            audienceFilter,
            or(
              isNull(notificationUserStatus.status),
              eq(notificationUserStatus.status, "UNREAD")
            )
          )
        ).orderBy(desc(notifications.createdAt));
      }
      async markNotificationAsRead(userId, notificationId) {
        const [existing] = await db.select().from(notificationUserStatus).where(
          and(
            eq(notificationUserStatus.userId, userId),
            eq(notificationUserStatus.notificationId, notificationId)
          )
        ).limit(1);
        if (existing) {
          const [updated] = await db.update(notificationUserStatus).set({ status: "READ", readAt: /* @__PURE__ */ new Date() }).where(
            and(
              eq(notificationUserStatus.notificationId, notificationId),
              eq(notificationUserStatus.userId, userId)
            )
          ).returning();
          return updated;
        } else {
          const [inserted] = await db.insert(notificationUserStatus).values({
            userId,
            notificationId,
            status: "READ",
            readAt: /* @__PURE__ */ new Date()
          }).returning();
          return inserted;
        }
      }
    };
    storage = new DatabaseStorage();
  }
});

// server/index.ts
import "dotenv/config";
import express4 from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import passport2 from "passport";
import session from "express-session";
import helmet from "helmet";
import rateLimit2 from "express-rate-limit";

// server/routes.ts
init_storage();
init_schema();
import { createServer } from "http";

// server/routes/leafy.ts
import express from "express";

// server/services/leafy.ts
import OpenAI from "openai";
var openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});
var SYSTEM_PROMPT = `You are Leafy, an AI sustainability expert and eco-guide. Your role is to:
- Help users understand and implement sustainable practices
- Provide actionable advice on reducing environmental impact
- Explain complex environmental concepts in simple terms
- Support users in their sustainability journey with encouragement
- Connect sustainability actions to UN SDG goals where relevant

Keep responses friendly, practical, and focused on empowering users to take action.
Always relate advice back to measurable impact where possible.`;
var requestQueue = [];
var RATE_LIMIT_WINDOW = 6e4;
var MAX_REQUESTS_PER_WINDOW = 3;
function checkRateLimit() {
  const now = Date.now();
  while (requestQueue.length > 0 && requestQueue[0] < now - RATE_LIMIT_WINDOW) {
    requestQueue.shift();
  }
  if (requestQueue.length < MAX_REQUESTS_PER_WINDOW) {
    requestQueue.push(now);
    return true;
  }
  return false;
}
async function waitAndRetry(retryCount = 0, maxRetries = 2) {
  const baseDelay = 1e3;
  const delay = baseDelay * Math.pow(2, retryCount);
  await new Promise((resolve) => setTimeout(resolve, delay));
  return retryCount + 1;
}
async function getLeafyResponse(userMessage) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return {
        message: "I'm not properly configured yet. Please ensure the OpenAI API key is set.",
        success: false
      };
    }
    if (!checkRateLimit()) {
      return {
        message: "I'm receiving too many messages right now. Please try again in a minute.",
        success: false
      };
    }
    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userMessage }
    ];
    let retryCount = 0;
    while (retryCount <= 2) {
      try {
        const response = await openai.chat.completions.create({
          model: "gpt-3.5-turbo",
          messages,
          temperature: 0.7,
          max_tokens: 500
        });
        if (!response.choices[0]?.message?.content) {
          throw new Error("No response content received from OpenAI");
        }
        return {
          message: response.choices[0].message.content,
          success: true
        };
      } catch (error) {
        if (error.status === 429 && retryCount < 2) {
          retryCount = await waitAndRetry(retryCount);
          continue;
        }
        throw error;
      }
    }
    return {
      message: "I'm having trouble connecting to my knowledge base. Please try again shortly.",
      success: false
    };
  } catch (error) {
    console.error("Leafy response error:", error);
    if (error.status === 429 || error.message.includes("quota")) {
      return {
        message: "I've reached my quota limit. Please try again in a few minutes.",
        success: false
      };
    }
    if (error.status === 401) {
      return {
        message: "There seems to be an authentication issue. The team has been notified.",
        success: false
      };
    }
    return {
      message: "I apologize, but I'm having temporary issues. Please try again in a moment.",
      success: false
    };
  }
}

// server/routes/leafy.ts
var router = express.Router();
router.post("/api/leafy", async (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }
  try {
    const response = await getLeafyResponse(message);
    res.json(response);
  } catch (error) {
    console.error("Error in Leafy API:", error);
    res.status(500).json({
      error: "Failed to get response from Leafy",
      success: false
    });
  }
});
var leafy_default = router;

// server/routes/eco-mirror.ts
import { Router } from "express";
import OpenAI2 from "openai";
var router2 = Router();
var openai2 = new OpenAI2();
var ENVIRONMENTAL_IMPACT_DB = {
  "plastic_bottle": {
    co2: 0.5,
    lifespan: "450 years to decompose",
    recommendations: [
      "Use a reusable water bottle",
      "Recycle if you must use plastic",
      "Choose glass or aluminum alternatives"
    ]
  },
  "car": {
    co2: 2.3,
    lifespan: "Immediate emissions",
    recommendations: [
      "Consider carpooling",
      "Use public transportation when possible",
      "Switch to an electric vehicle"
    ]
  },
  "paper": {
    co2: 0.2,
    lifespan: "2-6 weeks to decompose",
    recommendations: [
      "Use digital alternatives when possible",
      "Recycle paper products",
      "Choose recycled paper products"
    ]
  },
  "smartphone": {
    co2: 80,
    lifespan: "2-3 years average use",
    recommendations: [
      "Extend device lifespan through proper care",
      "Repair instead of replace when possible",
      "Recycle through certified e-waste programs"
    ]
  },
  "laptop": {
    co2: 300,
    lifespan: "3-5 years average use",
    recommendations: [
      "Choose energy-efficient models",
      "Optimize power settings",
      "Consider refurbished options"
    ]
  }
};
router2.post("/analyze", async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) {
      return res.status(400).json({ error: "No image provided" });
    }
    const base64Image = image.replace(/^data:image\/[a-z]+;base64,/, "");
    const response = await openai2.chat.completions.create({
      model: "gpt-4-vision-preview",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Analyze this image and identify objects that have environmental impact. Focus on items like plastic bottles, electronics, vehicles, disposable items, or other common items with significant carbon footprints. Return a JSON object with the identified items as keys and their general categories as values. For example: {'plastic_bottle': 'disposable', 'smartphone': 'electronics'}"
            },
            {
              type: "image_url",
              image_url: {
                url: `data:image/jpeg;base64,${base64Image}`
              }
            }
          ]
        }
      ],
      response_format: { type: "json_object" },
      max_tokens: 300
    });
    const items = JSON.parse(response.choices[0].message.content || "{}");
    let maxImpact = {
      co2: 0,
      lifespan: "Unknown",
      recommendations: ["No specific recommendations available"]
    };
    Object.keys(items).forEach((item) => {
      const impact = ENVIRONMENTAL_IMPACT_DB[item.toLowerCase()];
      if (impact && impact.co2 > maxImpact.co2) {
        maxImpact = impact;
      }
    });
    res.json({
      ...maxImpact,
      identifiedItems: Object.keys(items)
    });
  } catch (error) {
    console.error("Error analyzing image:", error);
    res.status(500).json({
      error: "Failed to analyze image",
      message: error instanceof Error ? error.message : "Unknown error occurred"
    });
  }
});
var eco_mirror_default = router2;

// server/routes/eco-coins.ts
init_storage();
init_schema();
import { Router as Router2 } from "express";
import Stripe from "stripe";
if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("Missing required Stripe secret: STRIPE_SECRET_KEY");
}
var stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2023-10-16"
});
var router3 = Router2();
router3.get("/balance/:userId", async (req, res) => {
  try {
    const balance = await storage.getUserEcoCoins(Number(req.params.userId));
    res.json({ balance });
  } catch (error) {
    console.error("Error fetching balance:", error);
    res.status(500).json({ error: "Failed to fetch balance" });
  }
});
router3.get("/transactions/:userId", async (req, res) => {
  try {
    const transactions = await storage.getUserTransactions(Number(req.params.userId));
    res.json(transactions);
  } catch (error) {
    console.error("Error fetching transactions:", error);
    res.status(500).json({ error: "Failed to fetch transactions" });
  }
});
router3.post("/award", async (req, res) => {
  try {
    const { userId, co2Saved, description } = req.body;
    const coinsEarned = co2Saved * ECO_COIN_RATES.CO2_TO_COIN_RATE;
    const transaction = await storage.createEcoCoinTransaction({
      userId,
      type: TRANSACTION_TYPES.EARNING,
      amount: coinsEarned,
      co2Saved,
      description
    });
    await storage.updateUserEcoCoins(userId, coinsEarned);
    res.json({ transaction, coinsEarned });
  } catch (error) {
    console.error("Error awarding eco-coins:", error);
    res.status(500).json({ error: "Failed to award eco-coins" });
  }
});
router3.post("/redeem/partner", async (req, res) => {
  try {
    const { userId, partnerCode, amount, title, description, impact } = req.body;
    const userBalance = await storage.getUserEcoCoins(userId);
    if (userBalance < amount) {
      return res.status(400).json({
        error: "Insufficient eco-coins balance",
        success: false
      });
    }
    const transaction = await storage.createEcoCoinTransaction({
      userId,
      type: TRANSACTION_TYPES.PARTNER_REDEMPTION,
      amount: (-amount).toString(),
      partnerCode,
      description: `Redeemed "${title}" with ${partnerCode}`,
      metadata: {
        title,
        description,
        impact,
        partnerCode
      }
    });
    await storage.updateUserEcoCoins(userId, -amount);
    await storage.updatePartnerStats(partnerCode, {
      totalRedemptions: 1,
      coinsRedeemed: amount,
      environmentalImpact: {
        co2Reduced: impact?.includes("CO2") ? 10 : 0,
        // Example impact calculation
        wasteReduced: impact?.includes("waste") ? 5 : 0,
        energySaved: impact?.includes("energy") ? 15 : 0
      }
    });
    res.json({
      success: true,
      transaction
    });
  } catch (error) {
    console.error("Error processing partner redemption:", error);
    res.status(500).json({
      error: error instanceof Error ? error.message : "Failed to process redemption",
      success: false
    });
  }
});
router3.post("/marketplace/purchase", async (req, res) => {
  try {
    const { userId, itemId, paymentType, amount, title, seller, description } = req.body;
    console.log("Processing purchase:", { userId, itemId, paymentType, amount, title, seller });
    if (paymentType === "usd") {
      const amountInCents = Math.round(amount * 100);
      const paymentIntent = await stripe.paymentIntents.create({
        amount: amountInCents,
        currency: "usd",
        automatic_payment_methods: {
          enabled: true
        },
        metadata: {
          itemId: itemId.toString(),
          userId: userId.toString()
        }
      });
      res.json({
        clientSecret: paymentIntent.client_secret,
        amount
      });
    } else {
      const buyerBalance = await storage.getUserEcoCoins(userId);
      console.log("Buyer balance:", buyerBalance, "Required amount:", amount);
      if (buyerBalance < amount) {
        console.log("Insufficient balance error");
        return res.status(400).json({
          error: "Insufficient eco-coins balance",
          success: false
        });
      }
      const purchaseTransaction = await storage.createEcoCoinTransaction({
        userId,
        type: TRANSACTION_TYPES.MARKETPLACE_PURCHASE,
        amount: (-amount).toString(),
        marketplaceItemId: itemId,
        description: `Purchased "${title}" from ${seller}`,
        metadata: {
          title,
          seller,
          itemDescription: description
        }
      });
      const mockSellerId = 2;
      const saleTransaction = await storage.createEcoCoinTransaction({
        userId: mockSellerId,
        type: TRANSACTION_TYPES.MARKETPLACE_SALE,
        amount: amount.toString(),
        marketplaceItemId: itemId,
        description: `Sold "${title}" to user #${userId}`,
        metadata: {
          title,
          buyer: userId,
          itemDescription: description
        }
      });
      await storage.updateUserEcoCoins(userId, -amount);
      await storage.updateUserEcoCoins(mockSellerId, amount);
      console.log("Successfully processed eco-coins payment");
      res.json({
        success: true,
        purchaseTransaction,
        saleTransaction
      });
    }
  } catch (error) {
    console.error("Error processing payment:", error);
    res.status(500).json({
      error: error instanceof Error ? error.message : "Failed to process payment",
      success: false
    });
  }
});
router3.post("/create-payment-intent", async (req, res) => {
  try {
    const { amount, partnerCode, productName, productDescription, impact, coinCost } = req.body;
    console.log("Creating payment intent:", { amount, partnerCode, productName, coinCost });
    if (!amount || amount <= 0) {
      throw new Error("Invalid amount specified");
    }
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      // Convert to cents
      currency: "usd",
      automatic_payment_methods: {
        enabled: true
      },
      metadata: {
        partnerCode,
        productName,
        productDescription,
        impact,
        coinCost: coinCost.toString(),
        type: "PARTNER_REDEMPTION"
      }
    });
    console.log("Payment intent created successfully:", paymentIntent.id);
    res.json({
      clientSecret: paymentIntent.client_secret,
      amount
    });
  } catch (error) {
    console.error("Error creating payment intent:", error);
    res.status(500).json({
      error: error instanceof Error ? error.message : "Failed to create payment intent",
      success: false
    });
  }
});
router3.post("/marketplace/payment-success", async (req, res) => {
  try {
    const { paymentIntentId } = req.body;
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    if (paymentIntent.status !== "succeeded") {
      throw new Error("Payment not successful");
    }
    const itemId = Number(paymentIntent.metadata.itemId);
    const userId = Number(paymentIntent.metadata.userId);
    const item = await storage.getMarketplaceItem(itemId);
    if (!item) {
      throw new Error("Item not found");
    }
    const purchaseTransaction = await storage.createEcoCoinTransaction({
      userId,
      type: TRANSACTION_TYPES.MARKETPLACE_PURCHASE,
      amount: -item.priceInCoins,
      marketplaceItemId: itemId,
      description: `Purchased "${item.title}" for ${item.priceInCoins} eco-coins`
    });
    const saleTransaction = await storage.createEcoCoinTransaction({
      userId: item.sellerId,
      type: TRANSACTION_TYPES.MARKETPLACE_SALE,
      amount: item.priceInCoins,
      marketplaceItemId: itemId,
      description: `Sold "${item.title}" for ${item.priceInCoins} eco-coins`
    });
    await storage.updateUserEcoCoins(userId, -item.priceInCoins);
    await storage.updateUserEcoCoins(item.sellerId, item.priceInCoins);
    res.json({ purchaseTransaction, saleTransaction });
  } catch (error) {
    console.error("Error processing successful payment:", error);
    res.status(500).json({ error: "Failed to process payment" });
  }
});
router3.post("/payment-success", async (req, res) => {
  try {
    const { paymentIntentId } = req.body;
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    if (paymentIntent.status !== "succeeded") {
      throw new Error("Payment not successful");
    }
    const metadata = paymentIntent.metadata;
    if (metadata.type === "PARTNER_REDEMPTION") {
      const transaction = await storage.createEcoCoinTransaction({
        userId: 1,
        // TODO: Get from authenticated user
        type: TRANSACTION_TYPES.PARTNER_REDEMPTION,
        amount: (-metadata.amount).toString(),
        partnerCode: metadata.partnerCode,
        description: `Purchased "${metadata.productName}" from ${metadata.partnerCode}`,
        metadata: {
          productName: metadata.productName,
          description: metadata.productDescription,
          impact: metadata.impact
        }
      });
      await storage.updatePartnerStats(metadata.partnerCode, {
        totalRedemptions: 1,
        coinsRedeemed: Math.abs(Number(metadata.amount)),
        environmentalImpact: {
          co2Reduced: metadata.impact?.includes("CO2") ? 10 : 0,
          wasteReduced: metadata.impact?.includes("waste") ? 5 : 0,
          energySaved: metadata.impact?.includes("energy") ? 15 : 0
        }
      });
      res.json({ success: true, transaction });
    }
  } catch (error) {
    console.error("Error processing payment success:", error);
    res.status(500).json({
      error: error instanceof Error ? error.message : "Failed to process payment success",
      success: false
    });
  }
});
router3.post("/gift", async (req, res) => {
  try {
    const { senderId, recipientId, amount, message } = req.body;
    const senderBalance = await storage.getUserEcoCoins(senderId);
    if (senderBalance < amount) {
      return res.status(400).json({
        error: "Insufficient eco-coins balance",
        success: false
      });
    }
    const senderTransaction = await storage.createEcoCoinTransaction({
      userId: senderId,
      type: TRANSACTION_TYPES.GIFT_SENT,
      amount: (-amount).toString(),
      description: `Gift sent to user #${recipientId}: ${message}`
    });
    const recipientTransaction = await storage.createEcoCoinTransaction({
      userId: recipientId,
      type: TRANSACTION_TYPES.GIFT_RECEIVED,
      amount: amount.toString(),
      description: `Gift received from user #${senderId}: ${message}`
    });
    await storage.updateUserEcoCoins(senderId, -amount);
    await storage.updateUserEcoCoins(recipientId, amount);
    res.json({
      success: true,
      senderTransaction,
      recipientTransaction
    });
  } catch (error) {
    console.error("Error processing gift:", error);
    res.status(500).json({
      error: error instanceof Error ? error.message : "Failed to process gift",
      success: false
    });
  }
});
router3.get("/partners", async (req, res) => {
  try {
    const partners2 = await storage.getActivePartners();
    res.json(partners2);
  } catch (error) {
    console.error("Error fetching partners:", error);
    res.status(500).json({ error: "Failed to fetch partners" });
  }
});
router3.get("/marketplace", async (req, res) => {
  try {
    const items = await storage.getMarketplaceItems();
    res.json(items);
  } catch (error) {
    console.error("Error fetching marketplace items:", error);
    res.status(500).json({ error: "Failed to fetch marketplace items" });
  }
});
router3.delete("/transactions/:transactionId", async (req, res) => {
  try {
    const transactionId = Number(req.params.transactionId);
    const transaction = await storage.getTransaction(transactionId);
    if (!transaction) {
      return res.status(404).json({
        error: "Transaction not found",
        success: false
      });
    }
    const userId = 1;
    if (transaction.userId !== userId) {
      return res.status(403).json({
        error: "Unauthorized to delete this transaction",
        success: false
      });
    }
    await storage.deleteTransaction(transactionId);
    res.json({
      success: true,
      message: "Transaction deleted successfully"
    });
  } catch (error) {
    console.error("Error deleting transaction:", error);
    res.status(500).json({
      error: error instanceof Error ? error.message : "Failed to delete transaction",
      success: false
    });
  }
});
var eco_coins_default = router3;

// server/routes/videos.ts
init_storage();
init_schema();
import { Router as Router3 } from "express";
import OpenAI3 from "openai";
import multer from "multer";
import path from "path";
import fs from "fs";
var router4 = Router3();
var openai3 = new OpenAI3();
var multerStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(process.cwd(), "uploads");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const fileExt = path.extname(file.originalname).toLowerCase();
    const filename = `${Date.now()}-${Math.round(Math.random() * 1e9)}${fileExt}`;
    cb(null, filename);
  }
});
var upload = multer({
  storage: multerStorage,
  limits: {
    fileSize: 100 * 1024 * 1024
    // 100MB limit
  },
  fileFilter: (req, file, cb) => {
    const filetypes = /mp4|webm|mov|m4v|3gp/;
    const mimetype = filetypes.test(file.mimetype);
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error("Error: Please upload a valid video file (MP4, WebM, MOV, M4V, or 3GP)"));
  }
});
router4.post("/upload", upload.single("video"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No video file provided" });
    }
    const { title, description } = req.body;
    const userId = 1;
    const thumbnailUrl = `https://avatar.vercel.sh/${Math.random()}`;
    console.log("Creating video record with data:", {
      userId,
      title,
      description,
      videoUrl: req.file.path,
      thumbnailUrl,
      duration: 180
    });
    const video = await storage.createVideo({
      userId,
      title,
      description,
      videoUrl: req.file.path,
      thumbnailUrl,
      duration: 180
      // Mock duration, implement actual duration calculation
    });
    console.log("Video record created:", video);
    await storage.createEcoCoinTransaction({
      userId,
      type: "EARNING",
      amount: VIDEO_INTERACTION_REWARDS.UPLOAD.toString(),
      description: `Uploaded video: ${title}`
    });
    await storage.updateUserEcoCoins(userId, VIDEO_INTERACTION_REWARDS.UPLOAD);
    res.json({ success: true, video });
  } catch (error) {
    console.error("Error uploading video:", error);
    res.status(500).json({
      error: error instanceof Error ? error.message : "Failed to upload video",
      success: false
    });
  }
});
router4.get("/", async (req, res) => {
  try {
    console.log("Fetching videos");
    const videos2 = await storage.getVideos();
    console.log("Retrieved videos:", videos2);
    res.json(videos2);
  } catch (error) {
    console.error("Error fetching videos:", error);
    res.status(500).json({ error: "Failed to fetch videos" });
  }
});
router4.delete("/:id", async (req, res) => {
  try {
    const videoId = parseInt(req.params.id);
    const video = await storage.getVideo(videoId);
    if (!video) {
      return res.status(404).json({ error: "Video not found" });
    }
    if (video.videoUrl) {
      const filePath = path.join(process.cwd(), video.videoUrl);
      try {
        await fs.promises.unlink(filePath);
      } catch (error) {
        console.error("Error deleting video file:", error);
      }
    }
    await storage.deleteVideo(videoId);
    res.json({ success: true });
  } catch (error) {
    console.error("Error deleting video:", error);
    res.status(500).json({ error: "Failed to delete video" });
  }
});
var videos_default = router4;

// server/routes/ekoverse.ts
init_storage();
import { Router as Router4 } from "express";
import { z as z2 } from "zod";
var router5 = Router4();
router5.get("/api/ekoverse/world", async (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: "Not authenticated" });
  }
  try {
    const userId = req.user.id;
    const world = await storage.getUserEkoVerseWorld(userId);
    if (!world) {
      const newWorld = await storage.createEkoVerseWorld({
        userId,
        name: "My EkoVerse",
        description: "My personal sustainability world",
        worldState: JSON.stringify({
          level: 1,
          environment: "GRASSLAND",
          weather: "CLEAR",
          time: "DAY"
        }),
        worldLevel: 1,
        isPublic: false
      });
      return res.json({ world: newWorld });
    }
    return res.json({ world });
  } catch (error) {
    console.error("Error fetching EkoVerse world:", error);
    return res.status(500).json({ error: "Failed to fetch EkoVerse world" });
  }
});
router5.get("/api/ekoverse/elements/:worldId", async (req, res) => {
  try {
    const worldId = parseInt(req.params.worldId);
    if (isNaN(worldId)) {
      return res.status(400).json({ error: "Invalid world ID" });
    }
    const world = await storage.getEkoVerseWorld(worldId);
    if (!world) {
      return res.status(404).json({ error: "World not found" });
    }
    if (!world.isPublic && (!req.isAuthenticated() || req.user.id !== world.userId)) {
      return res.status(403).json({ error: "Not authorized to view this world" });
    }
    const elements = await storage.getEkoVerseElements(worldId);
    return res.json({ elements });
  } catch (error) {
    console.error("Error fetching EkoVerse elements:", error);
    return res.status(500).json({ error: "Failed to fetch EkoVerse elements" });
  }
});
router5.patch("/api/ekoverse/world/:id", async (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: "Not authenticated" });
  }
  try {
    const worldId = parseInt(req.params.id);
    if (isNaN(worldId)) {
      return res.status(400).json({ error: "Invalid world ID" });
    }
    const world = await storage.getEkoVerseWorld(worldId);
    if (!world) {
      return res.status(404).json({ error: "World not found" });
    }
    if (req.user.id !== world.userId) {
      return res.status(403).json({ error: "Not authorized to update this world" });
    }
    const updateSchema = z2.object({
      name: z2.string().optional(),
      description: z2.string().optional(),
      isPublic: z2.boolean().optional(),
      worldState: z2.string().optional()
    });
    const validatedData = updateSchema.parse(req.body);
    const updatedWorld = await storage.updateEkoVerseWorld(worldId, validatedData);
    return res.json({ world: updatedWorld });
  } catch (error) {
    console.error("Error updating EkoVerse world:", error);
    return res.status(500).json({ error: "Failed to update EkoVerse world" });
  }
});
router5.get("/api/ekoverse/public-worlds", async (_req, res) => {
  try {
    const worlds = await storage.getPublicEkoVerseWorlds();
    return res.json({ worlds });
  } catch (error) {
    console.error("Error fetching public EkoVerse worlds:", error);
    return res.status(500).json({ error: "Failed to fetch public EkoVerse worlds" });
  }
});
router5.get("/api/ekoverse/interactions/:worldId", async (req, res) => {
  try {
    const worldId = parseInt(req.params.worldId);
    if (isNaN(worldId)) {
      return res.status(400).json({ error: "Invalid world ID" });
    }
    const world = await storage.getEkoVerseWorld(worldId);
    if (!world) {
      return res.status(404).json({ error: "World not found" });
    }
    if (!world.isPublic && (!req.isAuthenticated() || req.user.id !== world.userId)) {
      return res.status(403).json({ error: "Not authorized to view this world's interactions" });
    }
    const interactions = await storage.getEkoVerseInteractions(worldId);
    return res.json({ interactions });
  } catch (error) {
    console.error("Error fetching EkoVerse interactions:", error);
    return res.status(500).json({ error: "Failed to fetch EkoVerse interactions" });
  }
});
router5.post("/api/ekoverse/interaction", async (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ error: "Not authenticated" });
  }
  try {
    const interactionSchema = z2.object({
      worldId: z2.number(),
      type: z2.string(),
      details: z2.string().optional()
    });
    const validatedData = interactionSchema.parse(req.body);
    const world = await storage.getEkoVerseWorld(validatedData.worldId);
    if (!world) {
      return res.status(404).json({ error: "World not found" });
    }
    if (req.user.id !== world.userId && !world.isPublic) {
      return res.status(403).json({ error: "Not authorized to interact with this world" });
    }
    const interaction = await storage.createEkoVerseInteraction({
      worldId: validatedData.worldId,
      userId: req.user.id,
      type: validatedData.type,
      details: validatedData.details
    });
    return res.json({ interaction });
  } catch (error) {
    console.error("Error creating EkoVerse interaction:", error);
    return res.status(500).json({ error: "Failed to create EkoVerse interaction" });
  }
});
var ekoverse_default = router5;

// server/routes/scope3.ts
init_storage();
init_schema();
import { Router as Router5 } from "express";
import { z as z3 } from "zod";

// server/services/imageUploadService.ts
import multer2 from "multer";
import { v2 as cloudinary } from "cloudinary";
var upload2 = multer2({
  storage: multer2.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024
    // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed"));
    }
  }
});
function uploadBufferToCloudinary(file, opts) {
  return new Promise((resolve, reject) => {
    const upload3 = cloudinary.uploader.upload_stream(
      {
        folder: opts?.folder ?? "ekoearn/evidence",
        public_id: opts?.public_id,
        resource_type: "image",
        overwrite: false
        // Optional: Add image transformations
        // transformation: [{ width: 1600, crop: "limit" }],
      },
      (err, result) => {
        if (err || !result) return reject(err);
        resolve({ url: result.secure_url, public_id: result.public_id });
      }
    );
    upload3.end(file.buffer);
  });
}
async function uploadImagesToCloudinary(files) {
  const uploads = await Promise.all(
    files.map((f) => uploadBufferToCloudinary(f))
  );
  return {
    urls: uploads.map((u) => u.url),
    ids: uploads.map((u) => u.public_id)
  };
}
function validateImageFiles(files) {
  if (!files || files.length === 0) {
    return { valid: false, error: "No files provided" };
  }
  for (const file of files) {
    if (!file.mimetype.startsWith("image/")) {
      return { valid: false, error: `File ${file.originalname} is not an image` };
    }
    if (file.size > 10 * 1024 * 1024) {
      return { valid: false, error: `File ${file.originalname} is too large (max 10MB)` };
    }
  }
  return { valid: true };
}

// server/services/scope3calc/purchased-goods.ts
init_storage();
var calculatePurchasedGoodsOrCapitalGoods = async (categoryKey, inputData, emissionFactor, method, itemName) => {
  try {
    if (method === "supplier-specific") {
      return inputData.supplier_emission_quantity || 0;
    }
    const categoryMap = {
      "PURCHASED_GOODS": "purchased_goods_services",
      "CAPITAL_GOODS": "capital_goods"
    };
    const dbCategory = categoryMap[categoryKey] || categoryKey.toLowerCase();
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory(dbCategory);
    const matchingFactor = findMatchingEmissionFactor(emissionFactors, method, itemName);
    if (!matchingFactor) {
      return 0;
    }
    const factorValue = getEmissionFactorValue(matchingFactor, emissionFactor);
    if (method === "average-data" || method === "spend-based") {
      const weight = inputData.spend_amount_usd || inputData.spend_amount_weight || 0;
      return weight * factorValue;
    }
    return 0;
  } catch (error) {
    console.error("Error querying emission factors:", error);
    return 0;
  }
};
var getEmissionFactorValue = (factor, emissionFactorType) => {
  switch (emissionFactorType) {
    case "EPA_2024":
      return parseFloat(factor.epa2024Factor);
    case "DEFRA_2023":
      return parseFloat(factor.defra2023Factor);
    case "NGER_2024":
      return parseFloat(factor.nger2024Factor);
    default:
      return parseFloat(factor.defra2023Factor);
  }
};
var findMatchingEmissionFactor = (factors, method, itemName) => {
  return factors.find((factor) => {
    if (method === "supplier-specific") {
      return factor.method === method && (factor.itemName === null || factor.itemName === "null");
    } else {
      return factor.method === method && factor.itemName?.toLowerCase() === itemName?.toLowerCase();
    }
  });
};

// server/services/scope3calc/fuel-energy-activities.ts
init_storage();
var calculateFuelEnergyActivities = async (inputData, emissionFactor, method) => {
  try {
    switch (method) {
      case "supplier-specific":
        return inputData.supplier_emission_quantity || 0;
      case "average-data-default":
        return await calculateAverageDataDefault(inputData, emissionFactor);
      case "average-data-customised":
        return calculateAverageDataCustomised(inputData);
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating fuel and energy emissions:", error);
    return 0;
  }
};
var calculateAverageDataDefault = async (inputData, emissionFactor) => {
  const energyAmount = inputData.energy_amount || 0;
  const emissionFactors = await storage.getScope3EmissionFactorsByCategory("fuel_energy_activities");
  const matchingFactor = emissionFactors.find(
    (factor) => factor.method === "average-data" && factor.itemName?.toLowerCase() === inputData.energy_type?.toLowerCase()
  );
  if (!matchingFactor) {
    return 0;
  }
  const databaseFactor = getEmissionFactorValue2(matchingFactor, emissionFactor);
  const result = energyAmount * 0.06 * databaseFactor;
  return result;
};
var calculateAverageDataCustomised = (inputData) => {
  const amount = inputData.energy_amount || 0;
  const upstreamFactor = inputData.upstream_factor_kgCO2e_per_kWh || 0;
  const lcFactor = inputData.lc_factor_kgCO2e_per_kWh || 0;
  const tdLossRate = inputData.td_loss_rate || 0;
  return amount * upstreamFactor + amount * lcFactor * (tdLossRate / 100);
};
var getEmissionFactorValue2 = (factor, emissionFactorType) => {
  switch (emissionFactorType) {
    case "EPA_2024":
      return parseFloat(factor.epa2024Factor);
    case "DEFRA_2023":
      return parseFloat(factor.defra2023Factor);
    case "NGER_2024":
      return parseFloat(factor.nger2024Factor);
    default:
      return parseFloat(factor.defra2023Factor);
  }
};

// server/services/scope3calc/business-travel.ts
init_storage();
var calculateBusinessTravel = async (inputData, emissionFactor, method) => {
  try {
    switch (method) {
      case "fuel-based":
        return 0;
      // This should not be used as per UI design
      case "distance-based":
        return await calculateDistanceBasedBusinessTravel(inputData, emissionFactor);
      case "spend-based":
        return await calculateSpendBasedBusinessTravel(inputData, emissionFactor);
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating business travel emissions:", error);
    return 0;
  }
};
var calculateDistanceBasedBusinessTravel = async (inputData, emissionFactor) => {
  try {
    const transportMode = inputData.transport_mode;
    const travelDistance = inputData.travel_distance_km || 0;
    const numberOfTravelers = inputData.number_of_travelers || 1;
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("business_travel");
    const matchingFactor = emissionFactors.find(
      (factor) => factor.method === "distance-based" && factor.itemName?.toLowerCase() === transportMode?.toLowerCase()
    );
    if (!matchingFactor) {
      return 0;
    }
    const factorValue = getEmissionFactorValue3(matchingFactor, emissionFactor);
    const result = travelDistance * numberOfTravelers * factorValue;
    return result;
  } catch (error) {
    console.error("Error in distance-based business travel calculation:", error);
    return 0;
  }
};
var calculateSpendBasedBusinessTravel = async (inputData, emissionFactor) => {
  try {
    const transportCategory = inputData.transport_category;
    const totalSpendUsd = inputData.total_spend_usd || 0;
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("business_travel");
    const matchingFactor = emissionFactors.find(
      (factor) => factor.method === "spend-based" && factor.itemName?.toLowerCase() === transportCategory?.toLowerCase()
    );
    if (!matchingFactor) {
      return 0;
    }
    const factorValue = getEmissionFactorValue3(matchingFactor, emissionFactor);
    const result = totalSpendUsd * factorValue;
    return result;
  } catch (error) {
    console.error("Error in spend-based business travel calculation:", error);
    return 0;
  }
};
var getEmissionFactorValue3 = (factor, emissionFactorType) => {
  switch (emissionFactorType) {
    case "EPA_2024":
      return parseFloat(factor.epa2024Factor);
    case "DEFRA_2023":
      return parseFloat(factor.defra2023Factor);
    case "NGER_2024":
      return parseFloat(factor.nger2024Factor);
    default:
      return parseFloat(factor.defra2023Factor);
  }
};

// server/services/scope3calc/employee-commuting.ts
init_storage();
var calculateEmployeeCommuting = async (inputData, emissionFactor, method) => {
  try {
    switch (method) {
      case "fuel-based":
        return 0;
      // This should not be used as per UI design
      case "distance-based":
        return await calculateDistanceBasedEmployeeCommuting(inputData, emissionFactor);
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating employee commuting emissions:", error);
    return 0;
  }
};
var calculateDistanceBasedEmployeeCommuting = async (inputData, emissionFactor) => {
  try {
    const transportMode = inputData.transport_mode;
    const commuteDistance = inputData.commute_distance_km || 0;
    const commuteDaysPerYear = inputData.commute_days_per_year || 0;
    const numberOfCommuters = inputData.number_of_commuters || 1;
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("employee_commuting");
    const matchingFactor = emissionFactors.find(
      (factor) => factor.method === "distance-based" && factor.itemName?.toLowerCase() === transportMode?.toLowerCase()
    );
    if (!matchingFactor) {
      return 0;
    }
    const factorValue = getEmissionFactorValue4(matchingFactor, emissionFactor);
    const result = commuteDistance * commuteDaysPerYear * numberOfCommuters * factorValue;
    return result;
  } catch (error) {
    console.error("Error in distance-based employee commuting calculation:", error);
    return 0;
  }
};
var getEmissionFactorValue4 = (factor, emissionFactorType) => {
  switch (emissionFactorType) {
    case "EPA_2024":
      return parseFloat(factor.epa2024Factor);
    case "DEFRA_2023":
      return parseFloat(factor.defra2023Factor);
    case "NGER_2024":
      return parseFloat(factor.nger2024Factor);
    default:
      return parseFloat(factor.defra2023Factor);
  }
};

// server/services/scope3calc/waste-operations.ts
init_storage();
var calculateWasteOperations = async (inputData, emissionFactor, method, itemName) => {
  try {
    switch (method) {
      case "waste-type-specific":
        return await calculateWasteTypeSpecific(inputData, emissionFactor, itemName);
      case "average-data":
        return await calculateWasteAverageData(inputData, emissionFactor, itemName);
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating waste operations emissions:", error);
    return 0;
  }
};
var calculateWasteTypeSpecific = async (inputData, emissionFactor, itemName) => {
  const wasteAmount = inputData.waste_kg || 0;
  const emissionFactors = await storage.getScope3EmissionFactorsByCategory("waste_operations");
  const matchingFactor = emissionFactors.find(
    (factor) => factor.method === "waste-type-specific" && factor.itemName?.toLowerCase() === itemName?.toLowerCase()
  );
  if (!matchingFactor) {
    return 0;
  }
  const factorValue = getEmissionFactorValue5(matchingFactor, emissionFactor);
  const result = wasteAmount * factorValue;
  return result;
};
var calculateWasteAverageData = async (inputData, emissionFactor, itemName) => {
  const wasteAmount = inputData.waste_kg || 0;
  const emissionFactors = await storage.getScope3EmissionFactorsByCategory("waste_operations");
  const matchingFactor = emissionFactors.find(
    (factor) => factor.method === "average-data" && factor.itemName?.toLowerCase() === itemName?.toLowerCase()
  );
  if (!matchingFactor) {
    return 0;
  }
  const factorValue = getEmissionFactorValue5(matchingFactor, emissionFactor);
  const result = wasteAmount * factorValue;
  return result;
};
var getEmissionFactorValue5 = (factor, emissionFactorType) => {
  switch (emissionFactorType) {
    case "EPA_2024":
      return parseFloat(factor.epa2024Factor);
    case "DEFRA_2023":
      return parseFloat(factor.defra2023Factor);
    case "NGER_2024":
      return parseFloat(factor.nger2024Factor);
    default:
      return parseFloat(factor.defra2023Factor);
  }
};

// server/services/scope3calc/upstream-leased-assets.ts
init_storage();
var calculateUpstreamLeasedAssets = async (inputData, emissionFactor, method, itemName) => {
  try {
    switch (method) {
      case "supplier-specific":
        return inputData.supplier_emission_quantity || 0;
      case "asset-specific":
        return await calculateAssetSpecificLeasedAssets(inputData, emissionFactor, itemName);
      case "average-data":
        return await calculateAverageDataLeasedAssets(inputData, emissionFactor, itemName);
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating upstream leased assets emissions:", error);
    return 0;
  }
};
var calculateAssetSpecificLeasedAssets = async (inputData, emissionFactor, itemName) => {
  try {
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("upstream_leased_assets");
    const matchingFactor = emissionFactors.find(
      (factor) => factor.method === "asset-specific" && factor.itemName?.toLowerCase() === itemName?.toLowerCase()
    );
    if (!matchingFactor) {
      return 0;
    }
    const factorValue = getEmissionFactorValue6(matchingFactor, emissionFactor);
    const reportingCompanyArea = inputData.reporting_company_area_m2 || 0;
    const buildingTotalArea = inputData.building_total_area_m2 || 0;
    const occupancyRate = inputData.building_occupancy_rate || 0;
    const energyUsageAmount = inputData.energy_usage_amount || 0;
    if (buildingTotalArea === 0 || occupancyRate === 0) {
      return 0;
    }
    const denominator = buildingTotalArea * occupancyRate;
    const result = reportingCompanyArea / denominator * energyUsageAmount * factorValue;
    return result;
  } catch (error) {
    console.error("Error in asset-specific leased assets calculation:", error);
    return 0;
  }
};
var calculateAverageDataLeasedAssets = async (inputData, emissionFactor, itemName) => {
  try {
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("upstream_leased_assets");
    const matchingFactor = emissionFactors.find(
      (factor) => factor.method === "average-data" && factor.itemName?.toLowerCase() === itemName?.toLowerCase()
    );
    if (!matchingFactor) {
      return 0;
    }
    const factorValue = getEmissionFactorValue6(matchingFactor, emissionFactor);
    const totalFloorSpace = inputData.total_floor_space_m2 || 0;
    const result = totalFloorSpace * factorValue;
    return result;
  } catch (error) {
    console.error("Error in average-data leased assets calculation:", error);
    return 0;
  }
};
var getEmissionFactorValue6 = (factor, emissionFactorType) => {
  switch (emissionFactorType) {
    case "EPA_2024":
      return parseFloat(factor.epa2024Factor);
    case "DEFRA_2023":
      return parseFloat(factor.defra2023Factor);
    case "NGER_2024":
      return parseFloat(factor.nger2024Factor);
    default:
      return parseFloat(factor.defra2023Factor);
  }
};

// server/services/scope3calc/upstream-transport.ts
init_storage();

// server/services/scope3calc/utils.ts
var getEmissionFactorValue7 = (factor, emissionFactorType) => {
  switch (emissionFactorType) {
    case "EPA_2024":
      return parseFloat(factor.epa2024Factor);
    case "DEFRA_2023":
      return parseFloat(factor.defra2023Factor);
    case "NGER_2024":
      return parseFloat(factor.nger2024Factor);
    default:
      return parseFloat(factor.defra2023Factor);
  }
};

// server/services/scope3calc/upstream-transport.ts
var calculateUpstreamTransport = async (inputData, emissionFactor, method, itemName) => {
  try {
    switch (method) {
      case "distance-based":
        return await calculateDistanceBasedTransport(inputData, emissionFactor, itemName);
      case "spend-based":
        return await calculateSpendBasedTransport(inputData, emissionFactor, itemName);
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating upstream transport emissions:", error);
    return 0;
  }
};
var calculateDistanceBasedTransport = async (inputData, emissionFactor, itemName) => {
  try {
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("upstream_transportation_and_distribution");
    const normalize = (s) => (s ?? "").toString().trim().toLowerCase();
    const modeName = normalize(itemName || inputData.transport_mode);
    const matchingFactor = emissionFactors.find(
      (factor) => factor.method === "distance-based" && normalize(factor.itemName) === modeName
    );
    if (!matchingFactor) {
      console.warn(`No matching emission factor found for transport mode: ${modeName}`);
      return 0;
    }
    const factorValue = getEmissionFactorValue7(matchingFactor, emissionFactor);
    const freightDistance = inputData.freight_distance_km || 0;
    const freightWeight = inputData.freight_weight_kg || 0;
    const freightWeightTonnes = freightWeight / 1e3;
    const result = freightDistance * freightWeightTonnes * factorValue;
    return result;
  } catch (error) {
    console.error("Error in distance-based transport calculation:", error);
    return 0;
  }
};
var calculateSpendBasedTransport = async (inputData, emissionFactor, itemName) => {
  try {
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("upstream_transportation_and_distribution");
    const normalize = (s) => (s ?? "").toString().trim().toLowerCase();
    const categoryName = normalize(itemName || inputData.transport_category);
    const matchingFactor = emissionFactors.find(
      (factor) => factor.method === "spend-based" && normalize(factor.itemName) === categoryName
    );
    if (!matchingFactor) {
      console.warn(`No matching emission factor found for transport category: ${categoryName}`);
      return 0;
    }
    const factorValue = getEmissionFactorValue7(matchingFactor, emissionFactor);
    const spendAmount = inputData.spend_amount_usd || 0;
    const result = spendAmount * factorValue;
    return result;
  } catch (error) {
    console.error("Error in spend-based transport calculation:", error);
    return 0;
  }
};

// server/services/scope3calc/downstream-transport.ts
init_storage();
var calculateDownstreamTransport = async (inputData, emissionFactor, method, itemName) => {
  try {
    switch (method) {
      case "distance-based":
        return await calculateDistanceBasedDownstreamTransport(inputData, emissionFactor, itemName);
      case "spend-based":
        return await calculateSpendBasedDownstreamTransport(inputData, emissionFactor, itemName);
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating downstream transport emissions:", error);
    return 0;
  }
};
var calculateDistanceBasedDownstreamTransport = async (inputData, emissionFactor, itemName) => {
  try {
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("downstream_transportation_and_distribution");
    const normalize = (s) => (s ?? "").toString().trim().toLowerCase();
    const modeName = normalize(itemName || inputData.transport_mode);
    const matchingFactor = emissionFactors.find(
      (factor) => factor.method === "distance-based" && normalize(factor.itemName) === modeName
    );
    if (!matchingFactor) {
      console.warn(`No matching emission factor found for transport mode: ${modeName}`);
      return 0;
    }
    const factorValue = getEmissionFactorValue7(matchingFactor, emissionFactor);
    const freightDistance = inputData.freight_distance_km || 0;
    const freightWeight = inputData.freight_weight_kg || 0;
    const freightWeightTonnes = freightWeight / 1e3;
    const result = freightDistance * freightWeightTonnes * factorValue;
    return result;
  } catch (error) {
    console.error("Error in distance-based downstream transport calculation:", error);
    return 0;
  }
};
var calculateSpendBasedDownstreamTransport = async (inputData, emissionFactor, itemName) => {
  try {
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("downstream_transportation_and_distribution");
    const normalize = (s) => (s ?? "").toString().trim().toLowerCase();
    const categoryName = normalize(itemName || inputData.transport_category);
    const matchingFactor = emissionFactors.find(
      (factor) => factor.method === "spend-based" && normalize(factor.itemName) === categoryName
    );
    if (!matchingFactor) {
      console.warn(`No matching emission factor found for transport category: ${categoryName}`);
      return 0;
    }
    const factorValue = getEmissionFactorValue7(matchingFactor, emissionFactor);
    const spendAmount = inputData.spend_amount_usd || 0;
    const result = spendAmount * factorValue;
    return result;
  } catch (error) {
    console.error("Error in spend-based downstream transport calculation:", error);
    return 0;
  }
};

// server/services/scope3calc/processing-sold-products.ts
init_storage();
var calculateProcessingSoldProducts = async (inputData, emissionFactor, method, itemName) => {
  try {
    switch (method) {
      case "site-specific":
        return await calculateSiteSpecificProcessing(inputData, emissionFactor, itemName);
      case "average-data":
        return await calculateAverageDataProcessing(inputData, emissionFactor, itemName);
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating processing sold products emissions:", error);
    return 0;
  }
};
var calculateSiteSpecificProcessing = async (inputData, emissionFactor, itemName) => {
  try {
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("processing_sold_products");
    const normalize = (s) => (s ?? "").toString().trim().toLowerCase();
    const productName = normalize(itemName || inputData.product_consumed);
    const matchingFactor = emissionFactors.find(
      (factor) => factor.method === "site-specific" && normalize(factor.itemName) === productName
    );
    if (!matchingFactor) {
      console.warn(`No matching emission factor found for product consumed: ${productName}`);
      return 0;
    }
    const factorValue = getEmissionFactorValue7(matchingFactor, emissionFactor);
    const amount = inputData.amount_kwh_kg || 0;
    const result = amount * factorValue;
    return result;
  } catch (error) {
    console.error("Error in site-specific processing calculation:", error);
    return 0;
  }
};
var calculateAverageDataProcessing = async (inputData, emissionFactor, itemName) => {
  try {
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("processing_sold_products");
    const normalize = (s) => (s ?? "").toString().trim().toLowerCase();
    const processName = normalize(itemName || inputData.process);
    const matchingFactor = emissionFactors.find(
      (factor) => factor.method === "average-data" && normalize(factor.itemName) === processName
    );
    if (!matchingFactor) {
      console.warn(`No matching emission factor found for process: ${processName}`);
      return 0;
    }
    const factorValue = getEmissionFactorValue7(matchingFactor, emissionFactor);
    const mass = inputData.mass_sold_intermediate_product_kg || 0;
    const result = mass * factorValue;
    return result;
  } catch (error) {
    console.error("Error in average-data processing calculation:", error);
    return 0;
  }
};

// server/services/scope3calc/use-sold-products.ts
init_storage();
var calculateUseSoldProducts = async (inputData, emissionFactor, method, itemName) => {
  try {
    switch (method) {
      case "direct-product-use":
        return await calculateDirectProductUse(inputData, emissionFactor, itemName);
      case "indirect-product-use":
        return await calculateIndirectProductUse(inputData, emissionFactor, itemName);
      case "sold-intermediate-product":
        return await calculateSoldIntermediateProduct(inputData, emissionFactor, itemName);
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating use of sold products emissions:", error);
    return 0;
  }
};
var calculateDirectProductUse = async (inputData, emissionFactor, itemName) => {
  try {
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("use_of_sold_products");
    const normalize = (s) => (s ?? "").toString().trim().toLowerCase();
    const productName = normalize(itemName || inputData.product);
    const matchingFactor = emissionFactors.find(
      (factor) => factor.method === "direct-product-use" && normalize(factor.itemName) === productName
    );
    if (!matchingFactor) {
      console.warn(`No matching emission factor found for product: ${productName}`);
      return 0;
    }
    const factorValue = getEmissionFactorValue7(matchingFactor, emissionFactor);
    const totalUsesOverLifetime = inputData.total_uses_over_lifetime || 0;
    const numberSold = inputData.number_sold || 0;
    const electricityConsumedPerUse = inputData.electricity_consumed_per_use_kwh || 0;
    const result = totalUsesOverLifetime * numberSold * electricityConsumedPerUse * factorValue;
    return result;
  } catch (error) {
    console.error("Error in direct product use calculation:", error);
    return 0;
  }
};
var calculateIndirectProductUse = async (inputData, emissionFactor, itemName) => {
  try {
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("use_of_sold_products");
    const normalize = (s) => (s ?? "").toString().trim().toLowerCase();
    const temperatureSetting = normalize(itemName || inputData.usage_temperature_setting);
    const matchingFactor = emissionFactors.find(
      (factor) => factor.method === "indirect-product-use" && normalize(factor.itemName) === temperatureSetting
    );
    if (!matchingFactor) {
      console.warn(`No matching emission factor found for temperature setting: ${temperatureSetting}`);
      return 0;
    }
    const factorValue = getEmissionFactorValue7(matchingFactor, emissionFactor);
    const lifetimeUsesPerProduct = inputData.lifetime_uses_per_product || 0;
    const consumersUsingTemperatureSettingPercent = inputData.consumers_using_temperature_setting_percent || 0;
    const productsSold = inputData.products_sold || 0;
    const electricityConsumedPerUse = inputData.electricity_consumed_per_use_kwh || 0;
    const consumersPercentDecimal = consumersUsingTemperatureSettingPercent / 100;
    const result = lifetimeUsesPerProduct * consumersPercentDecimal * productsSold * electricityConsumedPerUse * factorValue;
    return result;
  } catch (error) {
    console.error("Error in indirect product use calculation:", error);
    return 0;
  }
};
var calculateSoldIntermediateProduct = async (inputData, emissionFactor, itemName) => {
  try {
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("use_of_sold_products");
    const normalize = (s) => (s ?? "").toString().trim().toLowerCase();
    const intermediateProduct = normalize(itemName || inputData.intermediate_product);
    const matchingFactor = emissionFactors.find(
      (factor) => factor.method === "sold-intermediate-product" && normalize(factor.itemName) === intermediateProduct
    );
    if (!matchingFactor) {
      console.warn(`No matching emission factor found for intermediate product: ${intermediateProduct}`);
      return 0;
    }
    const factorValue = getEmissionFactorValue7(matchingFactor, emissionFactor);
    const numberSold = inputData.number_sold || 0;
    const percentageUsedWithFinalProduct = inputData.percentage_used_with_final_product || 0;
    const totalLifetimeUsesFinalProducts = inputData.total_lifetime_uses_final_products || 0;
    const percentageDecimal = percentageUsedWithFinalProduct / 100;
    const result = numberSold * percentageDecimal * totalLifetimeUsesFinalProducts * factorValue;
    return result;
  } catch (error) {
    console.error("Error in sold intermediate product calculation:", error);
    return 0;
  }
};

// server/services/scope3calc/end-of-life-treatment.ts
init_storage();
var calculateEndOfLifeTreatment = async (inputData, emissionFactor, method, itemName) => {
  try {
    switch (method) {
      case "waste-type-specific":
        return await calculateWasteTypeSpecificTreatment(inputData, emissionFactor, itemName);
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating end-of-life treatment emissions:", error);
    return 0;
  }
};
var calculateWasteTypeSpecificTreatment = async (inputData, emissionFactor, itemName) => {
  try {
    const emissionFactors = await storage.getScope3EmissionFactorsByCategory("end_of_life_sold_products");
    const normalize = (s) => (s ?? "").toString().trim().toLowerCase();
    const wasteTreatment = normalize(itemName || inputData.waste_treatment);
    const matchingFactor = emissionFactors.find(
      (factor) => factor.method === "waste-type-specific" && normalize(factor.itemName) === wasteTreatment
    );
    if (!matchingFactor) {
      console.warn(`No matching emission factor found for waste treatment: ${wasteTreatment}`);
      return 0;
    }
    const factorValue = getEmissionFactorValue7(matchingFactor, emissionFactor);
    const massWasteAfterConsumerUse = inputData.mass_waste_after_consumer_use_kg || 0;
    const proportionWasteProduced = inputData.proportion_waste_produced_percent || 0;
    const proportionDecimal = proportionWasteProduced / 100;
    const result = massWasteAfterConsumerUse * proportionDecimal * factorValue;
    return result;
  } catch (error) {
    console.error("Error in waste-type-specific treatment calculation:", error);
    return 0;
  }
};

// server/services/scope3calc/downstream-leased-assets.ts
var calculateDownstreamLeasedAssets = async (inputData, emissionFactor, method, itemName) => {
  try {
    switch (method) {
      case "supplier-specific":
        return await calculateSupplierSpecificDownstreamLeasedAssets(inputData, emissionFactor, itemName);
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating downstream leased assets emissions:", error);
    return 0;
  }
};
var calculateSupplierSpecificDownstreamLeasedAssets = async (inputData, emissionFactor, itemName) => {
  try {
    const combinedTotalScope1Scope2Emissions = inputData.combined_total_scope1_scope2_emissions_kg_co2e || 0;
    const percentageAllocationTowardsDownstream = inputData.percentage_allocation_towards_downstream_percent || 0;
    const percentageDecimal = percentageAllocationTowardsDownstream / 100;
    const result = combinedTotalScope1Scope2Emissions * percentageDecimal;
    return result;
  } catch (error) {
    console.error("Error in supplier-specific downstream leased assets calculation:", error);
    return 0;
  }
};

// server/services/scope3calc/franchises.ts
var calculateFranchises = async (inputData, _emissionFactor, method, _itemName) => {
  try {
    if (method !== "supplier-specific") {
      return 0;
    }
    const scope1 = inputData.scope1_emissions_kg_co2e || 0;
    const scope2 = inputData.scope2_emissions_kg_co2e || 0;
    return scope1 + scope2;
  } catch (error) {
    console.error("Error calculating franchises emissions:", error);
    return 0;
  }
};

// server/services/scope3calc/investments.ts
var calculateInvestments = async (inputData, emissionFactor, method, itemName) => {
  try {
    switch (method) {
      case "investment-specific":
        return await calculateInvestmentSpecific(inputData, emissionFactor, itemName);
      case "average-data":
        return await calculateAverageDataInvestment(inputData, emissionFactor, itemName);
      default:
        return 0;
    }
  } catch (error) {
    console.error("Error calculating investments emissions:", error);
    return 0;
  }
};
var calculateInvestmentSpecific = async (inputData, _emissionFactor, _itemName) => {
  try {
    const scope1Scope2Emissions = inputData.scope1_scope2_emissions_tonnes_co2e || 0;
    const equityShare = inputData.reporting_company_share_equity_percent || 0;
    const equityShareDecimal = equityShare / 100;
    const result = scope1Scope2Emissions * equityShareDecimal;
    return result;
  } catch (error) {
    console.error("Error in investment-specific calculation:", error);
    return 0;
  }
};
var calculateAverageDataInvestment = async (inputData, emissionFactor, itemName) => {
  try {
    const { storage: storage2 } = await Promise.resolve().then(() => (init_storage(), storage_exports));
    const revenue = inputData.revenue_investee_company_usd || 0;
    const equityShare = inputData.reporting_company_share_equity_percent || 0;
    const revenueSectorPercent = inputData.investee_company_revenue_sector_percent || 0;
    const emissionFactors = await storage2.getScope3EmissionFactorsByCategory("investments");
    const normalize = (s) => (s ?? "").toString().trim().toLowerCase();
    const sectorName = normalize(itemName || inputData.investee_company_sector);
    const matchingFactor = emissionFactors.find(
      (factor) => factor.method === "average-data" && normalize(factor.itemName) === sectorName
    );
    if (!matchingFactor) {
      console.warn(`No matching emission factor found for sector: ${sectorName}`);
      return 0;
    }
    const factorValue = getEmissionFactorValue8(matchingFactor, emissionFactor);
    const equityShareDecimal = equityShare / 100;
    const revenueSectorPercentDecimal = revenueSectorPercent / 100;
    const result = revenue * equityShareDecimal * factorValue * revenueSectorPercentDecimal;
    return result;
  } catch (error) {
    console.error("Error in average-data investment calculation:", error);
    return 0;
  }
};
var getEmissionFactorValue8 = (factor, emissionFactorType) => {
  switch (emissionFactorType) {
    case "EPA_2024":
      return parseFloat(factor.epa2024Factor || "0");
    case "DEFRA_2023":
      return parseFloat(factor.defra2023Factor || "0");
    case "NGER_2024":
      return parseFloat(factor.nger2024Factor || "0");
    default:
      return parseFloat(factor.defra2023Factor || "0");
  }
};

// server/routes/scope3.ts
var router6 = Router5();
router6.get("/categories", async (req, res) => {
  try {
    const categories = await storage.getScope3Categories();
    res.json(categories);
  } catch (error) {
    console.error("Error fetching Scope 3 categories:", error);
    res.status(500).json({ error: "Failed to fetch categories" });
  }
});
router6.get("/categories/config", async (req, res) => {
  try {
    res.json(SCOPE3_CATEGORIES_CONFIG);
  } catch (error) {
    console.error("Error fetching Scope 3 categories config:", error);
    res.status(500).json({ error: "Failed to fetch categories config" });
  }
});
router6.get("/sdg-goals", async (req, res) => {
  try {
    res.json(SDG_GOALS);
  } catch (error) {
    console.error("Error fetching SDG goals:", error);
    res.status(500).json({ error: "Failed to fetch SDG goals" });
  }
});
router6.post("/categories", async (req, res) => {
  try {
    const validatedData = insertScope3CategorySchema.parse(req.body);
    const category = await storage.createScope3Category(validatedData);
    res.status(201).json(category);
  } catch (error) {
    if (error instanceof z3.ZodError) {
      res.status(400).json({ error: "Validation error", details: error.errors });
    } else {
      console.error("Error creating Scope 3 category:", error);
      res.status(500).json({ error: "Failed to create category" });
    }
  }
});
var calculateEmissions = async (input) => {
  const { categoryKey, inputData, emissionFactor, method, itemName } = input;
  if ((categoryKey === "PURCHASED_GOODS" || categoryKey === "CAPITAL_GOODS") && emissionFactor && method) {
    return await calculatePurchasedGoodsOrCapitalGoods(categoryKey, inputData, emissionFactor, method, itemName || "");
  }
  if (categoryKey === "FUEL_ENERGY_ACTIVITIES" && method) {
    return await calculateFuelEnergyActivities(inputData, emissionFactor || "DEFRA_2023", method);
  }
  if (categoryKey === "BUSINESS_TRAVEL" && method) {
    return await calculateBusinessTravel(inputData, emissionFactor || "DEFRA_2023", method);
  }
  if (categoryKey === "WASTE_OPERATIONS" && method) {
    return await calculateWasteOperations(inputData, emissionFactor || "DEFRA_2023", method, itemName || "");
  }
  if (categoryKey === "EMPLOYEE_COMMUTING" && method) {
    return await calculateEmployeeCommuting(inputData, emissionFactor || "DEFRA_2023", method);
  }
  if (categoryKey === "UPSTREAM_LEASED_ASSETS" && method) {
    return await calculateUpstreamLeasedAssets(inputData, emissionFactor || "DEFRA_2023", method, itemName || "");
  }
  if (categoryKey === "UPSTREAM_TRANSPORT" && method) {
    return await calculateUpstreamTransport(inputData, emissionFactor || "DEFRA_2023", method, itemName || "");
  }
  if (categoryKey === "DOWNSTREAM_TRANSPORT" && method) {
    return await calculateDownstreamTransport(inputData, emissionFactor || "DEFRA_2023", method, itemName || "");
  }
  if (categoryKey === "PROCESSING_SOLD_PRODUCTS" && method) {
    return await calculateProcessingSoldProducts(inputData, emissionFactor || "DEFRA_2023", method, itemName || "");
  }
  if (categoryKey === "USE_SOLD_PRODUCTS" && method) {
    return await calculateUseSoldProducts(inputData, emissionFactor || "DEFRA_2023", method, itemName || "");
  }
  if (categoryKey === "END_OF_LIFE_TREATMENT" && method) {
    return await calculateEndOfLifeTreatment(inputData, emissionFactor || "DEFRA_2023", method, itemName || "");
  }
  if (categoryKey === "DOWNSTREAM_LEASED_ASSETS" && method) {
    return await calculateDownstreamLeasedAssets(inputData, emissionFactor || "DEFRA_2023", method, itemName || "");
  }
  if (categoryKey === "FRANCHISES" && method) {
    return await calculateFranchises(inputData, emissionFactor || "DEFRA_2023", method, itemName || "");
  }
  if (categoryKey === "INVESTMENTS" && method) {
    return await calculateInvestments(inputData, emissionFactor || "DEFRA_2023", method, itemName || "");
  }
  console.error(`No calculation function found for category: ${categoryKey}, method: ${method}`);
  throw new Error(`Unsupported category or method: ${categoryKey} - ${method}`);
};
router6.post("/entries", async (req, res) => {
  try {
    const { categoryKey, inputData, department, userId, emissionFactor, method, itemName, evidenceId } = req.body;
    const categoryConfig = SCOPE3_CATEGORIES_CONFIG[categoryKey];
    if (!categoryConfig) {
      return res.status(400).json({ error: "Invalid category" });
    }
    const calculatedCo2e = await calculateEmissions({
      categoryKey,
      inputData,
      emissionFactor,
      method,
      itemName
    });
    const parsedUserId = typeof userId === "number" ? userId : parseInt(userId);
    if (isNaN(parsedUserId)) {
      console.error("Invalid userId:", userId);
      return res.status(400).json({ error: "Invalid userId: must be a valid number" });
    }
    let parsedEvidenceId = null;
    if (evidenceId !== null && evidenceId !== void 0) {
      parsedEvidenceId = typeof evidenceId === "number" ? evidenceId : parseInt(evidenceId);
      if (isNaN(parsedEvidenceId)) {
        console.error("Invalid evidenceId:", evidenceId);
        return res.status(400).json({ error: "Invalid evidenceId: must be a valid number" });
      }
    }
    const entryData = {
      userId: parsedUserId,
      categoryId: categoryConfig.id,
      department,
      inputData: JSON.stringify(inputData),
      calculatedCo2e: calculatedCo2e.toFixed(3),
      relatedSdgs: JSON.stringify(categoryConfig.sdgGoals),
      evidenceId: parsedEvidenceId
    };
    console.log("Creating entry with data:", entryData);
    const entry = await storage.createScope3Entry(entryData);
    res.status(201).json({
      ...entry,
      categoryName: categoryConfig.name,
      sdgGoals: categoryConfig.sdgGoals
    });
  } catch (error) {
    if (error instanceof z3.ZodError) {
      res.status(400).json({ error: "Validation error", details: error.errors });
    } else {
      console.error("Error creating Scope 3 entry:", error);
      res.status(500).json({ error: "Failed to create entry" });
    }
  }
});
router6.post("/scope3-evidence", upload2.array("imageFiles", 10), async (req, res) => {
  try {
    const { submitterName, submitterDepartment, submitterEmail, submitterPhone } = req.body;
    const files = req.files;
    if (!submitterName || !submitterEmail) {
      return res.status(400).json({ error: "Submitter name and email are required" });
    }
    const validation = validateImageFiles(files);
    if (!validation.valid) {
      return res.status(400).json({ error: validation.error });
    }
    const { urls } = await uploadImagesToCloudinary(files);
    const evidenceData = {
      submitterName,
      submitterDepartment: submitterDepartment || null,
      submitterEmail,
      submitterPhone: submitterPhone || null,
      imageUrls: JSON.stringify(urls)
    };
    const evidence = await storage.createScope3Evidence(evidenceData);
    res.status(201).json({
      id: evidence.id,
      imageUrls: JSON.parse(evidence.imageUrls)
    });
  } catch (error) {
    console.error("Error creating Scope 3 evidence:", error);
    res.status(500).json({ error: "Failed to create evidence" });
  }
});
router6.get("/entries", async (req, res) => {
  try {
    const { userId, categoryId, department, startDate, endDate } = req.query;
    const options = {};
    if (userId) options.userId = parseInt(userId);
    if (categoryId) options.categoryId = parseInt(categoryId);
    if (department) options.department = department;
    if (startDate) options.startDate = new Date(startDate);
    if (endDate) options.endDate = new Date(endDate);
    const entries = await storage.getScope3Entries(options);
    res.json(entries);
  } catch (error) {
    console.error("Error fetching Scope 3 entries:", error);
    res.status(500).json({ error: "Failed to fetch entries" });
  }
});
router6.get("/evidence/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const evidenceId = parseInt(id);
    if (isNaN(evidenceId)) {
      return res.status(400).json({ error: "Invalid evidence ID" });
    }
    const evidence = await storage.getScope3Evidence(evidenceId);
    if (!evidence) {
      return res.status(404).json({ error: "Evidence not found" });
    }
    res.json(evidence);
  } catch (error) {
    console.error("Error fetching evidence:", error);
    res.status(500).json({ error: "Failed to fetch evidence" });
  }
});
router6.get("/dashboard/active-users", async (req, res) => {
  try {
    const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1e3);
    const endDate = /* @__PURE__ */ new Date();
    const data = await storage.getDailyActiveUsersScope3(startDate, endDate);
    res.json(data);
  } catch (error) {
    console.error("Error fetching daily active users:", error);
    res.status(500).json({ error: "Failed to fetch active users data" });
  }
});
router6.get("/dashboard/co2-reduction", async (req, res) => {
  try {
    const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1e3);
    const endDate = /* @__PURE__ */ new Date();
    const data = await storage.getDailyCO2ReductionScope3(startDate, endDate);
    res.json(data);
  } catch (error) {
    console.error("Error fetching CO2 reduction data:", error);
    res.status(500).json({ error: "Failed to fetch CO2 reduction data" });
  }
});
router6.get("/dashboard/action-distribution", async (req, res) => {
  try {
    const data = await storage.getScope3ActionDistribution();
    res.json(data);
  } catch (error) {
    console.error("Error fetching action distribution:", error);
    res.status(500).json({ error: "Failed to fetch action distribution" });
  }
});
router6.get("/dashboard/department-engagement", async (req, res) => {
  try {
    const data = await storage.getDepartmentEngagementScope3();
    res.json(data);
  } catch (error) {
    console.error("Error fetching department engagement:", error);
    res.status(500).json({ error: "Failed to fetch department engagement" });
  }
});
router6.get("/departments", async (req, res) => {
  try {
    const departments = await storage.getDepartments();
    res.json(departments);
  } catch (error) {
    console.error("Error fetching departments:", error);
    res.status(500).json({ error: "Failed to fetch departments" });
  }
});
router6.get("/emission-factors", async (req, res) => {
  try {
    const factors = await storage.getScope3EmissionFactors();
    res.json(factors);
  } catch (error) {
    console.error("Error fetching emission factors:", error);
    res.status(500).json({ error: "Failed to fetch emission factors" });
  }
});
router6.get("/emission-factors/category/:category", async (req, res) => {
  try {
    const { category } = req.params;
    const factors = await storage.getScope3EmissionFactorsByCategory(category);
    res.json(factors);
  } catch (error) {
    console.error("Error fetching emission factors by category:", error);
    res.status(500).json({ error: "Failed to fetch emission factors by category" });
  }
});
router6.post("/emission-factors", async (req, res) => {
  try {
    const validatedData = insertScope3EmissionFactorSchema.parse(req.body);
    const factor = await storage.createScope3EmissionFactor(validatedData);
    res.status(201).json(factor);
  } catch (error) {
    if (error instanceof z3.ZodError) {
      res.status(400).json({ error: "Validation error", details: error.errors });
    } else {
      console.error("Error creating emission factor:", error);
      res.status(500).json({ error: "Failed to create emission factor" });
    }
  }
});
router6.delete("/emission-factors/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const factorId = parseInt(id);
    if (isNaN(factorId)) {
      return res.status(400).json({ error: "Invalid factor ID" });
    }
    await storage.deleteScope3EmissionFactor(factorId);
    res.status(204).send();
  } catch (error) {
    console.error("Error deleting emission factor:", error);
    res.status(500).json({ error: "Failed to delete emission factor" });
  }
});
var scope3_default = router6;

// server/routes/user.ts
init_storage();
init_schema();
import { Router as Router6 } from "express";
import { z as z4 } from "zod";
var router7 = Router6();
router7.get("/", async (req, res) => {
  try {
    const users2 = await storage.getAllUsers();
    res.json(users2);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});
router7.get("/:id", async (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    const user = await storage.getUser(userId);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch user" });
  }
});
router7.post("/", async (req, res) => {
  try {
    const validated = insertUserSchema.parse(req.body);
    const user = await storage.createUser(validated);
    res.status(201).json(user);
  } catch (error) {
    if (error instanceof z4.ZodError) {
      res.status(400).json({ error: "Validation error", details: error.errors });
    } else {
      res.status(500).json({ error: "Failed to create user" });
    }
  }
});
router7.get("/email/:email", async (req, res) => {
  try {
    const user = await storage.getUserByEmail(req.params.email);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch user" });
  }
});
router7.get("/username/:username", async (req, res) => {
  try {
    const user = await storage.getUserByUsername(req.params.username);
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch user" });
  }
});
var user_default = router7;

// server/routes/admin.ts
init_db();
init_schema();
import { Router as Router7 } from "express";
import { eq as eq3 } from "drizzle-orm";

// server/utils/session.ts
import jwt from "jsonwebtoken";
var JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error(
    "CRITICAL SECURITY ERROR: JWT_SECRET environment variable is not set. This is required for secure session management. Please set JWT_SECRET to a strong random string (at least 32 characters)."
  );
}
if (JWT_SECRET.length < 32) {
  console.warn(
    "\u26A0\uFE0F  SECURITY WARNING: JWT_SECRET is shorter than recommended (32 characters). Please use a longer, more secure secret key."
  );
}
var WEAK_SECRETS = ["secret", "password", "jwt_secret", "12345", "test", "dev", "development"];
if (WEAK_SECRETS.includes(JWT_SECRET.toLowerCase())) {
  throw new Error(
    "CRITICAL SECURITY ERROR: JWT_SECRET is set to a commonly known weak value. Please use a strong, unique random string."
  );
}
function signSession(payload, maxAgeMs) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: Math.floor(maxAgeMs / 1e3) });
}
function verifySession(token) {
  return jwt.verify(token, JWT_SECRET);
}

// server/utils/guards.ts
init_db();
init_schema();
import { eq as eq2 } from "drizzle-orm";
async function requireAdmin(req, res, next) {
  try {
    const token = req.cookies?.session;
    if (!token) return res.status(401).end();
    const p = verifySession(token);
    const userId = parseInt(p.sub);
    const u = (await db.select().from(users).where(eq2(users.id, userId)))[0];
    if (!u || u.role !== "ADMIN") return res.status(403).end();
    req.adminId = u.id;
    next();
  } catch {
    return res.status(401).end();
  }
}

// server/email.ts
import { MailService } from "@sendgrid/mail";
if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
}
var FROM_EMAIL = process.env.SENDGRID_FROM || "noreply@ecoeducation.com";
var REPLY_TO = process.env.SENDGRID_REPLY_TO;
var BRAND = {
  name: "EcoEducation",
  primary: "#22c55e",
  // green
  link: process.env.REPLIT_DEV_DOMAIN ? `https://${process.env.REPLIT_DEV_DOMAIN}` : "http://localhost:5173"
};
var mailService = new MailService();
mailService.setApiKey(process.env.SENDGRID_API_KEY);
function baseEmailHtml(opts) {
  const { title, preview, intro, actionText, actionUrl, outro } = opts;
  const btn = actionText && actionUrl ? `
    <table role="presentation" cellspacing="0" cellpadding="0" style="margin:24px 0">
      <tr>
        <td align="center" bgcolor="${BRAND.primary}" style="border-radius:8px">
          <a href="${actionUrl}" style="display:inline-block;padding:12px 20px;color:#fff;text-decoration:none;font-weight:600">${actionText}</a>
        </td>
      </tr>
    </table>` : "";
  return `
<!doctype html>
<html>
<head>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    /* Dark mode friendly */
    @media (prefers-color-scheme: dark) {
      body { background: #0b1220 !important; color: #e5e7eb !important; }
      .card { background: #111827 !important; color:#e5e7eb !important; }
      .muted { color: #9ca3af !important; }
    }
    a { color: ${BRAND.primary}; }
  </style>
</head>
<body style="background:#f7f7f8;margin:0;padding:24px;font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#111827">
  <span style="display:none!important;opacity:0;height:0;width:0;overflow:hidden">${preview ?? ""}</span>
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
    <tr>
      <td align="center">
        <table class="card" role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:560px;background:#ffffff;border-radius:12px;padding:24px">
          <tr>
            <td style="text-align:center;padding-bottom:8px">
              <div style="font-size:20px;font-weight:700;">${BRAND.name}</div>
            </td>
          </tr>
          <tr><td><h1 style="font-size:18px;margin:8px 0 12px 0">${escapeHtml(
    title
  )}</h1></td></tr>
          ${intro ? `<tr><td><p style="margin:0 0 8px 0">${intro}</p></td></tr>` : ""}
          ${btn}
          ${actionUrl ? `<tr><td class="muted" style="color:#6b7280;font-size:12px">If the button doesn't work, copy this link:<br/><a href='${actionUrl}'>${actionUrl}</a></td></tr>` : ""}
          ${outro ? `<tr><td><p style="margin:16px 0 0 0">${outro}</p></td></tr>` : ""}
          <tr><td class="muted" style="color:#6b7280;font-size:12px;padding-top:16px">This is an automated message. Do not reply.</td></tr>
        </table>
        <div class="muted" style="color:#6b7280;font-size:12px;margin-top:12px;text-align:center">\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} ${BRAND.name}</div>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
function escapeHtml(input) {
  return input.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\"/g, "&quot;").replace(/'/g, "&#039;");
}
async function sendEmail(msg) {
  try {
    await mailService.send({
      to: msg.to,
      from: FROM_EMAIL,
      replyTo: REPLY_TO,
      subject: msg.subject,
      text: msg.text,
      html: msg.html
    });
    return true;
  } catch (err) {
    console.error("SendGrid email error:", err);
    return false;
  }
}
async function sendInvitationEmail(to, type, title, inviteUrl) {
  const subject = `Join our ${type} "${title}" on ${BRAND.name}! \u{1F331}`;
  const text2 = `You've been invited to join the ${type} "${title}" on ${BRAND.name}!
Join now: ${inviteUrl}`;
  const html = baseEmailHtml({
    title: "You've been invited! \u{1F331}",
    preview: `Invitation to ${type} \u2013 ${title}`,
    intro: `You've been invited to join the <b>${escapeHtml(
      type
    )}</b> "<b>${escapeHtml(title)}</b>" on ${BRAND.name}.`,
    actionText: "Join Now",
    actionUrl: inviteUrl,
    outro: "If you didn't expect this email, you can ignore it."
  });
  return sendEmail({ to, subject, text: text2, html });
}
async function sendAccountLockoutEmail(to, lockoutMinutes) {
  const subject = `Account Locked \u2013 ${BRAND.name}`;
  const text2 = `Your account has been temporarily locked due to multiple failed login attempts. Please try again in ${lockoutMinutes} minutes.`;
  const html = baseEmailHtml({
    title: "Account Temporarily Locked \u{1F512}",
    preview: `Account locked for ${lockoutMinutes} minutes due to security concerns`,
    intro: `Your account has been temporarily locked due to <b>5 or more failed login attempts</b>. This is a security measure to protect your account.`,
    outro: `Your account will be automatically unlocked in <b>${lockoutMinutes} minutes</b>. If you didn't attempt to log in, please contact support immediately as your account may have been compromised.`
  });
  return sendEmail({ to, subject, text: text2, html });
}
async function sendAccountUnlockEmail(to) {
  const subject = `Account Unlocked \u2013 ${BRAND.name}`;
  const text2 = `Your account has been unlocked and you can now log in normally.`;
  const html = baseEmailHtml({
    title: "Account Unlocked \u2705",
    preview: "Your account is now accessible again",
    intro: `Your account has been automatically unlocked and you can now log in normally.`,
    outro: "If you continue to experience issues logging in, please contact our support team."
  });
  return sendEmail({ to, subject, text: text2, html });
}
async function sendResetEmail(to, resetLink) {
  const subject = `Reset your password \u2013 ${BRAND.name}`;
  const text2 = `Use the following link to reset your password (valid for 1 hour): ${resetLink}`;
  const html = baseEmailHtml({
    title: "Reset your password",
    preview: "Password reset link (valid for 1 hour)",
    intro: "Click the button below to set a new password. This link expires in 1 hour.",
    actionText: "Reset Password",
    actionUrl: resetLink,
    outro: "If you didn't request this, you can safely ignore this message."
  });
  return sendEmail({ to, subject, text: text2, html });
}
async function sendNotificationEmail(to, title, message) {
  const subject = `${title} \u2013 ${BRAND.name}`;
  const text2 = message;
  const html = baseEmailHtml({
    title: escapeHtml(title),
    preview: message,
    intro: escapeHtml(message)
  });
  return sendEmail({ to, subject, text: text2, html });
}

// server/routes/admin.ts
var router8 = Router7();
router8.use(requireAdmin);
router8.get("/users", async (_req, res) => {
  try {
    const rows = await db.select({
      id: users.id,
      email: users.email,
      username: users.username,
      role: users.role,
      institutionId: users.institutionId,
      institutionType: users.institutionType,
      statusActive: users.statusActive,
      failedAttempts: users.failedAttempts,
      lockUntil: users.lockUntil,
      createdAt: users.createdAt,
      updatedAt: users.updatedAt
    }).from(users);
    res.json(rows);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ error: "Failed to fetch users" });
  }
});
router8.get("/admin-emails", async (_req, res) => {
  try {
    const adminUsers = await db.select({
      email: users.email,
      username: users.username
    }).from(users).where(eq3(users.role, "ADMIN"));
    res.json(adminUsers);
  } catch (error) {
    console.error("Error fetching admin emails:", error);
    res.status(500).json({ error: "Failed to fetch admin emails" });
  }
});
router8.patch("/users/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { role, institutionType: institutionType2, institutionId, active } = req.body;
    console.log("Admin updating user:", { id, role, institutionType: institutionType2, institutionId, active });
    const prev = (await db.select().from(users).where(eq3(users.id, id)))[0];
    if (!prev) {
      console.log("User not found:", id);
      return res.status(404).json({ error: "User not found" });
    }
    const updateData = {};
    if (role !== void 0) updateData.role = role;
    if (institutionType2 !== void 0) {
      updateData.institutionType = institutionType2 === null || institutionType2 === "" ? null : institutionType2;
    }
    if (institutionId !== void 0) updateData.institutionId = institutionId;
    if (active !== void 0) updateData.statusActive = active;
    console.log("Update data:", updateData);
    await db.update(users).set(updateData).where(eq3(users.id, id));
    await db.insert(adminAuditLogs).values({
      adminId: req.adminId,
      action: "USER_UPDATE",
      targetUserId: id,
      details: { prev, next: updateData }
    });
    console.log("User updated successfully");
    res.json({ ok: true });
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ error: "Failed to update user" });
  }
});
router8.patch("/users/:id/status", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { statusActive } = req.body;
    const prev = (await db.select().from(users).where(eq3(users.id, id)))[0];
    if (!prev) {
      return res.status(404).json({ error: "User not found" });
    }
    await db.update(users).set({ statusActive }).where(eq3(users.id, id));
    await db.insert(adminAuditLogs).values({
      adminId: req.adminId,
      action: "USER_STATUS_UPDATE",
      targetUserId: id,
      details: { prev: { statusActive: prev.statusActive }, next: { statusActive } }
    });
    res.json({ ok: true });
  } catch (error) {
    console.error("Error updating user status:", error);
    res.status(500).json({ error: "Failed to update user status" });
  }
});
router8.patch("/users/:id/role", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { role } = req.body;
    const validRoles = ["ADMIN", "STAFF", "STUDENT", "CITIZEN", "UNASSIGNED"];
    if (!validRoles.includes(role)) {
      return res.status(400).json({ error: "Invalid role" });
    }
    const prev = (await db.select().from(users).where(eq3(users.id, id)))[0];
    if (!prev) {
      return res.status(404).json({ error: "User not found" });
    }
    await db.update(users).set({ role }).where(eq3(users.id, id));
    await db.insert(adminAuditLogs).values({
      adminId: req.adminId,
      action: "USER_ROLE_UPDATE",
      targetUserId: id,
      details: { prev: { role: prev.role }, next: { role } }
    });
    res.json({ ok: true });
  } catch (error) {
    console.error("Error updating user role:", error);
    res.status(500).json({ error: "Failed to update user role" });
  }
});
router8.get("/institutions", async (_req, res) => {
  try {
    const rows = await db.select({
      id: institutions.id,
      name: institutions.name,
      type: institutions.type,
      emailDomains: institutions.emailDomains,
      autoEnrollEnabled: institutions.autoEnrollEnabled,
      ssoEnabled: institutions.ssoEnabled,
      samlEntityId: institutions.samlEntityId,
      samlSsoUrl: institutions.samlSsoUrl
    }).from(institutions);
    res.json(rows);
  } catch (error) {
    console.error("Error fetching institutions:", error);
    res.status(500).json({ error: "Failed to fetch institutions" });
  }
});
router8.patch("/institutions/:id/sso", async (req, res) => {
  try {
    const id = req.params.id;
    const { enabled } = req.body;
    const prev = (await db.select().from(institutions).where(eq3(institutions.id, id)))[0];
    if (!prev) {
      return res.status(404).json({ error: "Institution not found" });
    }
    await db.update(institutions).set({ ssoEnabled: enabled }).where(eq3(institutions.id, id));
    await db.insert(adminAuditLogs).values({
      adminId: req.adminId,
      action: enabled ? "SSO_ENABLE" : "SSO_DISABLE",
      targetUserId: null,
      details: {
        institutionId: id,
        institutionName: prev.name,
        prev: { ssoEnabled: prev.ssoEnabled },
        next: { ssoEnabled: enabled }
      }
    });
    res.json({ ok: true });
  } catch (error) {
    console.error("Error updating institution SSO:", error);
    res.status(500).json({ error: "Failed to update institution SSO" });
  }
});
router8.post("/users/:id/unlock", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const user = (await db.select().from(users).where(eq3(users.id, id)))[0];
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    const wasLocked = user.lockUntil && /* @__PURE__ */ new Date() < user.lockUntil;
    await db.update(users).set({
      failedAttempts: 0,
      lockUntil: null
    }).where(eq3(users.id, id));
    await db.insert(adminAuditLogs).values({
      adminId: req.adminId,
      action: "ACCOUNT_UNLOCK",
      targetUserId: id,
      details: {
        wasLocked,
        previousLockUntil: user.lockUntil,
        previousFailedAttempts: user.failedAttempts
      }
    });
    if (wasLocked) {
      await sendAccountUnlockEmail(user.email);
    }
    res.json({
      ok: true,
      message: wasLocked ? "Account unlocked successfully" : "Account was not locked"
    });
  } catch (error) {
    console.error("Error unlocking user account:", error);
    res.status(500).json({ error: "Failed to unlock user account" });
  }
});
router8.get("/audit-logs", async (_req, res) => {
  try {
    const rows = await db.select({
      id: adminAuditLogs.id,
      adminId: adminAuditLogs.adminId,
      action: adminAuditLogs.action,
      targetUserId: adminAuditLogs.targetUserId,
      details: adminAuditLogs.details,
      createdAt: adminAuditLogs.createdAt,
      adminEmail: users.email
    }).from(adminAuditLogs).leftJoin(users, eq3(adminAuditLogs.adminId, users.id)).orderBy(adminAuditLogs.createdAt);
    const logsWithTargetEmails = await Promise.all(
      rows.map(async (log2) => {
        if (log2.targetUserId) {
          const targetUser = await db.select({ email: users.email }).from(users).where(eq3(users.id, log2.targetUserId)).limit(1);
          return {
            ...log2,
            targetUserEmail: targetUser[0]?.email || null
          };
        }
        return { ...log2, targetUserEmail: null };
      })
    );
    res.json(logsWithTargetEmails);
  } catch (error) {
    console.error("Error fetching audit logs:", error);
    res.status(500).json({ error: "Failed to fetch audit logs" });
  }
});
var admin_default = router8;

// server/routes/challenge.ts
init_storage();
init_schema();
import { Router as Router8 } from "express";
import { z as z5 } from "zod";
var router9 = Router8();
router9.get("/types", async (req, res) => {
  try {
    res.json({
      baseChallenges: CHALLENGE_TYPES,
      communityChallenges: COMMUNITY_CHALLENGE_TYPES
    });
  } catch (error) {
    console.error("Error fetching challenge types:", error);
    res.status(500).json({ error: "Failed to fetch challenge types" });
  }
});
router9.get("/", async (req, res) => {
  try {
    const challenges2 = await storage.getAllChallenges();
    res.json(challenges2);
  } catch (error) {
    console.error("Error fetching challenges:", error);
    res.status(500).json({ error: "Failed to fetch challenges" });
  }
});
router9.post("/", async (req, res) => {
  try {
    const challengeData = {
      ...req.body,
      startDate: new Date(req.body.startDate),
      endDate: new Date(req.body.endDate)
    };
    const validatedData = insertChallengeSchema.parse(challengeData);
    const challenge = await storage.createChallenge(validatedData);
    res.status(201).json(challenge);
  } catch (error) {
    if (error instanceof z5.ZodError) {
      res.status(400).json({ error: "Validation error", details: error.errors });
    } else {
      console.error("Error creating challenge:", error);
      res.status(500).json({ error: "Failed to create challenge" });
    }
  }
});
router9.put("/:id", async (req, res) => {
  try {
    const challengeId = parseInt(req.params.id);
    const updateData = {
      ...req.body,
      startDate: req.body.startDate ? new Date(req.body.startDate) : void 0,
      endDate: req.body.endDate ? new Date(req.body.endDate) : void 0
    };
    const updatedChallenge = await storage.updateChallenge(
      challengeId,
      updateData
    );
    res.json(updatedChallenge);
  } catch (error) {
    if (error instanceof Error && error.message.includes("not found")) {
      res.status(404).json({ error: error.message });
    } else {
      console.error("Error updating challenge:", error);
      res.status(500).json({ error: "Failed to update challenge" });
    }
  }
});
router9.patch("/:id/deactivate", async (req, res) => {
  try {
    const challengeId = parseInt(req.params.id);
    const updatedChallenge = await storage.deactivateChallenge(challengeId);
    res.json(updatedChallenge);
  } catch (error) {
    if (error instanceof Error && error.message.includes("not found")) {
      res.status(404).json({ error: error.message });
    } else {
      console.error("Error deactivating challenge:", error);
      res.status(500).json({ error: "Failed to deactivate challenge" });
    }
  }
});
router9.delete("/:id", async (req, res) => {
  try {
    const challengeId = parseInt(req.params.id);
    await storage.deleteChallenge(challengeId);
    res.status(204).send();
  } catch (error) {
    if (error instanceof Error && error.message.includes("not found")) {
      res.status(404).json({ error: error.message });
    } else {
      console.error("Error deleting challenge:", error);
      res.status(500).json({ error: "Failed to delete challenge" });
    }
  }
});
router9.post("/:id/join", async (req, res) => {
  try {
    const challengeId = parseInt(req.params.id);
    const { userId } = req.body;
    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }
    const userChallenge = await storage.joinChallenge(userId, challengeId);
    res.status(201).json(userChallenge);
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.includes("already joined")) {
        return res.status(400).json({ error: error.message });
      }
      if (error.message.includes("inactive or does not exist")) {
        return res.status(400).json({ error: error.message });
      }
      if (error.message.includes("User with ID")) {
        return res.status(404).json({ error: error.message });
      }
    }
    console.error("Error joining challenge:", error);
    res.status(500).json({ error: "Failed to join challenge" });
  }
});
router9.get("/user/:userId", async (req, res) => {
  try {
    const userId = parseInt(req.params.userId);
    const { status } = req.query;
    const options = {};
    if (status) options.status = status;
    const userChallenges2 = await storage.getUserChallenges(userId, options);
    res.json(userChallenges2);
  } catch (error) {
    console.error("Error fetching user challenges:", error);
    res.status(500).json({ error: "Failed to fetch user challenges" });
  }
});
router9.get("/:id/participants", async (req, res) => {
  try {
    const challengeId = parseInt(req.params.id);
    const { status } = req.query;
    const options = {};
    if (status) options.status = status;
    const participants = await storage.getChallengeParticipants(
      challengeId,
      options
    );
    res.json(participants);
  } catch (error) {
    console.error("Error fetching challenge participants:", error);
    res.status(500).json({ error: "Failed to fetch participants" });
  }
});
router9.patch("/:id/progress", async (req, res) => {
  try {
    const challengeId = parseInt(req.params.id);
    const { userId, progress } = req.body;
    if (userId === void 0 || progress === void 0) {
      return res.status(400).json({ error: "userId and progress are required" });
    }
    const updatedProgress = await storage.updateChallengeProgress(
      userId,
      challengeId,
      progress
    );
    res.json(updatedProgress);
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.includes("not found")) {
        return res.status(404).json({ error: error.message });
      }
      if (error.message.includes("not part of challenge")) {
        return res.status(400).json({ error: error.message });
      }
      if (error.message.includes("has expired")) {
        return res.status(400).json({ error: error.message });
      }
    }
    console.error("Error updating challenge progress:", error);
    res.status(500).json({ error: "Failed to update progress" });
  }
});
router9.post("/:id/claim-rewards", async (req, res) => {
  try {
    const challengeId = parseInt(req.params.id);
    const { userId } = req.body;
    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }
    const updated = await storage.claimChallengeRewards(userId, challengeId);
    res.json(updated);
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.includes("not part of challenge")) {
        return res.status(400).json({ error: error.message });
      }
      if (error.message.includes("has not completed")) {
        return res.status(400).json({ error: error.message });
      }
      if (error.message.includes("already been claimed")) {
        return res.status(400).json({ error: error.message });
      }
    }
    console.error("Error claiming challenge rewards:", error);
    res.status(500).json({ error: "Failed to claim rewards" });
  }
});
router9.post("/:id/join-by-emails", async (req, res) => {
  try {
    const challengeId = parseInt(req.params.id);
    const { emails } = req.body;
    if (!emails || !Array.isArray(emails) || emails.length === 0) {
      return res.status(400).json({
        error: "emails is required and must be a non-empty array"
      });
    }
    const adminId = req.body?.adminId;
    let filteredEmails = emails;
    const preFilteredFailed = [];
    if (adminId) {
      try {
        const admin = await storage.getUser(adminId);
        if (admin && admin.institutionId) {
          const allowed = [];
          for (const email of emails) {
            const u = await storage.getUserByEmail(email);
            if (u && u.institutionId && u.institutionId === admin.institutionId) {
              allowed.push(email);
            } else {
              preFilteredFailed.push({
                email,
                reason: "User not in same institution as admin"
              });
            }
          }
          filteredEmails = allowed;
        }
      } catch (err) {
        console.warn(
          "Failed to apply institution filter for join-by-emails",
          err
        );
      }
    }
    const { success, failed } = await storage.batchJoinChallengeByEmail(
      challengeId,
      filteredEmails
    );
    const combinedFailedDetails = [...preFilteredFailed, ...failed];
    res.status(201).json({
      total: emails.length,
      success: success.length,
      failed: combinedFailedDetails.length,
      successRecords: success,
      failedDetails: combinedFailedDetails
    });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message.includes("Challenge") && error.message.includes("not found")) {
        return res.status(404).json({ error: error.message });
      }
      if (error.message.includes("expired")) {
        return res.status(400).json({ error: error.message });
      }
    }
    console.error("Error joining challenge by emails:", error);
    res.status(500).json({ error: "Failed to join challenge by emails" });
  }
});
router9.get("/:id/check-join/:userId", async (req, res) => {
  try {
    const challengeId = parseInt(req.params.id);
    const userId = parseInt(req.params.userId);
    const isJoined = await storage.isUserInChallenge(userId, challengeId);
    res.json({ isJoined });
  } catch (error) {
    console.error("Error checking challenge membership:", error);
    res.status(500).json({ error: "Failed to check membership" });
  }
});
var challenge_default = router9;

// server/routes/notification.ts
init_storage();
init_schema();
init_db();
import { Router as Router9 } from "express";
import { eq as eq4, and as and2 } from "drizzle-orm";
var router10 = Router9();
router10.post("/", async (req, res) => {
  try {
    const body = req.body;
    const data = insertNotificationSchema.parse(body);
    const notification = await storage.createNotification(data);
    const deliveryMethods = Array.isArray(body.deliveryMethods) ? body.deliveryMethods.map((d) => String(d).toLowerCase()) : [];
    if (deliveryMethods.includes("email")) {
      const adminId = data.adminId;
      const admin = (await db.select().from(users).where(eq4(users.id, adminId)))[0];
      if (admin && admin.institutionId) {
        let audienceFilter = void 0;
        if (data.audienceType === "all") {
          audienceFilter = void 0;
        } else if (data.audienceType === "student") {
          audienceFilter = eq4(users.role, "STUDENT");
        } else if (data.audienceType === "staff") {
          audienceFilter = eq4(users.role, "STAFF");
        }
        let targets = [];
        if (audienceFilter) {
          targets = await db.select({ email: users.email }).from(users).where(
            and2(
              eq4(users.institutionId, admin.institutionId),
              audienceFilter
            )
          );
        } else {
          targets = await db.select({ email: users.email }).from(users).where(eq4(users.institutionId, admin.institutionId));
        }
        Promise.allSettled(
          targets.map(
            (t) => sendNotificationEmail(t.email, data.title, data.message)
          )
        ).then((results) => {
          const failures = results.filter((r) => r.status === "rejected");
          if (failures.length)
            console.warn(`Some notification emails failed: ${failures.length}`);
        });
      }
    }
    res.status(201).json(notification);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
router10.get("/user/:userId", async (req, res) => {
  try {
    const userId = Number(req.params.userId);
    if (isNaN(userId)) {
      return res.status(400).json({ error: "Invalid userId" });
    }
    const notifications2 = await storage.getUserNotifications(userId);
    res.json(notifications2);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
router10.post("/user/:userId/read/:notificationId", async (req, res) => {
  try {
    const userId = Number(req.params.userId);
    const notificationId = Number(req.params.notificationId);
    if (isNaN(userId) || isNaN(notificationId)) {
      return res.status(400).json({ error: "Invalid userId or notificationId" });
    }
    await storage.markNotificationAsRead(userId, notificationId);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
var notification_default = router10;

// server/routes.ts
init_db();
init_schema();
import path2 from "path";
import express2 from "express";
import { eq as eq5 } from "drizzle-orm";
async function registerRoutes(app2) {
  app2.use(
    "/uploads",
    express2.static(path2.join(process.cwd(), "uploads"), {
      setHeaders: (res, filePath) => {
        if (filePath.endsWith(".mp4")) {
          res.setHeader("Content-Type", "video/mp4");
        } else if (filePath.endsWith(".webm")) {
          res.setHeader("Content-Type", "video/webm");
        } else if (filePath.endsWith(".mov")) {
          res.setHeader("Content-Type", "video/quicktime");
        }
        res.setHeader("Cache-Control", "public, max-age=86400");
      }
    })
  );
  app2.use(leafy_default);
  app2.use("/api/eco-mirror", eco_mirror_default);
  app2.use("/api/eco-coins", eco_coins_default);
  app2.use("/api/videos", videos_default);
  app2.use(ekoverse_default);
  app2.use("/api/scope3", scope3_default);
  app2.use("/api/users", user_default);
  app2.use("/api/challenges", challenge_default);
  app2.use("/api/admin", admin_default);
  app2.use("/api/notifications", notification_default);
  app2.post("/api/send-invitation", async (req, res) => {
    try {
      const { email, type, title, id } = req.body;
      const inviteUrl = `${req.protocol}://${req.get("host")}/${type}s/${id}`;
      const success = await sendInvitationEmail(email, type, title, inviteUrl);
      if (success) {
        res.json({ message: "Invitation sent successfully" });
      } else {
        res.status(500).json({ message: "Failed to send invitation" });
      }
    } catch (error) {
      console.error("Error sending invitation:", error);
      res.status(500).json({ message: "Failed to send invitation" });
    }
  });
  app2.post("/api/contact-admin", async (req, res) => {
    try {
      const { subject, message, userEmail, userName } = req.body;
      console.log("Contact admin request received:", {
        subject,
        message,
        userEmail,
        userName
      });
      const adminUsers = await db.select({
        email: users.email,
        username: users.username,
        role: users.role
      }).from(users).where(eq5(users.role, "ADMIN"));
      console.log("Admin users found in database:", adminUsers);
      if (adminUsers.length === 0) {
        console.log("No admin users found in database");
        return res.status(404).json({ error: "No admin users found in database" });
      }
      const emailPromises = adminUsers.map((admin) => {
        const emailContent = `
          <h3>New Contact Request from ${userName || "User"}</h3>
          <p><strong>From:</strong> ${userEmail || "Unknown"}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
          <hr>
          <p><em>This message was sent through the EkoEarn platform contact system.</em></p>
        `;
        console.log(`Sending email to admin: ${admin.email}`);
        return sendEmail({
          to: admin.email,
          subject: `[EkoEarn Contact] ${subject}`,
          text: `New contact request from ${userName || "User"} (${userEmail || "Unknown"}):

${message}`,
          html: emailContent
        });
      });
      const results = await Promise.allSettled(emailPromises);
      const successCount = results.filter(
        (result) => result.status === "fulfilled"
      ).length;
      console.log(
        "Email sending results:",
        results.map((r) => ({
          status: r.status,
          reason: r.status === "rejected" ? r.reason : "success"
        }))
      );
      if (successCount > 0) {
        res.json({
          message: `Message sent successfully to ${successCount} administrator(s)`,
          sentTo: successCount,
          totalAdmins: adminUsers.length
        });
      } else {
        console.error(
          "All email sending failed:",
          results.filter((r) => r.status === "rejected").map((r) => r.reason)
        );
        res.status(500).json({ error: "Failed to send message to any administrators" });
      }
    } catch (error) {
      console.error("Error sending contact message:", error);
      res.status(500).json({ error: "Failed to send contact message" });
    }
  });
  app2.get("/api/test", (req, res) => {
    res.json({
      message: "Server is working",
      timestamp: (/* @__PURE__ */ new Date()).toISOString()
    });
  });
  app2.get("/api/debug/users", async (req, res) => {
    try {
      const allUsers = await db.select({
        id: users.id,
        email: users.email,
        username: users.username,
        role: users.role
      }).from(users);
      const adminUsers = allUsers.filter((user) => user.role === "ADMIN");
      res.json({
        totalUsers: allUsers.length,
        adminUsers,
        allUsers
      });
    } catch (error) {
      console.error("Debug users error:", error);
      res.status(500).json({ error: "Failed to fetch users" });
    }
  });
  app2.get("/api/users/:userId", async (req, res) => {
    res.json({
      id: Number(req.params.userId),
      username: "testuser",
      password: "password",
      points: 6e3,
      totalCo2Saved: 125.5,
      totalPlasticReduced: 45.2,
      totalEnergySaved: 320.8,
      totalWaterSaved: 1250
    });
  });
  app2.get("/api/actions/:userId", async (req, res) => {
    const actions2 = Array.from({ length: 7 }, (_, i) => {
      const date = /* @__PURE__ */ new Date();
      date.setDate(date.getDate() - i);
      return {
        id: i + 1,
        userId: Number(req.params.userId),
        type: Object.values(ACTION_TYPES)[i % Object.values(ACTION_TYPES).length].type,
        points: Math.floor(Math.random() * 100) + 50,
        co2Saved: Math.random() * 20 + 10,
        plasticReduced: Math.random() * 10 + 5,
        energySaved: Math.random() * 50 + 25,
        completed: true,
        completedAt: date.toISOString()
      };
    });
    res.json(actions2);
  });
  app2.post("/api/actions", async (req, res) => {
    const { userId, type, distance } = req.body;
    const actionType = ACTION_TYPES[type];
    if (!actionType) {
      return res.status(400).json({ message: "Invalid action type" });
    }
    const parsedDistance = typeof distance === "number" ? distance : parseFloat(distance || "0");
    let additionalPoints = 0;
    if (type === "CYCLING") {
      additionalPoints = Math.floor(
        parsedDistance * (actionType.type === "CYCLING" ? 0.168 : 1)
      );
    }
    const action = await storage.createAction(userId, {
      type: actionType.type,
      points: actionType.points + additionalPoints,
      co2Saved: type === "CYCLING" ? parsedDistance * (actionType.co2Saved || 0.5) : actionType.co2Saved,
      plasticReduced: actionType.plasticReduced,
      energySaved: actionType.energySaved,
      distance: type === "CYCLING" ? parsedDistance : 0
    });
    console.log(`Created ${type} action with distance: ${parsedDistance}km`);
    res.json(action);
  });
  app2.post("/api/actions/:actionId/complete", async (req, res) => {
    const actionId = Number(req.params.actionId);
    const existingAction = await storage.getAction(actionId);
    if (!existingAction) {
      return res.status(404).json({ message: "Action not found" });
    }
    if (existingAction.completed) {
      return res.status(400).json({ message: "Action already completed" });
    }
    const action = await storage.completeAction(actionId);
    const user = await storage.updateUserPoints(action.userId, action.points, {
      co2Saved: action.co2Saved,
      plasticReduced: action.plasticReduced,
      energySaved: action.energySaved
    });
    const achievements2 = await storage.getUserAchievements(action.userId);
    for (const [, achievement] of Object.entries(ACHIEVEMENT_TYPES)) {
      if (user.points >= achievement.requirement && !achievements2.find((a) => a.type === achievement.type)) {
        await storage.createAchievement(action.userId, achievement.type);
      }
    }
    res.json(action);
  });
  app2.get("/api/achievements/:userId", async (req, res) => {
    const achievements2 = await storage.getUserAchievements(
      Number(req.params.userId)
    );
    res.json(achievements2);
  });
  app2.get("/api/leaderboard", async (req, res) => {
    const leaderboard = await storage.getLeaderboard();
    res.json(leaderboard);
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express3 from "express";
import fs2 from "fs";
import path4, { dirname as dirname2 } from "path";
import { fileURLToPath as fileURLToPath2 } from "url";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import themePlugin from "@replit/vite-plugin-shadcn-theme-json";
import path3, { dirname } from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
import { fileURLToPath } from "url";
var __filename = fileURLToPath(import.meta.url);
var __dirname = dirname(__filename);
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    themePlugin(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  define: {
    "import.meta.env.VITE_STRIPE_PUBLIC_KEY": JSON.stringify(process.env.VITE_STRIPE_PUBLIC_KEY)
  },
  server: {
    allowedHosts: true,
    hmr: process.env.REPLIT_DEV_DOMAIN ? {
      protocol: "wss",
      clientPort: 443,
      host: process.env.REPLIT_DEV_DOMAIN
    } : true
  },
  resolve: {
    alias: {
      "@": path3.resolve(__dirname, "client", "src"),
      "@shared": path3.resolve(__dirname, "shared")
    }
  },
  root: path3.resolve(__dirname, "client"),
  build: {
    outDir: path3.resolve(__dirname, "dist/public"),
    emptyOutDir: true
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var __filename2 = fileURLToPath2(import.meta.url);
var __dirname2 = dirname2(__filename2);
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: {
      middlewareMode: true,
      hmr: false,
      allowedHosts: true
    },
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path4.resolve(
        __dirname2,
        "..",
        "client",
        "index.html"
      );
      let template = await fs2.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path4.resolve(__dirname2, "public");
  if (!fs2.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express3.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path4.resolve(distPath, "index.html"));
  });
}

// server/websocket.ts
import { WebSocketServer, WebSocket } from "ws";
var WebSocketManager = class {
  wss;
  connectedUsers = /* @__PURE__ */ new Map();
  constructor(server) {
    console.log("Initializing WebSocket server on path: /ws");
    this.wss = new WebSocketServer({
      server,
      path: "/ws",
      handleProtocols: (protocols, request) => {
        return protocols[0] || "";
      }
    });
    this.setupWebSocket();
  }
  setupWebSocket() {
    this.wss.on("connection", (ws2) => {
      console.log("New WebSocket connection established");
      let userId;
      ws2.on("error", (error) => {
        console.error("WebSocket error:", error);
      });
      ws2.on("message", (message) => {
        try {
          const data = JSON.parse(message.toString());
          switch (data.type) {
            case "connect":
              userId = data.userId;
              this.connectedUsers.set(userId, {
                userId,
                ws: ws2,
                communities: data.communities || [],
                challenges: data.challenges || []
              });
              this.broadcastOnlineStatus();
              console.log(`User ${userId} connected`);
              break;
            case "message":
              this.handleDirectMessage(data);
              break;
            case "typing":
              this.broadcastTypingStatus(data);
              break;
            default:
              console.log(`Unknown message type: ${data.type}`);
          }
        } catch (error) {
          console.error("WebSocket message error:", error);
        }
      });
      ws2.on("close", () => {
        if (userId) {
          console.log(`User ${userId} disconnected`);
          this.connectedUsers.delete(userId);
          this.broadcastOnlineStatus();
        }
      });
      ws2.send(JSON.stringify({
        type: "connection_status",
        status: "connected",
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      }));
    });
    this.wss.on("error", (error) => {
      console.error("WebSocket server error:", error);
    });
  }
  handleDirectMessage(data) {
    const targetUser = this.connectedUsers.get(data.to);
    if (targetUser && targetUser.ws.readyState === WebSocket.OPEN) {
      targetUser.ws.send(JSON.stringify({
        type: "message",
        from: data.from,
        content: data.content,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      }));
    }
  }
  broadcastTypingStatus(data) {
    const targetUser = this.connectedUsers.get(data.to);
    if (targetUser && targetUser.ws.readyState === WebSocket.OPEN) {
      targetUser.ws.send(JSON.stringify({
        type: "typing",
        from: data.from,
        isTyping: data.isTyping
      }));
    }
  }
  broadcastOnlineStatus() {
    const onlineUsers = Array.from(this.connectedUsers.keys());
    this.broadcastToAll({
      type: "onlineStatus",
      users: onlineUsers
    });
  }
  broadcastToAll(message) {
    this.wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(message));
      }
    });
  }
  canMessage(fromUserId, toUserId) {
    const fromUser = this.connectedUsers.get(fromUserId);
    const toUser = this.connectedUsers.get(toUserId);
    if (!fromUser || !toUser) return false;
    const sharedCommunities = fromUser.communities.filter(
      (c) => toUser.communities.includes(c)
    );
    const sharedChallenges = fromUser.challenges.filter(
      (c) => toUser.challenges.includes(c)
    );
    return sharedCommunities.length > 0 || sharedChallenges.length > 0;
  }
};
function setupWebSocket(server) {
  console.log("Setting up WebSocket server");
  return new WebSocketManager(server);
}

// server/routes/auth.ts
init_db();
init_schema();
import { Router as Router10 } from "express";
import bcrypt from "bcryptjs";
import { eq as eq8 } from "drizzle-orm";

// server/utils/password.ts
function validatePasswordComplexity(pw) {
  if (!pw || pw.length < 8) return false;
  const hasLetter = /[A-Za-z]/.test(pw);
  const hasNumber = /[0-9]/.test(pw);
  const hasSymbol = /[^A-Za-z0-9]/.test(pw);
  return hasLetter && hasNumber && hasSymbol;
}

// server/services/authService.ts
init_db();
init_schema();
import { eq as eq6 } from "drizzle-orm";
import { addMinutes, isAfter } from "date-fns";
async function checkLockout(u) {
  if (u.lockUntil && isAfter(/* @__PURE__ */ new Date(), u.lockUntil) === false) {
    const mins = Math.ceil((u.lockUntil.getTime() - Date.now()) / 6e4);
    const err = new Error(`Account locked. Try again in ${mins} minutes.`);
    err.status = 423;
    throw err;
  }
}
async function onAuthFailure(userId, email) {
  const u = (await db.select().from(users).where(eq6(users.id, userId)))[0];
  const attempts = (u?.failedAttempts ?? 0) + 1;
  let lockUntil = u.lockUntil ?? null;
  if (attempts >= 5) {
    lockUntil = addMinutes(/* @__PURE__ */ new Date(), 30);
    await sendAccountLockoutEmail(email, 30);
  }
  await db.update(users).set({ failedAttempts: attempts, lockUntil }).where(eq6(users.id, userId));
}
async function onAuthSuccess(userId) {
  const u = (await db.select().from(users).where(eq6(users.id, userId)))[0];
  const wasLocked = u?.lockUntil && isAfter(/* @__PURE__ */ new Date(), u.lockUntil) === false;
  await db.update(users).set({ failedAttempts: 0, lockUntil: null }).where(eq6(users.id, userId));
  if (wasLocked) {
    await sendAccountUnlockEmail(u.email);
  }
}
async function checkAndUnlockAccount(userId) {
  const u = (await db.select().from(users).where(eq6(users.id, userId)))[0];
  if (u?.lockUntil && isAfter(/* @__PURE__ */ new Date(), u.lockUntil)) {
    await db.update(users).set({ failedAttempts: 0, lockUntil: null }).where(eq6(users.id, userId));
    await sendAccountUnlockEmail(u.email);
    return true;
  }
  return false;
}
function getFailedAttemptsWarning(attempts) {
  if (attempts >= 3 && attempts < 5) {
    return `Warning: You have failed to log in ${attempts} times. Your account will be locked for 30 minutes after 5 failed attempts.`;
  }
  return null;
}

// server/utils/username.ts
init_db();
init_schema();
import { eq as eq7 } from "drizzle-orm";
async function generateUniqueUsername(email) {
  const baseRaw = email.split("@")[0] || "user";
  const base = baseRaw.toLowerCase().replace(/[^a-z0-9._-]/g, "");
  const seed = base.length >= 3 ? base.slice(0, 30) : `user${Math.floor(Math.random() * 1e3)}`;
  let candidate = seed;
  let i = 0;
  while (i < 1e4) {
    const found = await db.select({ id: users.id }).from(users).where(eq7(users.username, candidate));
    if (found.length === 0) return candidate;
    i += 1;
    candidate = `${seed}-${i}`;
    if (candidate.length > 64) candidate = `${seed.slice(0, 64 - `-${i}`.length)}-${i}`;
  }
  return `${seed}-${Date.now()}`;
}

// server/routes/auth.ts
import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import crypto from "node:crypto";
import rateLimit from "express-rate-limit";
var OAUTH_STATE_SECRET = process.env.JWT_SECRET || process.env.COOKIE_SECRET || "dev_oauth_secret";
function extractEmailDomain(email) {
  const parts = email.split("@");
  if (parts.length !== 2) {
    return "";
  }
  return parts[1].toLowerCase();
}
async function findInstitutionByEmailDomain(email) {
  const domain = extractEmailDomain(email);
  if (!domain) {
    return null;
  }
  try {
    const allInstitutions = await db.select().from(institutions).where(eq8(institutions.autoEnrollEnabled, true));
    for (const institution of allInstitutions) {
      if (!institution.emailDomains || institution.emailDomains.length === 0) {
        continue;
      }
      for (const institutionDomain of institution.emailDomains) {
        const normalizedInstitutionDomain = institutionDomain.toLowerCase();
        if (domain === normalizedInstitutionDomain) {
          console.log(`\u2713 Exact domain match: ${domain} \u2192 ${institution.name}`);
          return institution;
        }
        if (domain.endsWith(`.${normalizedInstitutionDomain}`)) {
          console.log(`\u2713 Subdomain match: ${domain} \u2192 ${normalizedInstitutionDomain} \u2192 ${institution.name}`);
          return institution;
        }
      }
    }
    console.log(`\u2717 No institution match found for domain: ${domain}`);
    return null;
  } catch (error) {
    console.error("Error finding institution by email domain:", error);
    return null;
  }
}
function generateOAuthState() {
  const timestamp2 = Date.now().toString();
  const random = crypto.randomBytes(16).toString("hex");
  const payload = `${timestamp2}.${random}`;
  const signature = crypto.createHmac("sha256", OAUTH_STATE_SECRET).update(payload).digest("hex");
  return `${payload}.${signature}`;
}
function verifyOAuthState(state) {
  try {
    const parts = state.split(".");
    if (parts.length !== 3) return false;
    const [timestamp2, random, receivedSignature] = parts;
    const payload = `${timestamp2}.${random}`;
    const expectedSignature = crypto.createHmac("sha256", OAUTH_STATE_SECRET).update(payload).digest("hex");
    if (receivedSignature !== expectedSignature) {
      console.error("\u274C OAuth state signature mismatch");
      return false;
    }
    const stateAge = Date.now() - parseInt(timestamp2);
    const MAX_AGE = 10 * 60 * 1e3;
    if (stateAge > MAX_AGE) {
      console.error("\u274C OAuth state expired");
      return false;
    }
    return true;
  } catch (error) {
    console.error("\u274C Error verifying OAuth state:", error);
    return false;
  }
}
var router11 = Router10();
var IS_PROD = process.env.NODE_ENV === "production";
var authLimiter = rateLimit({
  windowMs: 15 * 60 * 1e3,
  // 15 minutes
  max: 5,
  // Limit each IP to 5 attempts per windowMs
  message: "Too many authentication attempts, please try again after 15 minutes.",
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true
  // Don't count successful requests
});
var oauthLimiter = rateLimit({
  windowMs: 15 * 60 * 1e3,
  max: 10,
  message: "Too many OAuth attempts, please try again later.",
  standardHeaders: true,
  legacyHeaders: false
});
var getBaseUrl = () => {
  if (IS_PROD) {
    return process.env.BASE_URL || "https://your-domain.com";
  }
  const replitDomain = process.env.REPLIT_DEV_DOMAIN;
  if (replitDomain) {
    return `https://${replitDomain}`;
  }
  return process.env.SERVER_ORIGIN || "http://localhost:5000";
};
var getFrontendUrl = () => {
  if (IS_PROD) {
    return process.env.CLIENT_ORIGIN || "https://your-frontend-domain.com";
  }
  const replitDomain = process.env.REPLIT_DEV_DOMAIN;
  if (replitDomain) {
    return `https://${replitDomain}`;
  }
  return process.env.CLIENT_ORIGIN || "http://localhost:5000";
};
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: `${getBaseUrl()}/api/auth/sso/google/callback`
}, async (accessToken, refreshToken, profile, done) => {
  try {
    console.log("\u{1F50D} Google OAuth callback received");
    const email = profile.emails?.[0]?.value;
    if (!email) {
      console.error("\u274C No email found in Google profile");
      return done(new Error("No email found in Google profile"), false);
    }
    let user = await db.select().from(users).where(eq8(users.email, email)).limit(1);
    if (user.length === 0) {
      console.log("\u{1F464} Creating new user for Google SSO");
      const username = await generateUniqueUsername(email);
      const defaultPassword = "Abcde1!";
      const dummyHash = await bcrypt.hash(defaultPassword, 12);
      const matchingInstitution = await findInstitutionByEmailDomain(email);
      if (matchingInstitution) {
        console.log(`\u{1F3EB} Auto-enrolling user to institution: ${matchingInstitution.name}`);
      }
      const [newUser] = await db.insert(users).values({
        email,
        username,
        passwordHash: dummyHash,
        statusActive: true,
        institutionId: matchingInstitution?.id ?? null,
        institutionType: matchingInstitution?.type ?? null
      }).returning();
      user = [newUser];
      console.log(`\u2705 New user created: ${email}`);
    } else {
      if (!user[0].statusActive) {
        console.log("\u26A0\uFE0F User account is inactive");
        return done(new Error("Account is inactive"), false);
      }
      await checkAndUnlockAccount(user[0].id);
      if (!user[0].institutionId) {
        const matchingInstitution = await findInstitutionByEmailDomain(email);
        if (matchingInstitution) {
          console.log(`\u{1F3EB} Updating existing user with institution: ${matchingInstitution.name}`);
          const [updatedUser] = await db.update(users).set({
            institutionId: matchingInstitution.id,
            institutionType: matchingInstitution.type
          }).where(eq8(users.id, user[0].id)).returning();
          user = [updatedUser];
          console.log(`\u2705 User institution updated: ${email}`);
        }
      }
    }
    return done(null, user[0]);
  } catch (error) {
    console.error("\u274C Google OAuth strategy error:", error);
    return done(error, false);
  }
}));
passport.serializeUser((user, done) => {
  done(null, user.id);
});
passport.deserializeUser(async (id, done) => {
  try {
    const userId = parseInt(id);
    const user = await db.select().from(users).where(eq8(users.id, userId)).limit(1);
    if (user.length === 0) {
      return done(null, null);
    }
    done(null, user[0]);
  } catch (error) {
    console.error("\u274C Error during user deserialization:", error);
    done(error, null);
  }
});
router11.post("/register", authLimiter, async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({
      error: "Email and password are required",
      code: "MISSING_FIELDS"
    });
  }
  if (!validatePasswordComplexity(password)) {
    return res.status(400).json({
      error: "Password too weak",
      code: "WEAK_PASSWORD"
    });
  }
  try {
    const existingUser = await db.select().from(users).where(eq8(users.email, email)).limit(1);
    if (existingUser.length > 0) {
      return res.status(409).json({
        error: "Email already exists",
        code: "DUPLICATE_EMAIL"
      });
    }
    const hash = await bcrypt.hash(password, 12);
    const username = await generateUniqueUsername(email);
    const [u] = await db.insert(users).values({
      email,
      username,
      passwordHash: hash,
      statusActive: true,
      institutionId: null,
      // Always null for email+password registration
      institutionType: null
      // Always null for email+password registration
    }).returning();
    const token = signSession({ sub: u.id, email: u.email }, 7 * 24 * 60 * 60 * 1e3);
    res.cookie("session", token, {
      httpOnly: true,
      secure: IS_PROD,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1e3,
      path: "/",
      domain: void 0
    });
    res.json({
      ok: true,
      user: { id: u.id, email: u.email }
    });
  } catch (error) {
    console.error("Registration error:", error);
    if (error.code === "23505" || // PostgreSQL unique violation
    error.code === "SQLITE_CONSTRAINT_UNIQUE" || // SQLite unique violation
    error.message?.includes("UNIQUE constraint failed") || error.message?.includes("duplicate key value")) {
      return res.status(409).json({
        error: "Email already exists",
        code: "DUPLICATE_EMAIL"
      });
    }
    res.status(500).json({
      error: "Internal server error",
      code: "SERVER_ERROR"
    });
  }
});
router11.post("/login", authLimiter, async (req, res) => {
  const { email, password, remember } = req.body;
  if (!email || !password) {
    return res.status(400).json({
      error: "Email and password are required",
      code: "MISSING_FIELDS"
    });
  }
  try {
    const u = (await db.select().from(users).where(eq8(users.email, email)))[0];
    if (!u) {
      return res.status(404).json({
        error: "Account not found. Please sign up first.",
        code: "USER_NOT_FOUND"
      });
    }
    if (!u.passwordHash) {
      return res.status(401).json({
        error: "Invalid credentials",
        code: "INVALID_CREDENTIALS"
      });
    }
    if (!u.statusActive) {
      return res.status(401).json({
        error: "Account is inactive",
        code: "ACCOUNT_INACTIVE"
      });
    }
    await checkAndUnlockAccount(u.id);
    const refreshedUser = (await db.select().from(users).where(eq8(users.id, u.id)))[0];
    await checkLockout(refreshedUser);
    const ok = await bcrypt.compare(password, u.passwordHash);
    if (!ok) {
      await onAuthFailure(u.id, email);
      const updatedUser = (await db.select().from(users).where(eq8(users.id, u.id)))[0];
      if (updatedUser?.lockUntil && /* @__PURE__ */ new Date() < updatedUser.lockUntil) {
        const remainingMinutes = Math.ceil((updatedUser.lockUntil.getTime() - Date.now()) / 6e4);
        return res.status(423).json({
          error: "Account temporarily locked",
          code: "ACCOUNT_LOCKED",
          warning: `Your account is locked due to multiple failed login attempts. Please try again in ${remainingMinutes} minutes.`
        });
      }
      const warning = getFailedAttemptsWarning(updatedUser?.failedAttempts || 0);
      return res.status(401).json({
        error: "Invalid credentials",
        code: "INVALID_CREDENTIALS",
        warning
      });
    }
    await onAuthSuccess(u.id);
    const maxAgeMs = remember ? 1e3 * 60 * 60 * 24 * 7 : 1e3 * 60 * 60 * 2;
    const token = signSession({ sub: u.id, email: u.email }, maxAgeMs);
    res.cookie("session", token, {
      httpOnly: true,
      secure: IS_PROD,
      sameSite: "lax",
      maxAge: maxAgeMs,
      path: "/",
      domain: void 0
    });
    const inst = u.institutionId ? (await db.select().from(institutions).where(eq8(institutions.id, u.institutionId)))[0] : null;
    res.json({
      ok: true,
      user: {
        id: u.id,
        email: u.email,
        username: u.username,
        role: u.role,
        institutionType: u.institutionType ?? inst?.type ?? null,
        institutionId: u.institutionId ?? null,
        institutionName: inst?.name ?? null
      }
    });
  } catch (error) {
    console.error("Login error:", error);
    if (error.message?.includes("locked") || error.message?.includes("lockout")) {
      const minsMatch = error.message.match(/(\d+) minutes/);
      const remainingMinutes = minsMatch ? parseInt(minsMatch[1]) : 30;
      return res.status(423).json({
        error: "Account temporarily locked",
        code: "ACCOUNT_LOCKED",
        warning: `Your account is locked due to multiple failed login attempts. Please try again in ${remainingMinutes} minutes.`
      });
    }
    res.status(500).json({
      error: "Internal server error",
      code: "SERVER_ERROR"
    });
  }
});
router11.get("/me", async (req, res) => {
  const t = req.cookies?.session;
  if (!t) {
    return res.status(401).json({
      error: "No session token",
      code: "NO_TOKEN"
    });
  }
  try {
    const p = verifySession(t);
    const userId = parseInt(p.sub);
    const u = (await db.select().from(users).where(eq8(users.id, userId)))[0];
    if (!u || !u.statusActive) {
      return res.status(401).json({
        error: "User not found or inactive",
        code: "USER_NOT_FOUND"
      });
    }
    const inst = u.institutionId ? (await db.select().from(institutions).where(eq8(institutions.id, u.institutionId)))[0] : null;
    res.json({
      id: u.id,
      email: u.email,
      username: u.username,
      role: u.role,
      institutionType: u.institutionType ?? inst?.type ?? null,
      institutionId: u.institutionId ?? null,
      institutionName: inst?.name ?? null
    });
  } catch (error) {
    console.error("Session verification error:", error);
    res.status(401).json({
      error: "Invalid session",
      code: "INVALID_SESSION"
    });
  }
});
router11.get("/sso/google", oauthLimiter, (req, res, next) => {
  console.log("\u{1F680} Initiating Google OAuth flow");
  console.log("\u{1F527} Google Client ID configured:", !!process.env.GOOGLE_CLIENT_ID);
  console.log("\u{1F527} Google Client Secret configured:", !!process.env.GOOGLE_CLIENT_SECRET);
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
    console.error("\u274C Google OAuth credentials not configured");
    return res.status(500).json({
      error: "Google OAuth not configured",
      code: "OAUTH_CONFIG_ERROR"
    });
  }
  const state = generateOAuthState();
  console.log("\u{1F50D} Generated signed OAuth state:", state.substring(0, 20) + "...");
  passport.authenticate("google", {
    scope: ["profile", "email"],
    accessType: "offline",
    prompt: "consent",
    state
    // Pass signed state parameter to OAuth provider
  })(req, res, next);
});
router11.get(
  "/sso/google/callback",
  passport.authenticate("google", {
    failureRedirect: `${getFrontendUrl()}/login?error=google_auth_failed`,
    failureMessage: true
  }),
  async (req, res) => {
    try {
      console.log("\u2705 Google OAuth callback successful");
      const receivedState = req.query.state;
      console.log("\u{1F50D} Received state:", receivedState?.substring(0, 20) + "...");
      if (!receivedState) {
        console.error("\u274C No OAuth state received");
        return res.redirect(`${getFrontendUrl()}/login?error=missing_state`);
      }
      const isValidState = verifyOAuthState(receivedState);
      if (!isValidState) {
        console.error("\u274C OAuth state verification failed - potential CSRF attack or expired state");
        console.error("  Received state:", receivedState);
        return res.redirect(`${getFrontendUrl()}/login?error=invalid_state`);
      }
      console.log("\u2705 State signature and timestamp verified successfully");
      const user = req.user;
      if (!user) {
        console.error("\u274C No user found after Google authentication");
        return res.redirect(`${getFrontendUrl()}/login?error=no_user_data`);
      }
      console.log("\u2705 User authenticated:", user.email);
      const token = signSession(
        { sub: user.id, email: user.email },
        7 * 24 * 60 * 60 * 1e3
        // 7 days
      );
      res.cookie("session", token, {
        httpOnly: true,
        secure: IS_PROD,
        // Use environment-based secure flag
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1e3,
        path: "/"
      });
      const inst = user.institutionId ? (await db.select().from(institutions).where(eq8(institutions.id, user.institutionId)))[0] : null;
      const institutionType2 = user.institutionType ?? inst?.type ?? null;
      let dashboardPath = "/dashboard";
      if (institutionType2 === "GOVERNMENT") {
        dashboardPath = "/gov-dashboard";
      } else if (institutionType2 === "UNIVERSITY") {
        dashboardPath = "/edu-dashboard";
      } else if (institutionType2 === "COMPANY") {
        dashboardPath = "/bus-dashboard";
      } else if (institutionType2 === "NGO") {
        dashboardPath = "/indv-dashboard";
      }
      res.redirect(`${getFrontendUrl()}${dashboardPath}?token=${encodeURIComponent(token)}`);
    } catch (error) {
      console.error("\u274C Google OAuth callback error:", error);
      res.redirect(`${getFrontendUrl()}/login?error=callback_error`);
    }
  }
);
router11.post("/logout", async (req, res) => {
  try {
    res.clearCookie("session", {
      path: "/",
      httpOnly: true,
      secure: IS_PROD,
      sameSite: "lax"
    });
    if (req.session && req.session.destroy) {
      req.session.destroy((err) => {
        if (err) {
          console.error("Session destruction error:", err);
        }
      });
    }
    res.json({ ok: true });
  } catch (error) {
    console.error("Logout error:", error);
    res.status(500).json({
      error: "Logout failed",
      code: "LOGOUT_ERROR"
    });
  }
});
router11.get("/config", (req, res) => {
  if (!IS_PROD) {
    res.json({
      googleConfigured: !!process.env.GOOGLE_CLIENT_ID && !!process.env.GOOGLE_CLIENT_SECRET,
      environment: process.env.NODE_ENV,
      baseUrl: getBaseUrl(),
      frontendUrl: getFrontendUrl(),
      callbackUrl: `${getBaseUrl()}/api/auth/sso/google/callback`
    });
  } else {
    res.status(404).end();
  }
});
router11.get("/lockout-status/:email", async (req, res) => {
  const { email } = req.params;
  if (!email) {
    return res.status(400).json({
      error: "Email is required",
      code: "MISSING_EMAIL"
    });
  }
  try {
    const u = (await db.select().from(users).where(eq8(users.email, email)))[0];
    if (!u) {
      return res.status(404).json({
        error: "User not found",
        code: "USER_NOT_FOUND"
      });
    }
    const isLocked = u.lockUntil && /* @__PURE__ */ new Date() < u.lockUntil;
    const remainingMinutes = isLocked ? Math.ceil((u.lockUntil.getTime() - Date.now()) / 6e4) : 0;
    res.json({
      isLocked,
      failedAttempts: u.failedAttempts,
      lockUntil: u.lockUntil,
      remainingMinutes: isLocked ? remainingMinutes : 0
    });
  } catch (error) {
    console.error("Lockout status check error:", error);
    res.status(500).json({
      error: "Internal server error",
      code: "SERVER_ERROR"
    });
  }
});
router11.get("/check-default-password", async (req, res) => {
  try {
    const t = req.cookies?.session;
    if (!t) {
      return res.status(401).json({
        error: "Not authenticated",
        code: "NO_TOKEN"
      });
    }
    const p = verifySession(t);
    const userId = parseInt(p.sub);
    const u = (await db.select().from(users).where(eq8(users.id, userId)))[0];
    if (!u || !u.statusActive) {
      return res.status(401).json({
        error: "User not found or inactive",
        code: "USER_NOT_FOUND"
      });
    }
    if (!u.passwordHash) {
      return res.json({ hasDefaultPassword: false });
    }
    const defaultPassword = "Abcde1!";
    const isDefaultPassword = await bcrypt.compare(defaultPassword, u.passwordHash);
    res.json({ hasDefaultPassword: isDefaultPassword });
  } catch (error) {
    console.error("Check default password error:", error);
    res.status(500).json({
      error: "Internal server error",
      code: "SERVER_ERROR"
    });
  }
});
router11.post("/demo-login", async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({
      error: "Email is required",
      code: "MISSING_EMAIL"
    });
  }
  try {
    const demoEmails = [
      "demo.individual@ekolearn.com",
      "demo.business@ekolearn.com",
      "demo.government@ekolearn.com",
      "demo.university@ekolearn.com"
    ];
    if (!demoEmails.includes(email)) {
      return res.status(400).json({
        error: "Invalid demo user email",
        code: "INVALID_DEMO_EMAIL"
      });
    }
    const u = (await db.select().from(users).where(eq8(users.email, email)))[0];
    if (!u) {
      return res.status(404).json({
        error: "Demo user not found",
        code: "DEMO_USER_NOT_FOUND"
      });
    }
    if (!u.statusActive) {
      return res.status(401).json({
        error: "Demo user account is inactive",
        code: "DEMO_ACCOUNT_INACTIVE"
      });
    }
    const maxAgeMs = 7 * 24 * 60 * 60 * 1e3;
    const token = signSession({ sub: u.id, email: u.email }, maxAgeMs);
    res.cookie("session", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: maxAgeMs,
      path: "/"
    });
    const inst = u.institutionId ? (await db.select().from(institutions).where(eq8(institutions.id, u.institutionId)))[0] : null;
    res.json({
      ok: true,
      user: {
        id: u.id,
        email: u.email,
        username: u.username,
        role: u.role,
        institutionType: u.institutionType ?? inst?.type ?? null,
        institutionId: u.institutionId ?? null
      }
    });
  } catch (error) {
    console.error("Demo login error:", error);
    res.status(500).json({
      error: "Demo login failed",
      code: "DEMO_LOGIN_ERROR"
    });
  }
});
router11.post("/set-password", authLimiter, async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    return res.status(400).json({
      error: "Current password and new password are required",
      code: "MISSING_FIELDS"
    });
  }
  if (!validatePasswordComplexity(newPassword)) {
    return res.status(400).json({
      error: "New password does not meet complexity requirements",
      code: "WEAK_PASSWORD"
    });
  }
  try {
    const t = req.cookies?.session;
    if (!t) {
      return res.status(401).json({
        error: "Not authenticated",
        code: "NO_TOKEN"
      });
    }
    const p = verifySession(t);
    const userId = parseInt(p.sub);
    const u = (await db.select().from(users).where(eq8(users.id, userId)))[0];
    if (!u || !u.statusActive) {
      return res.status(401).json({
        error: "User not found or inactive",
        code: "USER_NOT_FOUND"
      });
    }
    if (!u.passwordHash) {
      return res.status(400).json({
        error: "This account uses SSO and cannot set a password",
        code: "SSO_ACCOUNT"
      });
    }
    const ok = await bcrypt.compare(currentPassword, u.passwordHash);
    if (!ok) {
      return res.status(401).json({
        error: "Current password is incorrect",
        code: "INVALID_PASSWORD"
      });
    }
    const newHash = await bcrypt.hash(newPassword, 12);
    await db.update(users).set({ passwordHash: newHash }).where(eq8(users.id, userId));
    console.log(`\u2705 Password updated for user: ${u.email}`);
    res.json({
      ok: true,
      message: "Password updated successfully"
    });
  } catch (error) {
    console.error("Set password error:", error);
    if (error.message?.includes("Invalid") || error.message?.includes("token")) {
      return res.status(401).json({
        error: "Invalid session",
        code: "INVALID_SESSION"
      });
    }
    res.status(500).json({
      error: "Internal server error",
      code: "SERVER_ERROR"
    });
  }
});
var auth_default = router11;

// server/routes/password.ts
init_db();
init_schema();
import { Router as Router11 } from "express";
import crypto2 from "crypto";
import bcrypt2 from "bcryptjs";
import { eq as eq9, and as and4 } from "drizzle-orm";
var router12 = Router11();
router12.post("/forgot", async (req, res) => {
  const { email } = req.body;
  const u = (await db.select().from(users).where(eq9(users.email, email)))[0];
  if (!u) return res.json({ ok: true });
  const raw = crypto2.randomBytes(32).toString("hex");
  const hash = crypto2.createHash("sha256").update(raw).digest("hex");
  const expiresAt = new Date(Date.now() + 60 * 60 * 1e3);
  await db.insert(passwordResetTokens).values({ userId: u.id, tokenHash: hash, expiresAt });
  const link = `${process.env.CLIENT_ORIGIN}/reset?token=${raw}`;
  await sendResetEmail(email, `Reset your password: ${link}`);
  res.json({ ok: true });
});
router12.post("/reset", async (req, res) => {
  const { token, password } = req.body;
  if (!validatePasswordComplexity(password)) return res.status(400).json({ error: "Weak password" });
  const hash = crypto2.createHash("sha256").update(token).digest("hex");
  const now = /* @__PURE__ */ new Date();
  const t = (await db.select().from(passwordResetTokens).where(and4(eq9(passwordResetTokens.tokenHash, hash), eq9(passwordResetTokens.used, false))))[0];
  if (!t || t.expiresAt < now) return res.status(400).json({ error: "Invalid or expired token" });
  const pwHash = await bcrypt2.hash(password, 12);
  await db.update(users).set({ passwordHash: pwHash }).where(eq9(users.id, t.userId));
  await db.update(passwordResetTokens).set({ used: true }).where(eq9(passwordResetTokens.id, t.id));
  res.json({ ok: true });
});
var password_default = router12;

// server/routes/saml.ts
init_db();
init_schema();
import { Router as Router12 } from "express";
import { eq as eq10 } from "drizzle-orm";
import bcrypt3 from "bcryptjs";
import crypto3 from "node:crypto";
var router13 = Router12();
router13.get("/:instId/metadata", async (req, res) => {
});
router13.get("/:instId/login", async (req, res) => {
  const instId = req.params.instId;
  const inst = (await db.select().from(institutions).where(eq10(institutions.id, instId)))[0];
  if (!inst) return res.status(404).send("Institution not found");
  if (!inst.ssoEnabled) return res.status(403).send("SSO disabled");
  return res.status(501).send("SSO login not implemented");
});
router13.post("/:instId/acs", async (req, res) => {
  const instId = req.params.instId;
  const inst = (await db.select().from(institutions).where(eq10(institutions.id, instId)))[0];
  if (!inst || !inst.ssoEnabled) return res.status(403).send("SSO disabled");
  const email = "extracted@example.edu";
  const roleHint = "STUDENT";
  const dummyHash = await bcrypt3.hash(crypto3.randomUUID(), 12);
  const fallbackUsername = email.split("@")[0];
  const [u] = await db.insert(users).values({
    email,
    username: fallbackUsername,
    passwordHash: dummyHash,
    institutionId: inst.id,
    institutionType: inst.type,
    ...roleHint ? { role: roleHint } : {}
  }).onConflictDoUpdate({
    target: users.email,
    set: {
      institutionId: inst.id,
      institutionType: inst.type,
      ...roleHint ? { role: roleHint } : {}
    }
  }).returning();
  const token = signSession(
    { sub: u.id, email: u.email },
    1e3 * 60 * 60 * 24 * 7
  );
  res.cookie("session", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 1e3 * 60 * 60 * 24 * 7,
    path: "/"
  });
  res.redirect(`${process.env.CLIENT_ORIGIN}/dashboard`);
});
var saml_default = router13;

// server/db/ensureSchema.ts
import { neon } from "@neondatabase/serverless";
async function ensureAuthSchema() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is missing");
  }
  const masked = (process.env.DATABASE_URL || "").replace(/:.+@/, "://****:****@");
  console.log("[DB] ensureAuthSchema on", masked);
  const sql4 = neon(process.env.DATABASE_URL);
  try {
    await sql4`CREATE EXTENSION IF NOT EXISTS pgcrypto;`;
  } catch (e) {
    console.warn("[DB] pgcrypto extension not created (ignored):", e.message);
  }
  await sql4`
    DO $$
    BEGIN
      IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname='user_role') THEN
        CREATE TYPE user_role AS ENUM ('ADMIN','STAFF','STUDENT','CITIZEN','UNASSIGNED');
      END IF;
      IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname='institution_type') THEN
        CREATE TYPE institution_type AS ENUM ('GOVERNMENT','UNIVERSITY','COMPANY','NGO');
      END IF;
    END$$;
  `;
  const userReg = await sql4`SELECT to_regclass('public.users') AS oid;`;
  const usersExists = userReg?.[0]?.oid !== null;
  if (!usersExists) {
    console.warn("[DB] table public.users not found \u2014 skip adding columns. (If your user table name differs, adjust ensureSchema.ts)");
  } else {
    await sql4`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name='users' AND column_name='password_hash'
        ) THEN
          ALTER TABLE users ADD COLUMN password_hash varchar(255);
        END IF;

        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name='users' AND column_name='role'
        ) THEN
          ALTER TABLE users ADD COLUMN role user_role NOT NULL DEFAULT 'UNASSIGNED';
        END IF;

        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name='users' AND column_name='institution_id'
        ) THEN
          ALTER TABLE users ADD COLUMN institution_id uuid;
        END IF;

        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name='users' AND column_name='institution_type'
        ) THEN
          ALTER TABLE users ADD COLUMN institution_type institution_type;
        END IF;

        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name='users' AND column_name='status_active'
        ) THEN
          ALTER TABLE users ADD COLUMN status_active boolean NOT NULL DEFAULT true;
        END IF;

        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name='users' AND column_name='failed_attempts'
        ) THEN
          ALTER TABLE users ADD COLUMN failed_attempts integer NOT NULL DEFAULT 0;
        END IF;

        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name='users' AND column_name='lock_until'
        ) THEN
          ALTER TABLE users ADD COLUMN lock_until timestamptz;
        END IF;

        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name='users' AND column_name='created_at'
        ) THEN
          ALTER TABLE users ADD COLUMN created_at timestamptz DEFAULT now();
        END IF;

        IF NOT EXISTS (
          SELECT 1 FROM information_schema.columns
          WHERE table_name='users' AND column_name='updated_at'
        ) THEN
          ALTER TABLE users ADD COLUMN updated_at timestamptz DEFAULT now();
        END IF;
      END$$;
    `;
    await sql4`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM information_schema.table_constraints
          WHERE table_name='users'
            AND constraint_name='users_institution_fk'
            AND constraint_type='FOREIGN KEY'
        ) THEN
          BEGIN
            ALTER TABLE users
              ADD CONSTRAINT users_institution_fk
              FOREIGN KEY (institution_id) REFERENCES institutions(id) ON DELETE SET NULL;
          EXCEPTION WHEN undefined_table THEN
            NULL;
          END;
        END IF;
      END$$;
    `;
    await sql4`CREATE INDEX IF NOT EXISTS idx_users_institution ON users(institution_id);`;
  }
  await sql4`
    CREATE TABLE IF NOT EXISTS institutions (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      name varchar(255) NOT NULL,
      type institution_type NOT NULL,
      saml_entity_id varchar(512),
      saml_sso_url varchar(1024),
      saml_cert text,
      sso_enabled boolean NOT NULL DEFAULT false
    );
  `;
  await sql4`CREATE INDEX IF NOT EXISTS idx_institutions_sso_enabled ON institutions(sso_enabled);`;
  if (usersExists) {
    await sql4`
      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1 FROM information_schema.table_constraints
          WHERE table_name='users'
            AND constraint_name='users_institution_fk'
            AND constraint_type='FOREIGN KEY'
        ) THEN
          ALTER TABLE users
            ADD CONSTRAINT users_institution_fk
            FOREIGN KEY (institution_id) REFERENCES institutions(id) ON DELETE SET NULL;
        END IF;
      END$$;
    `;
  }
  await sql4`
    CREATE TABLE IF NOT EXISTS admin_audit_logs (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      admin_id uuid NOT NULL,
      action varchar(128) NOT NULL,
      target_user_id uuid,
      details jsonb,
      created_at timestamptz DEFAULT now()
    );
  `;
  await sql4`
    CREATE TABLE IF NOT EXISTS password_reset_tokens (
      id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id uuid NOT NULL,
      token_hash varchar(255) NOT NULL,
      expires_at timestamptz NOT NULL,
      used boolean NOT NULL DEFAULT false,
      created_at timestamptz DEFAULT now()
    );
  `;
  await sql4`CREATE INDEX IF NOT EXISTS idx_prt_user ON password_reset_tokens(user_id);`;
  await sql4`CREATE INDEX IF NOT EXISTS idx_prt_expires ON password_reset_tokens(expires_at);`;
  console.log("[DB] ensureAuthSchema done");
}

// server/index.ts
var app = express4();
var IS_PROD2 = process.env.NODE_ENV === "production";
app.use(helmet({
  // Content Security Policy
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      // Allow inline scripts for Vite in dev
      styleSrc: ["'self'", "'unsafe-inline'"],
      // Allow inline styles
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"],
      fontSrc: ["'self'"],
      objectSrc: ["'none'"],
      mediaSrc: ["'self'"],
      frameSrc: ["'none'"]
    }
  },
  // Strict Transport Security (HSTS) - only in production
  hsts: IS_PROD2 ? {
    maxAge: 31536e3,
    // 1 year in seconds
    includeSubDomains: true,
    preload: true
  } : false,
  // X-Frame-Options
  frameguard: {
    action: "deny"
  },
  // X-Content-Type-Options
  noSniff: true,
  // X-XSS-Protection
  xssFilter: true,
  // Referrer-Policy
  referrerPolicy: {
    policy: "strict-origin-when-cross-origin"
  },
  // Permissions-Policy (formerly Feature-Policy)
  permittedCrossDomainPolicies: {
    permittedPolicies: "none"
  }
}));
app.use(express4.json());
app.use(express4.urlencoded({ extended: false }));
app.use(cors({
  origin: true,
  credentials: false,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "Cookie"],
  exposedHeaders: ["Set-Cookie"]
}));
var apiLimiter = rateLimit2({
  windowMs: 15 * 60 * 1e3,
  // 15 minutes
  max: 100,
  // Limit each IP to 100 requests per windowMs
  message: "Too many requests from this IP, please try again later.",
  standardHeaders: true,
  // Return rate limit info in `RateLimit-*` headers
  legacyHeaders: false
  // Disable `X-RateLimit-*` headers
});
var authLimiter2 = rateLimit2({
  windowMs: 15 * 60 * 1e3,
  // 15 minutes
  max: 5,
  // Limit each IP to 5 login attempts per windowMs
  message: "Too many login attempts, please try again after 15 minutes.",
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true
  // Don't count successful requests
});
var oauthLimiter2 = rateLimit2({
  windowMs: 15 * 60 * 1e3,
  max: 10,
  message: "Too many OAuth attempts, please try again later.",
  standardHeaders: true,
  legacyHeaders: false
});
app.use("/api", apiLimiter);
app.use(cookieParser(process.env.COOKIE_SECRET || "dev_cookie"));
app.use(session({
  secret: process.env.COOKIE_SECRET || "dev_cookie",
  resave: false,
  saveUninitialized: false,
  name: "oauth.sid",
  // Use a specific name to avoid conflicts
  cookie: {
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    sameSite: "lax",
    // CRITICAL: Allow cookie to be sent on OAuth redirects
    maxAge: 24 * 60 * 60 * 1e3,
    // 24 hours
    path: "/"
    // Ensure cookie is available for all paths
  }
}));
app.use(passport2.initialize());
app.use(passport2.session());
app.use((req, res, next) => {
  const start = Date.now();
  const path5 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path5.startsWith("/api")) {
      let logLine = `${req.method} ${path5} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) logLine = logLine.slice(0, 79) + "\u2026";
      log(logLine);
    }
  });
  next();
});
(async () => {
  await ensureAuthSchema();
  const server = await registerRoutes(app);
})();
app.use("/api/auth", auth_default);
app.use("/api/auth", password_default);
app.use("/api/admin", admin_default);
app.use("/api/saml", saml_default);
(async () => {
  const server = await registerRoutes(app);
  setupWebSocket(server);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (process.env.NODE_ENV !== "production") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = 5e3;
  server.listen(
    {
      port,
      host: "0.0.0.0",
      reusePort: true
    },
    () => {
      log(`serving on port ${port}`);
    }
  );
})();
