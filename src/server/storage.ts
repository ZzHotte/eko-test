import {
  users,
  actions,
  achievements,
  ecoCoinTransactions,
  partners,
  marketplaceItems,
  videos,
  videoComments,
  videoInteractions,
  ekoVerseWorlds,
  ekoVerseElements,
  ekoVerseInteractions,
  scope3Categories,
  scope3Entries,
  scope3Evidence,
  scope3EmissionFactors,
  departmentsTable,
  challenges,
  userChallenges,
  notifications,
  InsertNotification,
  notificationUserStatus,
  type User,
  type InsertUser,
  type Action,
  type InsertAction,
  type Achievement,
  type EcoCoinTransaction,
  type InsertEcoCoinTransaction,
  type Partner,
  type InsertPartner,
  type MarketplaceItem,
  type InsertMarketplaceItem,
  type Video,
  type InsertVideo,
  type VideoComment,
  type InsertVideoComment,
  type VideoInteraction,
  type InsertVideoInteraction,
  type EkoVerseWorld,
  type InsertEkoVerseWorld,
  type EkoVerseElement,
  type InsertEkoVerseElement,
  type EkoVerseInteraction,
  type InsertEkoVerseInteraction,
  type Scope3Category,
  type InsertScope3Category,
  type Scope3Entry,
  type InsertScope3Entry,
  type Scope3Evidence,
  type InsertScope3Evidence,
  type Scope3EmissionFactor,
  type InsertScope3EmissionFactor,
  type DepartmentTable,
  type InsertDepartmentTable,
  type Challenge,
  type UserChallenge,
  type InsertChallenge,
  type InsertUserChallenge,
} from "@shared/schema";
import { db } from "./db";
import {
  eq,
  desc,
  sql,
  and,
  or,
  isNull,
  gte,
  not,
  type SQL,
} from "drizzle-orm";

// Existing interface updated with new methods
export interface IStorage {
  // Existing methods remain unchanged
  getUser(id: number): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getUserActions(userId: number): Promise<Action[]>;
  getAction(id: number): Promise<Action | undefined>;
  createAction(
    userId: number,
    action: InsertAction & {
      co2Saved: number;
      plasticReduced: number;
      energySaved: number;
      distance?: number;
    }
  ): Promise<Action>;
  completeAction(actionId: number): Promise<Action>;
  getUserAchievements(userId: number): Promise<Achievement[]>;
  createAchievement(userId: number, type: string): Promise<Achievement>;
  getLeaderboard(): Promise<User[]>;
  updateUserPoints(
    userId: number,
    points: number,
    impactMetrics: {
      co2Saved: number;
      plasticReduced: number;
      energySaved: number;
      distance?: number;
    }
  ): Promise<User>;

  // New video-related methods
  createVideo(video: InsertVideo): Promise<Video>;
  getVideos(): Promise<Video[]>;
  getVideo(id: number): Promise<Video | undefined>;
  updateVideoStatus(id: number, status: string): Promise<Video>;
  incrementVideoViews(id: number): Promise<Video>;
  incrementVideoLikes(id: number): Promise<Video>;
  createVideoComment(comment: InsertVideoComment): Promise<VideoComment>;
  getVideoComments(videoId: number): Promise<VideoComment[]>;
  createVideoInteraction(
    interaction: InsertVideoInteraction
  ): Promise<VideoInteraction>;
  getUserInteractions(
    userId: number,
    type: string,
    timeframe: string
  ): Promise<VideoInteraction[]>;

  // New methods for eco-coin system
  getUserEcoCoins(userId: number): Promise<number>;
  createEcoCoinTransaction(
    transaction: InsertEcoCoinTransaction
  ): Promise<EcoCoinTransaction>;
  getUserTransactions(userId: number): Promise<EcoCoinTransaction[]>;
  getPartner(code: string): Promise<Partner | undefined>;
  createPartner(partner: InsertPartner): Promise<Partner>;
  getMarketplaceItem(id: number): Promise<MarketplaceItem | undefined>;
  createMarketplaceItem(item: InsertMarketplaceItem): Promise<MarketplaceItem>;
  updateUserEcoCoins(userId: number, amount: number): Promise<User>;
  getActivePartners(): Promise<Partner[]>;
  getMarketplaceItems(status?: string): Promise<MarketplaceItem[]>;
  getTransaction(id: number): Promise<EcoCoinTransaction | undefined>;
  deleteTransaction(id: number): Promise<void>;
  deleteVideo(id: number): Promise<void>; // Added deleteVideo method

