import {
  telegramUsers, accessKeys, platforms, programRequests,
  referrals, commissions, withdrawals, activityLogs, broadcasts, manualLeaderboardEntries,
  giftCodes, giftCodeRedemptions, userBalances, depositVerifications, supportTickets, ticketMessages,
  type TelegramUser, type InsertTelegramUser,
  type AccessKey, type InsertAccessKey,
  type Platform, type InsertPlatform,
  type ProgramRequest, type InsertProgramRequest,
  type Referral, type InsertReferral,
  type Commission, type InsertCommission,
  type Withdrawal, type InsertWithdrawal,
  type ActivityLog, type InsertActivityLog,
  type Broadcast, type InsertBroadcast,
  type ManualLeaderboardEntry, type InsertManualLeaderboardEntry,
  type GiftCode, type InsertGiftCode,
  type GiftCodeRedemption, type InsertGiftCodeRedemption,
  type UserBalance, type InsertUserBalance,
  type DepositVerification, type InsertDepositVerification,
  type SupportTicket, type InsertSupportTicket,
  type TicketMessage, type InsertTicketMessage,
  type PlatformCategory, type RequestStatus, type WithdrawalStatus, type DepositVerificationStatus, type TicketStatus,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, sql, gte } from "drizzle-orm";

export interface IStorage {
  getTelegramUser(id: string): Promise<TelegramUser | undefined>;
  getTelegramUserByTelegramId(telegramId: string): Promise<TelegramUser | undefined>;
  createTelegramUser(user: InsertTelegramUser): Promise<TelegramUser>;
  updateTelegramUser(id: string, updates: Partial<InsertTelegramUser>): Promise<TelegramUser | undefined>;
  getAllTelegramUsers(): Promise<TelegramUser[]>;
  getVerifiedUsers(): Promise<TelegramUser[]>;

  getAccessKey(id: string): Promise<AccessKey | undefined>;
  getAccessKeyByKey(key: string): Promise<AccessKey | undefined>;
  createAccessKey(accessKey: InsertAccessKey): Promise<AccessKey>;
  updateAccessKey(id: string, updates: Partial<InsertAccessKey>): Promise<AccessKey | undefined>;
  getAllAccessKeys(): Promise<AccessKey[]>;
  getActiveAccessKeys(): Promise<AccessKey[]>;

  getPlatform(id: string): Promise<Platform | undefined>;
  getPlatformsByCategory(category: PlatformCategory): Promise<Platform[]>;
  createPlatform(platform: InsertPlatform): Promise<Platform>;
  updatePlatform(id: string, updates: Partial<InsertPlatform>): Promise<Platform | undefined>;
  getAllPlatforms(): Promise<Platform[]>;
  getActivePlatforms(): Promise<Platform[]>;

  getProgramRequest(id: string): Promise<ProgramRequest | undefined>;
  getProgramRequestsByUser(userId: string): Promise<ProgramRequest[]>;
  getProgramRequestsByStatus(status: RequestStatus): Promise<ProgramRequest[]>;
  getUserPlatformRequest(userId: string, platformId: string): Promise<ProgramRequest | undefined>;
  createProgramRequest(request: InsertProgramRequest): Promise<ProgramRequest>;
  updateProgramRequest(id: string, updates: Partial<InsertProgramRequest>): Promise<ProgramRequest | undefined>;
  getAllProgramRequests(): Promise<ProgramRequest[]>;

  getReferral(id: string): Promise<Referral | undefined>;
  getReferralsByUser(userId: string): Promise<Referral[]>;
  createReferral(referral: InsertReferral): Promise<Referral>;
  updateReferral(id: string, updates: Partial<InsertReferral>): Promise<Referral | undefined>;

  getCommission(id: string): Promise<Commission | undefined>;
  getCommissionsByUser(userId: string): Promise<Commission[]>;
  getTodayCommissionsByUser(userId: string): Promise<Commission[]>;
  getWeekCommissionsByUser(userId: string): Promise<Commission[]>;
  createCommission(commission: InsertCommission): Promise<Commission>;
  getTotalCommissionByUser(userId: string): Promise<number>;
  getAllCommissions(): Promise<Commission[]>;