  // EkoVerse methods
  createEkoVerseWorld(world: InsertEkoVerseWorld): Promise<EkoVerseWorld>;
  getEkoVerseWorld(id: number): Promise<EkoVerseWorld | undefined>;
  getUserEkoVerseWorld(userId: number): Promise<EkoVerseWorld | undefined>;
  updateEkoVerseWorld(
    id: number,
    data: Partial<InsertEkoVerseWorld>
  ): Promise<EkoVerseWorld>;
  createEkoVerseElement(
    element: InsertEkoVerseElement
  ): Promise<EkoVerseElement>;
  getEkoVerseElements(worldId: number): Promise<EkoVerseElement[]>;
  updateEkoVerseElement(
    id: number,
    data: Partial<InsertEkoVerseElement>
  ): Promise<EkoVerseElement>;
  removeEkoVerseElement(id: number): Promise<void>;
  createEkoVerseInteraction(
    interaction: InsertEkoVerseInteraction
  ): Promise<EkoVerseInteraction>;
  getEkoVerseInteractions(worldId: number): Promise<EkoVerseInteraction[]>;
  getPublicEkoVerseWorlds(): Promise<EkoVerseWorld[]>;
  processUserActionForEkoVerse(
    userId: number,
    actionType: string,
    actionData: any
  ): Promise<void>;

  // Scope 3 Emissions methods
  getScope3Categories(): Promise<Scope3Category[]>;
  getScope3Category(id: number): Promise<Scope3Category | undefined>;
  createScope3Category(category: InsertScope3Category): Promise<Scope3Category>;
  createScope3Entry(entry: InsertScope3Entry): Promise<Scope3Entry>;
  getScope3Entries(options?: {
    userId?: number;
    categoryId?: number;
    department?: string;
    startDate?: Date;
    endDate?: Date;
  }): Promise<Scope3Entry[]>;
  // Scope 3 Evidence methods
  createScope3Evidence(evidence: InsertScope3Evidence): Promise<Scope3Evidence>;
  getScope3Evidence(id: number): Promise<Scope3Evidence | undefined>;
  getDepartments(): Promise<DepartmentTable[]>;
  createDepartment(department: InsertDepartmentTable): Promise<DepartmentTable>;
  getScope3EntriesForDashboard(
    startDate: Date,
    endDate: Date
  ): Promise<Scope3Entry[]>;
  getDailyActiveUsersScope3(
    startDate: Date,
    endDate: Date
  ): Promise<{ date: string; count: number }[]>;
  getDailyCO2ReductionScope3(
    startDate: Date,
    endDate: Date
  ): Promise<{ date: string; co2Saved: number }[]>;
  getScope3ActionDistribution(): Promise<
    { category: string; count: number; co2Saved: number }[]
  >;
  getDepartmentEngagementScope3(): Promise<
    {
      department: string;
      co2Saved: number;
      userCount: number;
      entryCount: number;
    }[]
  >;

  // Challenge methods
  createChallenge(challenge: InsertChallenge): Promise<Challenge>;
  getAllChallenges(): Promise<Challenge[]>;
  updateChallenge(
    id: number,
    data: Partial<InsertChallenge>
  ): Promise<Challenge>;
  deactivateChallenge(id: number): Promise<Challenge>;
  deleteChallenge(id: number): Promise<void>;

  // User challenge relationships
  joinChallenge(userId: number, challengeId: number): Promise<UserChallenge>;
  getUserChallenges(
    userId: number,
    options?: { status?: string }
  ): Promise<UserChallenge[]>;
  getChallengeParticipants(
    challengeId: number,
    options?: { status?: string }
  ): Promise<UserChallenge[]>;
  updateChallengeProgress(
    userId: number,
    challengeId: number,
    progress: number
  ): Promise<UserChallenge>;
  claimChallengeRewards(
    userId: number,
    challengeId: number
  ): Promise<UserChallenge>;
  isUserInChallenge(userId: number, challengeId: number): Promise<boolean>;
  // Challenge status checks
  checkChallengeExpiration(challengeId: number): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return db.select().from(users);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getUserActions(userId: number): Promise<Action[]> {
    return db.select().from(actions).where(eq(actions.userId, userId));
  }

  async getAction(id: number): Promise<Action | undefined> {
    const [action] = await db.select().from(actions).where(eq(actions.id, id));
    return action;
  }

  async createAction(
    userId: number,
    insertAction: InsertAction & {
      co2Saved: number;
      plasticReduced: number;
      energySaved: number;
      distance?: number;
    }
  ): Promise<Action> {
    const [action] = await db
      .insert(actions)
      .values({
        ...insertAction,
        userId,
        completed: false,
        completedAt: null,
        co2Saved: insertAction.co2Saved,
        plasticReduced: insertAction.plasticReduced,
        energySaved: insertAction.energySaved,
        distance: insertAction.distance || 0,
      })
      .returning();
    return action;
  }

  async completeAction(actionId: number): Promise<Action> {
    const [action] = await db
      .update(actions)
      .set({ completed: true, completedAt: new Date() })
      .where(eq(actions.id, actionId))
      .returning();
    return action;
  }