  getWithdrawal(id: string): Promise<Withdrawal | undefined>;
  getWithdrawalsByUser(userId: string): Promise<Withdrawal[]>;
  getWithdrawalsByStatus(status: WithdrawalStatus): Promise<Withdrawal[]>;
  createWithdrawal(withdrawal: InsertWithdrawal): Promise<Withdrawal>;
  updateWithdrawal(id: string, updates: Partial<InsertWithdrawal>): Promise<Withdrawal | undefined>;

  createActivityLog(log: InsertActivityLog): Promise<ActivityLog>;
  getActivityLogsByUser(userId: string): Promise<ActivityLog[]>;
  getAllActivityLogs(): Promise<ActivityLog[]>;

  createBroadcast(broadcast: InsertBroadcast): Promise<Broadcast>;
  getAllBroadcasts(): Promise<Broadcast[]>;

  getGlobalStats(): Promise<{
    totalUsers: number;
    verifiedUsers: number;
    totalReferrals: number;
    totalCommission: number;
    todayRegistrations: number;
    pendingRequests: number;
  }>;

  getUsersByPlatform(platformId: string): Promise<TelegramUser[]>;
  getRegistrationStats(): Promise<{ total: number; today: number; thisWeek: number; thisMonth: number }>;
  getEarningsStats(): Promise<{ totalEarnings: number; totalPaid: number; pendingPayouts: number }>;
  getAllWithdrawals(): Promise<Withdrawal[]>;

  getActiveManualLeaderboardEntries(): Promise<ManualLeaderboardEntry[]>;
  createManualLeaderboardEntry(entry: InsertManualLeaderboardEntry): Promise<ManualLeaderboardEntry>;
  deleteManualLeaderboardEntry(id: string): Promise<void>;
  deleteManualLeaderboardEntryByRank(rank: number): Promise<void>;
  clearExpiredManualLeaderboardEntries(): Promise<void>;

  // Gift Code methods
  getGiftCode(id: string): Promise<GiftCode | undefined>;
  getGiftCodeByCode(code: string): Promise<GiftCode | undefined>;
  createGiftCode(giftCode: InsertGiftCode): Promise<GiftCode>;
  updateGiftCode(id: string, updates: Partial<InsertGiftCode>): Promise<GiftCode | undefined>;
  getAllGiftCodes(): Promise<GiftCode[]>;
  getActiveGiftCodes(): Promise<GiftCode[]>;
  hasUserRedeemedCode(userId: string, giftCodeId: string): Promise<boolean>;
  createGiftCodeRedemption(redemption: InsertGiftCodeRedemption): Promise<GiftCodeRedemption>;

  // User Balance methods
  getUserBalance(userId: string): Promise<UserBalance | undefined>;
  createOrUpdateUserBalance(userId: string, amount: number): Promise<UserBalance>;
  addToUserBalance(userId: string, amount: number): Promise<UserBalance>;
  deductFromUserBalance(userId: string, amount: number): Promise<UserBalance>;

  // Deposit Verification methods
  getDepositVerification(id: string): Promise<DepositVerification | undefined>;
  getDepositVerificationsByUser(userId: string): Promise<DepositVerification[]>;
  getDepositVerificationsByStatus(status: DepositVerificationStatus): Promise<DepositVerification[]>;
  getPendingDepositVerifications(): Promise<DepositVerification[]>;
  createDepositVerification(verification: InsertDepositVerification): Promise<DepositVerification>;
  updateDepositVerification(id: string, updates: Partial<InsertDepositVerification>): Promise<DepositVerification | undefined>;

  // Support Ticket methods
  getSupportTicket(id: string): Promise<SupportTicket | undefined>;
  getSupportTicketByNumber(ticketNumber: string): Promise<SupportTicket | undefined>;
  getSupportTicketsByUser(userId: string): Promise<SupportTicket[]>;
  getSupportTicketsByStatus(status: TicketStatus): Promise<SupportTicket[]>;
  getOpenTickets(): Promise<SupportTicket[]>;
  createSupportTicket(ticket: InsertSupportTicket): Promise<SupportTicket>;
  updateSupportTicket(id: string, updates: Partial<InsertSupportTicket>): Promise<SupportTicket | undefined>;
  
  // Ticket Message methods
  getTicketMessages(ticketId: string): Promise<TicketMessage[]>;
  createTicketMessage(message: InsertTicketMessage): Promise<TicketMessage>;
  generateTicketNumber(): Promise<string>;

  // Referral Commission methods
  getUserByReferralCode(referralCode: string): Promise<TelegramUser | undefined>;
  getReferredUsers(referrerId: string): Promise<TelegramUser[]>;
  addReferralEarnings(userId: string, amount: number): Promise<TelegramUser | undefined>;
  generateReferralCode(telegramId: string): string;
  hasReferralBonusPaid(referrerId: string, withdrawalId: string): Promise<boolean>;
  markReferralBonusPaid(referrerId: string, withdrawalId: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getTelegramUser(id: string): Promise<TelegramUser | undefined> {
    const [user] = await db.select().from(telegramUsers).where(eq(telegramUsers.id, id));
    return user || undefined;
  }

  async getTelegramUserByTelegramId(telegramId: string): Promise<TelegramUser | undefined> {
    const [user] = await db.select().from(telegramUsers).where(eq(telegramUsers.telegramId, telegramId));
    return user || undefined;
  }

  async createTelegramUser(user: InsertTelegramUser): Promise<TelegramUser> {
    const [created] = await db.insert(telegramUsers).values(user).returning();
    return created;
  }

  async updateTelegramUser(id: string, updates: Partial<InsertTelegramUser>): Promise<TelegramUser | undefined> {
    const [updated] = await db.update(telegramUsers).set({ ...updates, updatedAt: new Date() }).where(eq(telegramUsers.id, id)).returning();
    return updated || undefined;
  }

  async getAllTelegramUsers(): Promise<TelegramUser[]> {
    return db.select().from(telegramUsers).orderBy(desc(telegramUsers.createdAt));
  }

  async getVerifiedUsers(): Promise<TelegramUser[]> {
    return db.select().from(telegramUsers).where(eq(telegramUsers.isVerified, true));
  }

  async getAccessKey(id: string): Promise<AccessKey | undefined> {
    const [key] = await db.select().from(accessKeys).where(eq(accessKeys.id, id));
    return key || undefined;
  }

  async getAccessKeyByKey(key: string): Promise<AccessKey | undefined> {
    const [found] = await db.select().from(accessKeys).where(eq(accessKeys.key, key));
    return found || undefined;
  }

  async createAccessKey(accessKey: InsertAccessKey): Promise<AccessKey> {
    const [created] = await db.insert(accessKeys).values(accessKey).returning();
    return created;
  }

  async updateAccessKey(id: string, updates: Partial<InsertAccessKey>): Promise<AccessKey | undefined> {
    const [updated] = await db.update(accessKeys).set(updates).where(eq(accessKeys.id, id)).returning();
    return updated || undefined;
  }

  async getAllAccessKeys(): Promise<AccessKey[]> {
    return db.select().from(accessKeys).orderBy(desc(accessKeys.createdAt));
  }

  async getActiveAccessKeys(): Promise<AccessKey[]> {
    return db.select().from(accessKeys).where(and(eq(accessKeys.isActive, true), sql`${accessKeys.usedBy} IS NULL`));
  }

  async getPlatform(id: string): Promise<Platform | undefined> {
    const [platform] = await db.select().from(platforms).where(eq(platforms.id, id));
    return platform || undefined;
  }

  async getPlatformsByCategory(category: PlatformCategory): Promise<Platform[]> {
    return db.select().from(platforms).where(and(eq(platforms.category, category), eq(platforms.isActive, true)));
  }

  async createPlatform(platform: InsertPlatform): Promise<Platform> {
    const [created] = await db.insert(platforms).values(platform).returning();
    return created;
  }

  async updatePlatform(id: string, updates: Partial<InsertPlatform>): Promise<Platform | undefined> {
    const [updated] = await db.update(platforms).set(updates).where(eq(platforms.id, id)).returning();
    return updated || undefined;
  }

  async getAllPlatforms(): Promise<Platform[]> {
    return db.select().from(platforms).orderBy(platforms.name);
  }

  async getActivePlatforms(): Promise<Platform[]> {
    return db.select().from(platforms).where(eq(platforms.isActive, true));
  }

  async getProgramRequest(id: string): Promise<ProgramRequest | undefined> {
    const [request] = await db.select().from(programRequests).where(eq(programRequests.id, id));
    return request || undefined;
  }

  async getProgramRequestsByUser(userId: string): Promise<ProgramRequest[]> {
    return db.select().from(programRequests).where(eq(programRequests.userId, userId)).orderBy(desc(programRequests.createdAt));
  }

  async getProgramRequestsByStatus(status: RequestStatus): Promise<ProgramRequest[]> {
    return db.select().from(programRequests).where(eq(programRequests.status, status)).orderBy(desc(programRequests.createdAt));
  }

  async getUserPlatformRequest(userId: string, platformId: string): Promise<ProgramRequest | undefined> {
    const [request] = await db.select().from(programRequests)
      .where(and(eq(programRequests.userId, userId), eq(programRequests.platformId, platformId)));
    return request || undefined;
  }

  async createProgramRequest(request: InsertProgramRequest): Promise<ProgramRequest> {
    const [created] = await db.insert(programRequests).values(request).returning();
    return created;
  }

  async updateProgramRequest(id: string, updates: Partial<InsertProgramRequest>): Promise<ProgramRequest | undefined> {
    const [updated] = await db.update(programRequests).set(updates).where(eq(programRequests.id, id)).returning();
    return updated || undefined;
  }

  async getAllProgramRequests(): Promise<ProgramRequest[]> {
    return db.select().from(programRequests).orderBy(desc(programRequests.createdAt));
  }

  async getReferral(id: string): Promise<Referral | undefined> {
    const [referral] = await db.select().from(referrals).where(eq(referrals.id, id));
    return referral || undefined;
  }

  async getReferralsByUser(userId: string): Promise<Referral[]> {
    return db.select().from(referrals).where(eq(referrals.userId, userId));
  }

  async createReferral(referral: InsertReferral): Promise<Referral> {
    const [created] = await db.insert(referrals).values(referral).returning();
    return created;
  }

  async updateReferral(id: string, updates: Partial<InsertReferral>): Promise<Referral | undefined> {
    const [updated] = await db.update(referrals).set(updates).where(eq(referrals.id, id)).returning();
    return updated || undefined;
  }

  async getCommission(id: string): Promise<Commission | undefined> {
    const [commission] = await db.select().from(commissions).where(eq(commissions.id, id));
    return commission || undefined;
  }

  async getCommissionsByUser(userId: string): Promise<Commission[]> {
    return db.select().from(commissions).where(eq(commissions.userId, userId)).orderBy(desc(commissions.createdAt));
  }

  async getTodayCommissionsByUser(userId: string): Promise<Commission[]> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return db.select().from(commissions)
      .where(and(eq(commissions.userId, userId), gte(commissions.createdAt, today)));
  }