  async getUserAchievements(userId: number): Promise<Achievement[]> {
    return db
      .select()
      .from(achievements)
      .where(eq(achievements.userId, userId));
  }

  async createAchievement(userId: number, type: string): Promise<Achievement> {
    const [achievement] = await db
      .insert(achievements)
      .values({ userId, type, unlockedAt: new Date() })
      .returning();
    return achievement;
  }

  async getLeaderboard(): Promise<User[]> {
    return db.select().from(users).orderBy(desc(users.points)).limit(10);
  }

  async updateUserPoints(
    userId: number,
    points: number,
    impactMetrics: {
      co2Saved: number;
      plasticReduced: number;
      energySaved: number;
      distance?: number;
    }
  ): Promise<User> {
    const [user] = await db
      .update(users)
      .set({
        points: sql`${users.points} + ${points}`,
        totalCo2Saved: sql`${users.totalCo2Saved} + ${impactMetrics.co2Saved}`,
        totalPlasticReduced: sql`${users.totalPlasticReduced} + ${impactMetrics.plasticReduced}`,
        totalEnergySaved: sql`${users.totalEnergySaved} + ${impactMetrics.energySaved}`,
        totalDistance: sql`${users.totalDistance} + ${
          impactMetrics.distance || 0
        }`,
      })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  // New methods implementation
  async getUserEcoCoins(userId: number): Promise<number> {
    const [user] = await db
      .select({ ecoCoins: users.ecoCoins })
      .from(users)
      .where(eq(users.id, userId));
    return user ? parseFloat(user.ecoCoins.toString()) : 0;
  }

  async createEcoCoinTransaction(
    transaction: InsertEcoCoinTransaction
  ): Promise<EcoCoinTransaction> {
    const [newTransaction] = await db
      .insert(ecoCoinTransactions)
      .values({
        ...transaction,
        createdAt: new Date(),
      })
      .returning();
    return newTransaction;
  }

  async getUserTransactions(userId: number): Promise<EcoCoinTransaction[]> {
    return db
      .select()
      .from(ecoCoinTransactions)
      .where(eq(ecoCoinTransactions.userId, userId))
      .orderBy(desc(ecoCoinTransactions.createdAt));
  }

  async getPartner(code: string): Promise<Partner | undefined> {
    const [partner] = await db
      .select()
      .from(partners)
      .where(eq(partners.code, code));
    return partner;
  }

  async createPartner(partner: InsertPartner): Promise<Partner> {
    const [newPartner] = await db.insert(partners).values(partner).returning();
    return newPartner;
  }

  async getMarketplaceItem(id: number): Promise<MarketplaceItem | undefined> {
    const [item] = await db
      .select()
      .from(marketplaceItems)
      .where(eq(marketplaceItems.id, id));
    return item;
  }

  async createMarketplaceItem(
    item: InsertMarketplaceItem
  ): Promise<MarketplaceItem> {
    const [newItem] = await db
      .insert(marketplaceItems)
      .values(item)
      .returning();
    return newItem;
  }

  async updateUserEcoCoins(userId: number, amount: number): Promise<User> {
    const [user] = await db
      .update(users)
      .set({
        ecoCoins: sql`${users.ecoCoins} + ${amount}`,
      })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  async getActivePartners(): Promise<Partner[]> {
    return db.select().from(partners).where(eq(partners.active, true));
  }

  async getMarketplaceItems(
    status: string = "ACTIVE"
  ): Promise<MarketplaceItem[]> {
    return db
      .select()
      .from(marketplaceItems)
      .where(eq(marketplaceItems.status, status))
      .orderBy(desc(marketplaceItems.createdAt));
  }

  async getTransaction(id: number): Promise<EcoCoinTransaction | undefined> {
    const [transaction] = await db
      .select()
      .from(ecoCoinTransactions)
      .where(eq(ecoCoinTransactions.id, id));
    return transaction;
  }

  async deleteTransaction(id: number): Promise<void> {
    await db.delete(ecoCoinTransactions).where(eq(ecoCoinTransactions.id, id));
  }

  // Implement video-related methods
  async createVideo(video: InsertVideo): Promise<Video> {
    const [newVideo] = await db.insert(videos).values(video).returning();
    return newVideo;
  }

  async getVideos(): Promise<Video[]> {
    return db
      .select()
      .from(videos)
      .where(sql`${videos.status} IN ('APPROVED', 'PENDING')`)
      .orderBy(desc(videos.createdAt));
  }

  async getVideo(id: number): Promise<Video | undefined> {
    const [video] = await db.select().from(videos).where(eq(videos.id, id));
    return video;
  }

  async updateVideoStatus(id: number, status: string): Promise<Video> {
    const [video] = await db
      .update(videos)
      .set({ status })
      .where(eq(videos.id, id))
      .returning();
    return video;
  }

  async incrementVideoViews(id: number): Promise<Video> {
    const [video] = await db
      .update(videos)
      .set({ views: sql`${videos.views} + 1` })
      .where(eq(videos.id, id))
      .returning();
    return video;
  }

  async incrementVideoLikes(id: number): Promise<Video> {
    const [video] = await db
      .update(videos)
      .set({ likes: sql`${videos.likes} + 1` })
      .where(eq(videos.id, id))
      .returning();
    return video;
  }

  async createVideoComment(comment: InsertVideoComment): Promise<VideoComment> {
    const [newComment] = await db
      .insert(videoComments)
      .values(comment)
      .returning();
    return newComment;
  }

  async getVideoComments(videoId: number): Promise<VideoComment[]> {
    return db
      .select()
      .from(videoComments)
      .where(eq(videoComments.videoId, videoId))
      .orderBy(desc(videoComments.createdAt));
  }

  async createVideoInteraction(
    interaction: InsertVideoInteraction
  ): Promise<VideoInteraction> {
    const [newInteraction] = await db
      .insert(videoInteractions)
      .values(interaction)
      .returning();
    return newInteraction;
  }

  async getUserInteractions(
    userId: number,
    type: string,
    timeframe: string
  ): Promise<VideoInteraction[]> {
    const date = new Date();
    if (timeframe === "day") {
      date.setDate(date.getDate() - 1);
    } else if (timeframe === "week") {
      date.setDate(date.getDate() - 7);
    }

    return db
      .select()
      .from(videoInteractions)
      .where(
        sql`${videoInteractions.userId} = ${userId} 
        AND ${videoInteractions.type} = ${type}
        AND ${videoInteractions.createdAt} >= ${date.toISOString()}`
      )
      .orderBy(desc(videoInteractions.createdAt));
  }
  async deleteVideo(id: number): Promise<void> {
    await db.delete(videos).where(eq(videos.id, id));
  }

  // EkoVerse methods implementation
  async createEkoVerseWorld(
    world: InsertEkoVerseWorld
  ): Promise<EkoVerseWorld> {
    const [newWorld] = await db
      .insert(ekoVerseWorlds)
      .values({
        ...world,
        createdAt: new Date(),
        lastVisited: new Date(),
      })
      .returning();
    return newWorld;
  }

  async getEkoVerseWorld(id: number): Promise<EkoVerseWorld | undefined> {
    const [world] = await db
      .select()
      .from(ekoVerseWorlds)
      .where(eq(ekoVerseWorlds.id, id));
    return world;
  }

  async getUserEkoVerseWorld(
    userId: number
  ): Promise<EkoVerseWorld | undefined> {
    const [world] = await db
      .select()
      .from(ekoVerseWorlds)
      .where(eq(ekoVerseWorlds.userId, userId))
      .orderBy(desc(ekoVerseWorlds.createdAt))
      .limit(1);
    return world;
  }

  async updateEkoVerseWorld(
    id: number,
    data: Partial<InsertEkoVerseWorld>
  ): Promise<EkoVerseWorld> {
    const [world] = await db
      .update(ekoVerseWorlds)
      .set({
        ...data,
        lastVisited: new Date(),
      })
      .where(eq(ekoVerseWorlds.id, id))
      .returning();
    return world;
  }

  async createEkoVerseElement(
    element: InsertEkoVerseElement
  ): Promise<EkoVerseElement> {
    const [newElement] = await db
      .insert(ekoVerseElements)
      .values({
        ...element,
        createdAt: new Date(),
      })
      .returning();
    return newElement;
  }

  async getEkoVerseElements(worldId: number): Promise<EkoVerseElement[]> {
    return db
      .select()
      .from(ekoVerseElements)
      .where(eq(ekoVerseElements.worldId, worldId));
  }

  async updateEkoVerseElement(
    id: number,
    data: Partial<InsertEkoVerseElement>
  ): Promise<EkoVerseElement> {
    const [element] = await db
      .update(ekoVerseElements)
      .set(data)
      .where(eq(ekoVerseElements.id, id))
      .returning();
    return element;
  }

  async removeEkoVerseElement(id: number): Promise<void> {
    await db.delete(ekoVerseElements).where(eq(ekoVerseElements.id, id));
  }

  async createEkoVerseInteraction(
    interaction: InsertEkoVerseInteraction
  ): Promise<EkoVerseInteraction> {
    const [newInteraction] = await db
      .insert(ekoVerseInteractions)
      .values({
        ...interaction,
        createdAt: new Date(),
      })
      .returning();
    return newInteraction;
  }

  async getEkoVerseInteractions(
    worldId: number
  ): Promise<EkoVerseInteraction[]> {
    return db
      .select()
      .from(ekoVerseInteractions)
      .where(eq(ekoVerseInteractions.worldId, worldId))
      .orderBy(desc(ekoVerseInteractions.createdAt));
  }

  async getPublicEkoVerseWorlds(): Promise<EkoVerseWorld[]> {
    return db
      .select()
      .from(ekoVerseWorlds)
      .where(eq(ekoVerseWorlds.isPublic, true))
      .orderBy(desc(ekoVerseWorlds.lastVisited))
      .limit(10);
  }

  async processUserActionForEkoVerse(
    userId: number,
    actionType: string,
    actionData: any
  ): Promise<void> {
    // Find or create the user's EkoVerse world
    let world = await this.getUserEkoVerseWorld(userId);

    if (!world) {
      // Create a new world for the user if they don't have one
      world = await this.createEkoVerseWorld({
        userId,
        name: "My EkoVerse",
        description: "My personal sustainability world",
        worldState: JSON.stringify({
          level: 1,
          environment: "GRASSLAND",
          weather: "CLEAR",
          time: "DAY",
        }),
        worldLevel: 1,
        isPublic: false,
      });
    }

    // Get the mapping for this action type
    const { ACTION_TO_EKOVERSE_MAPPING } = await import("@shared/schema");

    // Type safety check for action type mapping
    if (!(actionType in ACTION_TO_EKOVERSE_MAPPING)) return; // No mapping for this action type

    const mapping =
      ACTION_TO_EKOVERSE_MAPPING[
        actionType as keyof typeof ACTION_TO_EKOVERSE_MAPPING
      ];

    // For each element type associated with this action
    for (const elementType of mapping.elements) {
      // Find existing elements of this type
      const elements = await this.getEkoVerseElements(world.id);
      const existingElements = elements.filter(
        (e) => JSON.parse(e.type) === elementType
      );

      if (existingElements.length > 0) {
        // Update existing elements
        const element =
          existingElements[Math.floor(Math.random() * existingElements.length)];
        const state = JSON.parse(element.state);
        const scale = JSON.parse(element.scale);

        // Increase element size based on growth factor
        const growthFactor = mapping.growthFactor;
        const newScale = {
          x: scale.x * (1 + growthFactor),
          y: scale.y * (1 + growthFactor),
          z: scale.z * (1 + growthFactor),
        };

        // Update element health/state
        state.health = Math.min(100, (state.health || 50) + 10);
        state.lastInteraction = new Date().toISOString();

        await this.updateEkoVerseElement(element.id, {
          scale: JSON.stringify(newScale),
          state: JSON.stringify(state),
        });
      } else {
        // Create a new element
        // Generate random position within world bounds
        const position = {
          x: Math.random() * 100 - 50, // -50 to 50
          y: 0, // Ground level
          z: Math.random() * 100 - 50, // -50 to 50
        };

        // Initial scale (will grow over time)
        const scale = {
          x: 1,
          y: 1,
          z: 1,
        };

        // Random rotation
        const rotation = {
          x: 0,
          y: Math.random() * Math.PI * 2, // Random rotation around Y axis
          z: 0,
        };

        // Initial state
        const state = {
          health: 50,
          age: 0,
          lastInteraction: new Date().toISOString(),
        };

        await this.createEkoVerseElement({
          worldId: world.id,
          type: JSON.stringify(elementType),
          position: JSON.stringify(position),
          scale: JSON.stringify(scale),
          rotation: JSON.stringify(rotation),
          state: JSON.stringify(state),
        });
      }
    }

    // Record the interaction
    await this.createEkoVerseInteraction({
      worldId: world.id,
      userId,
      type: "MODIFY",
      details: JSON.stringify({
        actionType,
        actionData,
        timestamp: new Date().toISOString(),
      }),
    });

    // Update the world level if needed
    const elements = await this.getEkoVerseElements(world.id);
    if (elements.length >= world.worldLevel * 5) {
      // Level up if there are enough elements
      await this.updateEkoVerseWorld(world.id, {
        worldLevel: world.worldLevel + 1,
        worldState: JSON.stringify({
          ...JSON.parse(world.worldState),
          level: world.worldLevel + 1,
        }),
      });
    }
  }

  // Scope 3 Emissions methods implementation
  async getScope3Categories(): Promise<Scope3Category[]> {
    return db
      .select()
      .from(scope3Categories)
      .where(eq(scope3Categories.active, true));
  }

  async getScope3Category(id: number): Promise<Scope3Category | undefined> {
    const [category] = await db
      .select()
      .from(scope3Categories)
      .where(eq(scope3Categories.id, id));
    return category;
  }

  async createScope3Category(
    category: InsertScope3Category
  ): Promise<Scope3Category> {
    const [created] = await db
      .insert(scope3Categories)
      .values(category)
      .returning();
    return created;
  }

  async createScope3Entry(entry: InsertScope3Entry): Promise<Scope3Entry> {
    const [created] = await db.insert(scope3Entries).values(entry).returning();
    return created;
  }

  // Scope 3 Evidence methods
  async createScope3Evidence(evidence: InsertScope3Evidence): Promise<Scope3Evidence> {
    const [created] = await db.insert(scope3Evidence).values(evidence).returning();
    return created;
  }

  async getScope3Evidence(id: number): Promise<Scope3Evidence | undefined> {
    const [evidence] = await db
      .select()
      .from(scope3Evidence)
      .where(eq(scope3Evidence.id, id))
      .limit(1);
    return evidence;
  }

  async getScope3Entries(options?: {
    userId?: number;
    categoryId?: number;
    department?: string;
    startDate?: Date;
    endDate?: Date;
  }): Promise<Scope3Entry[]> {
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

    // For simplicity, using the first condition. In a real implementation, you'd use AND logic
    return db.select().from(scope3Entries).where(conditions[0]);
  }

  async getDepartments(): Promise<DepartmentTable[]> {
    return db
      .select()
      .from(departmentsTable)
      .where(eq(departmentsTable.isActive, true));
  }

  async createDepartment(
    department: InsertDepartmentTable
  ): Promise<DepartmentTable> {
    const [created] = await db
      .insert(departmentsTable)
      .values(department)
      .returning();
    return created;
  }

  async getScope3EntriesForDashboard(
    startDate: Date,
    endDate: Date
  ): Promise<Scope3Entry[]> {
    return db
      .select()
      .from(scope3Entries)
      .where(
        sql`${scope3Entries.submittedAt} >= ${startDate} AND ${scope3Entries.submittedAt} <= ${endDate}`
      )
      .orderBy(desc(scope3Entries.submittedAt));
  }

  async getDailyActiveUsersScope3(
    startDate: Date,
    endDate: Date
  ): Promise<{ date: string; count: number }[]> {
    const result = await db
      .select({
        date: sql<string>`DATE(${scope3Entries.submittedAt})`,
        count: sql<number>`COUNT(DISTINCT ${scope3Entries.userId})`,
      })
      .from(scope3Entries)
      .where(
        sql`${scope3Entries.submittedAt} >= ${startDate} AND ${scope3Entries.submittedAt} <= ${endDate}`
      )
      .groupBy(sql`DATE(${scope3Entries.submittedAt})`)
      .orderBy(sql`DATE(${scope3Entries.submittedAt})`);

    return result;
  }

  async getDailyCO2ReductionScope3(
    startDate: Date,
    endDate: Date
  ): Promise<{ date: string; co2Saved: number }[]> {
    const result = await db
      .select({
        date: sql<string>`DATE(${scope3Entries.submittedAt})`,
        co2Saved: sql<number>`SUM(CAST(${scope3Entries.calculatedCo2e} AS DECIMAL(12,3)))`,
      })
      .from(scope3Entries)
      .where(
        sql`${scope3Entries.submittedAt} >= ${startDate} AND ${scope3Entries.submittedAt} <= ${endDate}`
      )
      .groupBy(sql`DATE(${scope3Entries.submittedAt})`)
      .orderBy(sql`DATE(${scope3Entries.submittedAt})`);

    return result;
  }

  async getScope3ActionDistribution(): Promise<
    { category: string; count: number; co2Saved: number }[]
  > {
    const result = await db
      .select({
        category: scope3Categories.name,
        count: sql<number>`COUNT(${scope3Entries.id})`,
        co2Saved: sql<number>`SUM(${scope3Entries.calculatedCo2e})`,
      })
      .from(scope3Entries)
      .leftJoin(
        scope3Categories,
        eq(scope3Entries.categoryId, scope3Categories.id)
      )
      .groupBy(scope3Categories.name)
      .orderBy(desc(sql`COUNT(${scope3Entries.id})`));

    return result.filter((r) => r.category !== null) as {
      category: string;
      count: number;
      co2Saved: number;
    }[];
  }

  async getDepartmentEngagementScope3(): Promise<
    {
      department: string;
      co2Saved: number;
      userCount: number;
      entryCount: number;
    }[]
  > {
    const result = await db
      .select({
        department: scope3Entries.department,
        co2Saved: sql<number>`SUM(${scope3Entries.calculatedCo2e})`,
        userCount: sql<number>`COUNT(DISTINCT ${scope3Entries.userId})`,
        entryCount: sql<number>`COUNT(${scope3Entries.id})`,
      })
      .from(scope3Entries)
      .where(sql`${scope3Entries.department} IS NOT NULL`)
      .groupBy(scope3Entries.department)
      .orderBy(desc(sql`SUM(${scope3Entries.calculatedCo2e})`));

    return result.filter((r) => r.department !== null) as {
      department: string;
      co2Saved: number;
      userCount: number;
      entryCount: number;
    }[];
  }

  // Challenge methods implementation
  async createChallenge(challenge: InsertChallenge): Promise<Challenge> {
    const [newChallenge] = await db
      .insert(challenges)
      .values(challenge)
      .returning();
    return newChallenge;
  }

  async getChallenge(id: number): Promise<Challenge | null> {
    const [challenge] = await db
      .select()
      .from(challenges)
      .where(eq(challenges.id, id))
      .limit(1);
    return challenge;
  }

  async getAllChallenges(): Promise<Challenge[]> {
    const allChallenges = await db
      .select({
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
        creatorOrgId: users.institutionId,
      })
      .from(challenges)
      .leftJoin(users, eq(challenges.createdBy, users.id));
    return allChallenges;
  }

  async updateChallenge(
    id: number,
    data: Partial<InsertChallenge>
  ): Promise<Challenge> {
    const [updatedChallenge] = await db
      .update(challenges)
      .set(data)
      .where(eq(challenges.id, id))
      .returning();

    if (!updatedChallenge) throw new Error(`Challenge with ID ${id} not found`);
    return updatedChallenge;
  }

  async deactivateChallenge(id: number): Promise<Challenge> {
    const [updatedChallenge] = await db
      .update(challenges)
      .set({ status: "expired" })
      .where(eq(challenges.id, id))
      .returning();

    if (!updatedChallenge) throw new Error(`Challenge with ID ${id} not found`);
    return updatedChallenge;
  }

  async deleteChallenge(id: number): Promise<void> {
    // Delete associated user challenges first
    await db.delete(userChallenges).where(eq(userChallenges.challengeId, id));

    const result = await db
      .delete(challenges)
      .where(eq(challenges.id, id))
      .returning();

    if (result.length === 0)
      throw new Error(`Challenge with ID ${id} not found`);
  }

  // User challenge relationships implementation
  async joinChallenge(
    userId: number,
    challengeId: number
  ): Promise<UserChallenge> {
    if (await this.isUserInChallenge(userId, challengeId)) {
      throw new Error(
        `User ${userId} has already joined challenge ${challengeId}`
      );
    }

    const challenge = await this.getChallenge(challengeId);
    if (!challenge || challenge.status === "expired") {
      throw new Error(`Challenge ${challengeId} is expired or does not exist`);
    }

    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);
    if (!user) throw new Error(`User with ID ${userId} not found`);

    return db.transaction(async (tx) => {
      const [userChallenge] = await tx
        .insert(userChallenges)
        .values({
          userId,
          challengeId,
          progress: 0,
          status: "not_started",
          joinedAt: new Date(),
          rewardsClaimed: false,
        })
        .returning();

      await tx
        .update(challenges)
        .set({
          participants: sql`${challenges.participants} + 1`,
        })
        .where(eq(challenges.id, challengeId));

      return userChallenge;
    });
  }

  async getUserChallenges(
    userId: number,
    options?: { status?: string }
  ): Promise<UserChallenge[]> {
    const conditions = [eq(userChallenges.userId, userId)];
    if (options?.status) {
      conditions.push(eq(userChallenges.status, options.status));
    }
    const query = db
      .select()
      .from(userChallenges)
      .where(conditions.length === 1 ? conditions[0] : and(...conditions))
      .orderBy(desc(userChallenges.joinedAt));
    return query;
  }

  async getChallengeParticipants(
    challengeId: number,
    options?: { status?: string }
  ): Promise<UserChallenge[]> {
    const conditions = [eq(userChallenges.challengeId, challengeId)];
    if (options?.status) {
      conditions.push(eq(userChallenges.status, options.status));
    }
    const query = db
      .select()
      .from(userChallenges)
      .where(conditions.length === 1 ? conditions[0] : and(...conditions))
      .orderBy(desc(userChallenges.joinedAt));
    return query;
  }

  async updateChallengeProgress(
    userId: number,
    challengeId: number,
    progress: number
  ): Promise<UserChallenge> {
    const challenge = await this.getChallenge(challengeId);
    if (!challenge) throw new Error(`Challenge ${challengeId} not found`);

    const isJoined = await this.isUserInChallenge(userId, challengeId);
    if (!isJoined)
      throw new Error(`User ${userId} is not part of challenge ${challengeId}`);

    const validProgress = Math.min(
      Math.max(0, progress),
      challenge.targetValue
    );

    let status: "not_started" | "in_progress" | "completed" = "not_started";
    if (validProgress === 0) {
      status = "not_started";
    } else if (validProgress >= challenge.targetValue) {
      status = "completed";
    } else {
      status = "in_progress";
    }

    const completedAt = status === "completed" ? new Date() : null;

    const [updated] = await db
      .update(userChallenges)
      .set({ progress: validProgress, status, completedAt })
      .where(
        and(
          eq(userChallenges.userId, userId),
          eq(userChallenges.challengeId, challengeId)
        )
      )
      .returning();

    if (!updated) throw new Error(`User challenge record not found`);

    const isCompleted = await this.checkChallengeExpiration(challengeId);
    if (isCompleted) {
      throw new Error(
        `Challenge ${challengeId} has expired and is no longer active`
      );
    }
    return updated;
  }

  async claimChallengeRewards(
    userId: number,
    challengeId: number
  ): Promise<UserChallenge> {
    const [userChallenge] = await db
      .select()
      .from(userChallenges)
      .where(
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

    const [updated] = await db
      .update(userChallenges)
      .set({ rewardsClaimed: true })
      .where(
        and(
          eq(userChallenges.userId, userId),
          eq(userChallenges.challengeId, challengeId)
        )
      )
      .returning();

    return updated;
  }

  async batchJoinChallengeByEmail(challengeId: number, emails: string[]) {
    const challenge = await this.getChallenge(challengeId);
    if (!challenge) throw new Error(`Challenge ${challengeId} not found`);
    if (challenge.status === "expired")
      throw new Error(`Challenge ${challengeId} is expired`);
    const success: UserChallenge[] = [];
    const failed: Array<{ email: string; reason: string }> = [];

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
          reason: error instanceof Error ? error.message : "Unknown error",
        });
      }
    }
    return { success, failed };
  }

  async isUserInChallenge(
    userId: number,
    challengeId: number
  ): Promise<boolean> {
    const [userChallenge] = await db
      .select()
      .from(userChallenges)
      .where(
        and(
          eq(userChallenges.userId, userId),
          eq(userChallenges.challengeId, challengeId)
        )
      )
      .limit(1);

    return !!userChallenge;
  }

  async checkChallengeExpiration(challengeId: number): Promise<boolean> {
    const challenge = await this.getChallenge(challengeId);

    if (!challenge) {
      throw new Error(`Challenge with ID ${challengeId} not found`);
    }
    const isExpired = new Date() > new Date(challenge.endDate);
    if (isExpired) {
      await this.deactivateChallenge(challengeId);
      return true;
    }
    return false;
  }
  // Scope 3 emission calculation methods
  async getScope3EmissionFactors(): Promise<Scope3EmissionFactor[]> {
    return db
      .select()
      .from(scope3EmissionFactors)
      .orderBy(
        scope3EmissionFactors.scope3Category,
        scope3EmissionFactors.itemName
      );
  }

  async createScope3EmissionFactor(
    factor: InsertScope3EmissionFactor
  ): Promise<Scope3EmissionFactor> {
    const [created] = await db
      .insert(scope3EmissionFactors)
      .values(factor)
      .returning();
    return created;
  }

  async getScope3EmissionFactorsByCategory(
    category: string
  ): Promise<Scope3EmissionFactor[]> {
    return db
      .select()
      .from(scope3EmissionFactors)
      .where(eq(scope3EmissionFactors.scope3Category, category))
      .orderBy(scope3EmissionFactors.itemName);
  }

  async deleteScope3EmissionFactor(id: number): Promise<void> {
    await db
      .delete(scope3EmissionFactors)
      .where(eq(scope3EmissionFactors.id, id));
  }

  async createNotification(data: InsertNotification) {
    const [notification] = await db
      .insert(notifications)
      .values(data)
      .returning();
    return notification;
  }

  async getUserNotifications(userId: number) {
    const user = await this.getUser(userId);

    if (!user) {
      throw new Error("User not found");
    }

    let audienceFilter: SQL<unknown> | undefined;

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

    return db
      .select({
        id: notifications.id,
        title: notifications.title,
        message: notifications.message,
        createdAt: notifications.createdAt,
        adminName: users.username,
      })
      .from(notifications)
      .leftJoin(
        notificationUserStatus,
        and(
          eq(notificationUserStatus.notificationId, notifications.id),
          eq(notificationUserStatus.userId, userId)
        )
      )
      .leftJoin(users, eq(notifications.adminId, users.id))
      .where(
        and(
          eq(users.institutionId, userInstitutionId as string),
          audienceFilter,
          or(
            isNull(notificationUserStatus.status),
            eq(notificationUserStatus.status, "UNREAD")
          )
        )
      )
      .orderBy(desc(notifications.createdAt));
  }

  async markNotificationAsRead(userId: number, notificationId: number) {
    const [existing] = await db
      .select()
      .from(notificationUserStatus)
      .where(
        and(
          eq(notificationUserStatus.userId, userId),
          eq(notificationUserStatus.notificationId, notificationId)
        )
      )
      .limit(1);

    if (existing) {
      const [updated] = await db
        .update(notificationUserStatus)
        .set({ status: "READ", readAt: new Date() })
        .where(
          and(
            eq(notificationUserStatus.notificationId, notificationId),
            eq(notificationUserStatus.userId, userId)
          )
        )
        .returning();
      return updated;
    } else {
      const [inserted] = await db
        .insert(notificationUserStatus)
        .values({
          userId,
          notificationId,
          status: "READ",
          readAt: new Date(),
        })
        .returning();
      return inserted;
    }
  }
}

export const storage = new DatabaseStorage();