  async getWeekCommissionsByUser(userId: string): Promise<Commission[]> {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return db.select().from(commissions)
      .where(and(eq(commissions.userId, userId), gte(commissions.createdAt, weekAgo)));
  }

  async createCommission(commission: InsertCommission): Promise<Commission> {
    const [created] = await db.insert(commissions).values(commission).returning();
    return created;
  }

  async getTotalCommissionByUser(userId: string): Promise<number> {
    const userCommissions = await this.getCommissionsByUser(userId);
    return userCommissions.reduce((sum, c) => sum + parseFloat(c.amount || "0"), 0);
  }

  async getAllCommissions(): Promise<Commission[]> {
    return await db.select().from(commissions).orderBy(desc(commissions.createdAt));
  }

  async getWithdrawal(id: string): Promise<Withdrawal | undefined> {
    const [withdrawal] = await db.select().from(withdrawals).where(eq(withdrawals.id, id));
    return withdrawal || undefined;
  }

  async getWithdrawalsByUser(userId: string): Promise<Withdrawal[]> {
    return db.select().from(withdrawals).where(eq(withdrawals.userId, userId)).orderBy(desc(withdrawals.createdAt));
  }

  async getWithdrawalsByStatus(status: WithdrawalStatus): Promise<Withdrawal[]> {
    return db.select().from(withdrawals).where(eq(withdrawals.status, status));
  }

  async createWithdrawal(withdrawal: InsertWithdrawal): Promise<Withdrawal> {
    const [created] = await db.insert(withdrawals).values(withdrawal).returning();
    return created;
  }

  async updateWithdrawal(id: string, updates: Partial<InsertWithdrawal>): Promise<Withdrawal | undefined> {
    const [updated] = await db.update(withdrawals).set(updates).where(eq(withdrawals.id, id)).returning();
    return updated || undefined;
  }

  async createActivityLog(log: InsertActivityLog): Promise<ActivityLog> {
    const [created] = await db.insert(activityLogs).values(log).returning();
    return created;
  }

  async getActivityLogsByUser(userId: string): Promise<ActivityLog[]> {
    return db.select().from(activityLogs).where(eq(activityLogs.userId, userId)).orderBy(desc(activityLogs.createdAt));
  }

  async getAllActivityLogs(): Promise<ActivityLog[]> {
    return db.select().from(activityLogs).orderBy(desc(activityLogs.createdAt)).limit(100);
  }

  async createBroadcast(broadcast: InsertBroadcast): Promise<Broadcast> {
    const [created] = await db.insert(broadcasts).values(broadcast).returning();
    return created;
  }

  async getAllBroadcasts(): Promise<Broadcast[]> {
    return db.select().from(broadcasts).orderBy(desc(broadcasts.createdAt));
  }

  async getGlobalStats(): Promise<{
    totalUsers: number;
    verifiedUsers: number;
    totalReferrals: number;
    totalCommission: number;
    todayRegistrations: number;
    pendingRequests: number;
  }> {
    const allUsers = await this.getAllTelegramUsers();
    const verifiedUsers = await this.getVerifiedUsers();
    const allReferrals = await db.select().from(referrals);
    const allCommissions = await db.select().from(commissions);
    const pendingReqs = await this.getProgramRequestsByStatus("pending");
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayUsers = allUsers.filter(u => u.createdAt && u.createdAt >= today);
    
    const totalCommission = allCommissions.reduce((sum, c) => sum + parseFloat(c.amount || "0"), 0);

    return {
      totalUsers: allUsers.length,
      verifiedUsers: verifiedUsers.length,
      totalReferrals: allReferrals.length,
      totalCommission,
      todayRegistrations: todayUsers.length,
      pendingRequests: pendingReqs.length,
    };
  }

  async getUsersByPlatform(platformId: string): Promise<TelegramUser[]> {
    const requests = await db.select().from(programRequests)
      .where(and(eq(programRequests.platformId, platformId), eq(programRequests.status, "approved")));
    
    const userIds = requests.map(r => r.userId);
    if (userIds.length === 0) return [];
    
    const users = await Promise.all(
      userIds.map(id => this.getTelegramUser(id))
    );
    
    return users.filter((u): u is TelegramUser => u !== undefined);
  }

  async getRegistrationStats(): Promise<{ total: number; today: number; thisWeek: number; thisMonth: number }> {
    const allUsers = await this.getAllTelegramUsers();
    
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 7);
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    
    const today = allUsers.filter(u => u.createdAt && u.createdAt >= todayStart).length;
    const thisWeek = allUsers.filter(u => u.createdAt && u.createdAt >= weekStart).length;
    const thisMonth = allUsers.filter(u => u.createdAt && u.createdAt >= monthStart).length;
    
    return { total: allUsers.length, today, thisWeek, thisMonth };
  }

  async getEarningsStats(): Promise<{ totalEarnings: number; totalPaid: number; pendingPayouts: number }> {
    const allCommissions = await db.select().from(commissions);
    const allWithdrawals = await db.select().from(withdrawals);
    
    const totalEarnings = allCommissions.reduce((sum, c) => sum + parseFloat(c.amount || "0"), 0);
    const totalPaid = allWithdrawals
      .filter(w => w.status === "completed")
      .reduce((sum, w) => sum + parseFloat(w.amount || "0"), 0);
    const pendingPayouts = allWithdrawals
      .filter(w => w.status === "pending")
      .reduce((sum, w) => sum + parseFloat(w.amount || "0"), 0);
    
    return { totalEarnings, totalPaid, pendingPayouts };
  }

  async getAllWithdrawals(): Promise<Withdrawal[]> {
    return db.select().from(withdrawals).orderBy(desc(withdrawals.createdAt));
  }

  async getActiveManualLeaderboardEntries(): Promise<ManualLeaderboardEntry[]> {
    const now = new Date();
    return db.select().from(manualLeaderboardEntries)
      .where(gte(manualLeaderboardEntries.expiresAt, now))
      .orderBy(manualLeaderboardEntries.forcedRank);
  }

  async createManualLeaderboardEntry(entry: InsertManualLeaderboardEntry): Promise<ManualLeaderboardEntry> {
    const [created] = await db.insert(manualLeaderboardEntries).values(entry).returning();
    return created;
  }

  async deleteManualLeaderboardEntry(id: string): Promise<void> {
    await db.delete(manualLeaderboardEntries).where(eq(manualLeaderboardEntries.id, id));
  }

  async deleteManualLeaderboardEntryByRank(rank: number): Promise<void> {
    const now = new Date();
    await db.delete(manualLeaderboardEntries)
      .where(and(
        eq(manualLeaderboardEntries.forcedRank, rank),
        gte(manualLeaderboardEntries.expiresAt, now)
      ));
  }

  async clearExpiredManualLeaderboardEntries(): Promise<void> {
    const now = new Date();
    await db.delete(manualLeaderboardEntries).where(sql`${manualLeaderboardEntries.expiresAt} < ${now}`);
  }

  // Gift Code methods
  async getGiftCode(id: string): Promise<GiftCode | undefined> {
    const [code] = await db.select().from(giftCodes).where(eq(giftCodes.id, id));
    return code || undefined;
  }

  async getGiftCodeByCode(code: string): Promise<GiftCode | undefined> {
    const [found] = await db.select().from(giftCodes).where(eq(giftCodes.code, code));
    return found || undefined;
  }

  async createGiftCode(giftCode: InsertGiftCode): Promise<GiftCode> {
    const [created] = await db.insert(giftCodes).values(giftCode).returning();
    return created;
  }

  async updateGiftCode(id: string, updates: Partial<InsertGiftCode>): Promise<GiftCode | undefined> {
    const [updated] = await db.update(giftCodes).set(updates).where(eq(giftCodes.id, id)).returning();
    return updated || undefined;
  }

  async getAllGiftCodes(): Promise<GiftCode[]> {
    return db.select().from(giftCodes).orderBy(desc(giftCodes.createdAt));
  }

  async getActiveGiftCodes(): Promise<GiftCode[]> {
    const now = new Date();
    return db.select().from(giftCodes)
      .where(and(
        eq(giftCodes.isActive, true),
        sql`(${giftCodes.expiresAt} IS NULL OR ${giftCodes.expiresAt} > ${now})`,
        sql`${giftCodes.usedCount} < ${giftCodes.usageLimit}`
      ))
      .orderBy(desc(giftCodes.createdAt));
  }

  async hasUserRedeemedCode(userId: string, giftCodeId: string): Promise<boolean> {
    const [redemption] = await db.select().from(giftCodeRedemptions)
      .where(and(
        eq(giftCodeRedemptions.userId, userId),
        eq(giftCodeRedemptions.giftCodeId, giftCodeId)
      ));
    return !!redemption;
  }

  async createGiftCodeRedemption(redemption: InsertGiftCodeRedemption): Promise<GiftCodeRedemption> {
    const [created] = await db.insert(giftCodeRedemptions).values(redemption).returning();
    return created;
  }

  // User Balance methods
  async getUserBalance(userId: string): Promise<UserBalance | undefined> {
    const [balance] = await db.select().from(userBalances).where(eq(userBalances.userId, userId));
    return balance || undefined;
  }

  async createOrUpdateUserBalance(userId: string, amount: number): Promise<UserBalance> {
    const existing = await this.getUserBalance(userId);
    if (existing) {
      const [updated] = await db.update(userBalances)
        .set({ balance: amount.toFixed(2), updatedAt: new Date() })
        .where(eq(userBalances.userId, userId))
        .returning();
      return updated;
    } else {
      const [created] = await db.insert(userBalances)
        .values({ userId, balance: amount.toFixed(2) })
        .returning();
      return created;
    }
  }

  async addToUserBalance(userId: string, amount: number): Promise<UserBalance> {
    const existing = await this.getUserBalance(userId);
    const currentBalance = existing ? parseFloat(existing.balance || "0") : 0;
    return this.createOrUpdateUserBalance(userId, currentBalance + amount);
  }

  async deductFromUserBalance(userId: string, amount: number): Promise<UserBalance> {
    const existing = await this.getUserBalance(userId);
    const currentBalance = existing ? parseFloat(existing.balance || "0") : 0;
    return this.createOrUpdateUserBalance(userId, Math.max(0, currentBalance - amount));
  }

  // Deposit Verification methods
  async getDepositVerification(id: string): Promise<DepositVerification | undefined> {
    const [verification] = await db.select().from(depositVerifications).where(eq(depositVerifications.id, id));
    return verification || undefined;
  }

  async getDepositVerificationsByUser(userId: string): Promise<DepositVerification[]> {
    return db.select().from(depositVerifications)
      .where(eq(depositVerifications.userId, userId))
      .orderBy(desc(depositVerifications.createdAt));
  }

  async getDepositVerificationsByStatus(status: DepositVerificationStatus): Promise<DepositVerification[]> {
    return db.select().from(depositVerifications)
      .where(eq(depositVerifications.status, status))
      .orderBy(desc(depositVerifications.createdAt));
  }

  async getPendingDepositVerifications(): Promise<DepositVerification[]> {
    return db.select().from(depositVerifications)
      .where(eq(depositVerifications.status, "pending"))
      .orderBy(desc(depositVerifications.createdAt));
  }

  async createDepositVerification(verification: InsertDepositVerification): Promise<DepositVerification> {
    const [created] = await db.insert(depositVerifications).values(verification).returning();
    return created;
  }

  async updateDepositVerification(id: string, updates: Partial<InsertDepositVerification>): Promise<DepositVerification | undefined> {
    const [updated] = await db.update(depositVerifications)
      .set({ ...updates, processedAt: new Date() })
      .where(eq(depositVerifications.id, id))
      .returning();
    return updated || undefined;
  }

  // Support Ticket methods
  async getSupportTicket(id: string): Promise<SupportTicket | undefined> {
    const [ticket] = await db.select().from(supportTickets).where(eq(supportTickets.id, id));
    return ticket || undefined;
  }

  async getSupportTicketByNumber(ticketNumber: string): Promise<SupportTicket | undefined> {
    const [ticket] = await db.select().from(supportTickets).where(eq(supportTickets.ticketNumber, ticketNumber));
    return ticket || undefined;
  }

  async getSupportTicketsByUser(userId: string): Promise<SupportTicket[]> {
    return db.select().from(supportTickets)
      .where(eq(supportTickets.userId, userId))
      .orderBy(desc(supportTickets.createdAt));
  }

  async getSupportTicketsByStatus(status: TicketStatus): Promise<SupportTicket[]> {
    return db.select().from(supportTickets)
      .where(eq(supportTickets.status, status))
      .orderBy(desc(supportTickets.createdAt));
  }

  async getOpenTickets(): Promise<SupportTicket[]> {
    return db.select().from(supportTickets)
      .where(sql`${supportTickets.status} IN ('open', 'in_progress')`)
      .orderBy(desc(supportTickets.createdAt));
  }

  async createSupportTicket(ticket: InsertSupportTicket): Promise<SupportTicket> {
    const [created] = await db.insert(supportTickets).values(ticket).returning();
    return created;
  }

  async updateSupportTicket(id: string, updates: Partial<InsertSupportTicket>): Promise<SupportTicket | undefined> {
    const [updated] = await db.update(supportTickets)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(supportTickets.id, id))
      .returning();
    return updated || undefined;
  }

  // Ticket Message methods
  async getTicketMessages(ticketId: string): Promise<TicketMessage[]> {
    return db.select().from(ticketMessages)
      .where(eq(ticketMessages.ticketId, ticketId))
      .orderBy(ticketMessages.createdAt);
  }

  async createTicketMessage(message: InsertTicketMessage): Promise<TicketMessage> {
    const [created] = await db.insert(ticketMessages).values(message).returning();
    return created;
  }

  async generateTicketNumber(): Promise<string> {
    const now = new Date();
    const year = now.getFullYear().toString().slice(-2);
    const month = (now.getMonth() + 1).toString().padStart(2, "0");
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, "0");
    return `TKT-${year}${month}-${random}`;
  }

  // Referral Commission methods
  async getUserByReferralCode(referralCode: string): Promise<TelegramUser | undefined> {
    const [user] = await db.select().from(telegramUsers).where(eq(telegramUsers.referralCode, referralCode));
    return user || undefined;
  }

  async getReferredUsers(referrerId: string): Promise<TelegramUser[]> {
    return db.select().from(telegramUsers).where(eq(telegramUsers.referredBy, referrerId));
  }

  async addReferralEarnings(userId: string, amount: number): Promise<TelegramUser | undefined> {
    const user = await this.getTelegramUser(userId);
    if (!user) return undefined;
    
    const currentEarnings = parseFloat(user.referralEarnings || "0");
    const newEarnings = currentEarnings + amount;
    
    const [updated] = await db.update(telegramUsers)
      .set({ referralEarnings: newEarnings.toFixed(2), updatedAt: new Date() })
      .where(eq(telegramUsers.id, userId))
      .returning();
    return updated || undefined;
  }

  generateReferralCode(telegramId: string): string {
    const prefix = "REF";
    const suffix = telegramId.slice(-6);
    const random = Math.random().toString(36).substring(2, 5).toUpperCase();
    return `${prefix}${suffix}${random}`;
  }

  async hasReferralBonusPaid(referrerId: string, withdrawalId: string): Promise<boolean> {
    const user = await this.getTelegramUser(referrerId);
    if (!user) return true;
    const paidIds = (user.referralBonusPaid || "").split(",").filter(Boolean);
    return paidIds.includes(withdrawalId);
  }

  async markReferralBonusPaid(referrerId: string, withdrawalId: string): Promise<void> {
    const user = await this.getTelegramUser(referrerId);
    if (!user) return;
    const paidIds = (user.referralBonusPaid || "").split(",").filter(Boolean);
    paidIds.push(withdrawalId);
    await db.update(telegramUsers)
      .set({ referralBonusPaid: paidIds.join(","), updatedAt: new Date() })
      .where(eq(telegramUsers.id, referrerId));
  }
}

export const storage = new DatabaseStorage();
