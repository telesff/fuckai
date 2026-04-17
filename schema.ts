import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, decimal, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const platformCategoryEnum = pgEnum("platform_category", ["forex", "binary", "crypto"]);
export const requestStatusEnum = pgEnum("request_status", ["pending", "approved", "declined"]);
export const withdrawalStatusEnum = pgEnum("withdrawal_status", ["pending", "approved", "declined", "completed"]);
export const brokerStatusEnum = pgEnum("broker_status", ["active", "limited", "closed"]);
export const earningsPotentialEnum = pgEnum("earnings_potential", ["low", "medium", "high"]);
export const commissionTypeEnum = pgEnum("commission_type", ["cpa", "revenue_share"]);

export const telegramUsers = pgTable("telegram_users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  telegramId: varchar("telegram_id", { length: 50 }).notNull().unique(),
  telegramUsername: varchar("telegram_username", { length: 100 }),
  fullName: varchar("full_name", { length: 200 }),
  email: varchar("email", { length: 200 }),
  channelLink: varchar("channel_link", { length: 200 }),
  accessKeyId: varchar("access_key_id"),
  isVerified: boolean("is_verified").default(false),
  isBanned: boolean("is_banned").default(false),
  banReason: text("ban_reason"),
  isAdmin: boolean("is_admin").default(false),
  otpCode: varchar("otp_code", { length: 6 }),
  otpExpiry: timestamp("otp_expiry"),
  state: varchar("state", { length: 100 }),
  stateData: text("state_data"),
  hideFromLeaderboard: boolean("hide_from_leaderboard").default(false),
  freezeEarnings: boolean("freeze_earnings").default(false),
  withdrawalPin: varchar("withdrawal_pin", { length: 6 }),
  lastWeeklyReport: timestamp("last_weekly_report"),
  referredBy: varchar("referred_by", { length: 50 }),
  referralCode: varchar("referral_code", { length: 20 }),
  referralEarnings: decimal("referral_earnings", { precision: 10, scale: 2 }).default("0"),
  referralBonusPaid: text("referral_bonus_paid").default(""),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const accessKeys = pgTable("access_keys", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  key: varchar("key", { length: 50 }).notNull().unique(),
  isActive: boolean("is_active").default(true),
  usedBy: varchar("used_by"),
  usedAt: timestamp("used_at"),
  createdAt: timestamp("created_at").defaultNow(),
  createdBy: varchar("created_by"),
});

export const platforms = pgTable("platforms", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 100 }).notNull(),
  category: platformCategoryEnum("category").notNull(),
  firstDepositCommission: varchar("first_deposit_commission", { length: 100 }),
  tradingCommission: varchar("trading_commission", { length: 100 }),
  minimumDeposit: varchar("minimum_deposit", { length: 100 }),
  regionSupport: varchar("region_support", { length: 200 }),
  description: text("description"),
  isActive: boolean("is_active").default(true),
  // New Broker Hub fields
  brokerStatus: brokerStatusEnum("broker_status").default("active"),
  earningsPotential: earningsPotentialEnum("earnings_potential").default("medium"),
  commissionType: commissionTypeEnum("commission_type").default("cpa"),
  bestFor: varchar("best_for", { length: 200 }),
  withdrawalSpeed: varchar("withdrawal_speed", { length: 100 }),
  platformType: varchar("platform_type", { length: 100 }),
  payoutPercentage: varchar("payout_percentage", { length: 50 }),
  createdAt: timestamp("created_at").defaultNow(),
});

export const programRequests = pgTable("program_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  platformId: varchar("platform_id").notNull(),
  status: requestStatusEnum("status").default("pending"),
  referralLink: text("referral_link"),
  referralCode: varchar("referral_code", { length: 100 }),
  declineReason: text("decline_reason"),
  adminNotes: text("admin_notes"),
  processedBy: varchar("processed_by"),
  processedAt: timestamp("processed_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const referrals = pgTable("referrals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  platformId: varchar("platform_id").notNull(),
  referredUserIdentifier: varchar("referred_user_identifier", { length: 200 }),
  isActive: boolean("is_active").default(true),
  depositAmount: decimal("deposit_amount", { precision: 12, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow(),
});

export const commissions = pgTable("commissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  platformId: varchar("platform_id"),
  referralId: varchar("referral_id"),
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  type: varchar("type", { length: 50 }),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const withdrawals = pgTable("withdrawals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  status: withdrawalStatusEnum("status").default("pending"),
  paymentMethod: varchar("payment_method", { length: 100 }),
  paymentDetails: text("payment_details"),
  processedBy: varchar("processed_by"),
  processedAt: timestamp("processed_at"),
  adminNotes: text("admin_notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const activityLogs = pgTable("activity_logs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id"),
  action: varchar("action", { length: 100 }).notNull(),
  details: text("details"),
  metadata: text("metadata"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const broadcasts = pgTable("broadcasts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  message: text("message").notNull(),
  sentBy: varchar("sent_by"),
  recipientCount: integer("recipient_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const manualLeaderboardEntries = pgTable("manual_leaderboard_entries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  traderName: varchar("trader_name", { length: 200 }).notNull(),
  channelUsername: varchar("channel_username", { length: 100 }).notNull(),
  brokerName: varchar("broker_name", { length: 100 }).notNull(),
  earnings: decimal("earnings", { precision: 12, scale: 2 }).notNull(),
  forcedRank: integer("forced_rank").notNull(),
  createdBy: varchar("created_by"),
  createdAt: timestamp("created_at").defaultNow(),
  expiresAt: timestamp("expires_at").notNull(),
});

export const giftCodes = pgTable("gift_codes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  code: varchar("code", { length: 50 }).notNull().unique(),
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  isActive: boolean("is_active").default(true),
  usageLimit: integer("usage_limit").default(1),
  usedCount: integer("used_count").default(0),
  expiresAt: timestamp("expires_at"),
  createdBy: varchar("created_by"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const giftCodeRedemptions = pgTable("gift_code_redemptions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  giftCodeId: varchar("gift_code_id").notNull(),
  userId: varchar("user_id").notNull(),
  redeemedAt: timestamp("redeemed_at").defaultNow(),
});

export const userBalances = pgTable("user_balances", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().unique(),
  balance: decimal("balance", { precision: 12, scale: 2 }).default("0"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const depositVerificationStatusEnum = pgEnum("deposit_verification_status", ["pending", "registered", "not_registered"]);
export const ticketStatusEnum = pgEnum("ticket_status", ["open", "in_progress", "resolved", "closed"]);
export const ticketPriorityEnum = pgEnum("ticket_priority", ["low", "medium", "high"]);

export const depositVerifications = pgTable("deposit_verifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  platformId: varchar("platform_id"),
  submittedEmail: varchar("submitted_email", { length: 200 }),
  submittedUserId: varchar("submitted_user_id", { length: 200 }),
  status: depositVerificationStatusEnum("status").default("pending"),
  depositAmount: decimal("deposit_amount", { precision: 12, scale: 2 }),
  processedBy: varchar("processed_by"),
  processedAt: timestamp("processed_at"),
  adminNotes: text("admin_notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const supportTickets = pgTable("support_tickets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  ticketNumber: varchar("ticket_number", { length: 20 }).notNull().unique(),
  userId: varchar("user_id").notNull(),
  subject: varchar("subject", { length: 200 }).notNull(),
  category: varchar("category", { length: 50 }),
  status: ticketStatusEnum("status").default("open"),
  priority: ticketPriorityEnum("priority").default("medium"),
  assignedTo: varchar("assigned_to"),
  resolvedAt: timestamp("resolved_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const ticketMessages = pgTable("ticket_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  ticketId: varchar("ticket_id").notNull(),
  senderId: varchar("sender_id").notNull(),
  isAdmin: boolean("is_admin").default(false),
  message: text("message").notNull(),
  photoFileId: varchar("photo_file_id", { length: 255 }),
  createdAt: timestamp("created_at").defaultNow(),
});

export const telegramUsersRelations = relations(telegramUsers, ({ one, many }) => ({
  accessKey: one(accessKeys, {
    fields: [telegramUsers.accessKeyId],
    references: [accessKeys.id],
  }),
  programRequests: many(programRequests),
  referrals: many(referrals),
  commissions: many(commissions),
  withdrawals: many(withdrawals),
}));

export const accessKeysRelations = relations(accessKeys, ({ one }) => ({
  user: one(telegramUsers, {
    fields: [accessKeys.usedBy],
    references: [telegramUsers.id],
  }),
}));

export const programRequestsRelations = relations(programRequests, ({ one }) => ({
  user: one(telegramUsers, {
    fields: [programRequests.userId],
    references: [telegramUsers.id],
  }),
  platform: one(platforms, {
    fields: [programRequests.platformId],
    references: [platforms.id],
  }),
}));

export const referralsRelations = relations(referrals, ({ one }) => ({
  user: one(telegramUsers, {
    fields: [referrals.userId],
    references: [telegramUsers.id],
  }),
  platform: one(platforms, {
    fields: [referrals.platformId],
    references: [platforms.id],
  }),
}));

export const commissionsRelations = relations(commissions, ({ one }) => ({
  user: one(telegramUsers, {
    fields: [commissions.userId],
    references: [telegramUsers.id],
  }),
  platform: one(platforms, {
    fields: [commissions.platformId],
    references: [platforms.id],
  }),
  referral: one(referrals, {
    fields: [commissions.referralId],
    references: [referrals.id],
  }),
}));

export const withdrawalsRelations = relations(withdrawals, ({ one }) => ({
  user: one(telegramUsers, {
    fields: [withdrawals.userId],
    references: [telegramUsers.id],
  }),
}));

export const insertTelegramUserSchema = createInsertSchema(telegramUsers).omit({ id: true, createdAt: true, updatedAt: true });
export const insertAccessKeySchema = createInsertSchema(accessKeys).omit({ id: true, createdAt: true });
export const insertPlatformSchema = createInsertSchema(platforms).omit({ id: true, createdAt: true });
export const insertProgramRequestSchema = createInsertSchema(programRequests).omit({ id: true, createdAt: true });
export const insertReferralSchema = createInsertSchema(referrals).omit({ id: true, createdAt: true });
export const insertCommissionSchema = createInsertSchema(commissions).omit({ id: true, createdAt: true });
export const insertWithdrawalSchema = createInsertSchema(withdrawals).omit({ id: true, createdAt: true });
export const insertActivityLogSchema = createInsertSchema(activityLogs).omit({ id: true, createdAt: true });
export const insertBroadcastSchema = createInsertSchema(broadcasts).omit({ id: true, createdAt: true });
export const insertManualLeaderboardEntrySchema = createInsertSchema(manualLeaderboardEntries).omit({ id: true, createdAt: true });
export const insertGiftCodeSchema = createInsertSchema(giftCodes).omit({ id: true, createdAt: true });
export const insertGiftCodeRedemptionSchema = createInsertSchema(giftCodeRedemptions).omit({ id: true, redeemedAt: true });
export const insertUserBalanceSchema = createInsertSchema(userBalances).omit({ id: true, updatedAt: true });
export const insertDepositVerificationSchema = createInsertSchema(depositVerifications).omit({ id: true, createdAt: true });
export const insertSupportTicketSchema = createInsertSchema(supportTickets).omit({ id: true, createdAt: true, updatedAt: true });
export const insertTicketMessageSchema = createInsertSchema(ticketMessages).omit({ id: true, createdAt: true });

export type InsertTelegramUser = z.infer<typeof insertTelegramUserSchema>;
export type TelegramUser = typeof telegramUsers.$inferSelect;
export type InsertAccessKey = z.infer<typeof insertAccessKeySchema>;
export type AccessKey = typeof accessKeys.$inferSelect;
export type InsertPlatform = z.infer<typeof insertPlatformSchema>;
export type Platform = typeof platforms.$inferSelect;
export type InsertProgramRequest = z.infer<typeof insertProgramRequestSchema>;
export type ProgramRequest = typeof programRequests.$inferSelect;
export type InsertReferral = z.infer<typeof insertReferralSchema>;
export type Referral = typeof referrals.$inferSelect;
export type InsertCommission = z.infer<typeof insertCommissionSchema>;
export type Commission = typeof commissions.$inferSelect;
export type InsertWithdrawal = z.infer<typeof insertWithdrawalSchema>;
export type Withdrawal = typeof withdrawals.$inferSelect;
export type InsertActivityLog = z.infer<typeof insertActivityLogSchema>;
export type ActivityLog = typeof activityLogs.$inferSelect;
export type InsertBroadcast = z.infer<typeof insertBroadcastSchema>;
export type Broadcast = typeof broadcasts.$inferSelect;
export type InsertManualLeaderboardEntry = z.infer<typeof insertManualLeaderboardEntrySchema>;
export type ManualLeaderboardEntry = typeof manualLeaderboardEntries.$inferSelect;
export type InsertGiftCode = z.infer<typeof insertGiftCodeSchema>;
export type GiftCode = typeof giftCodes.$inferSelect;
export type InsertGiftCodeRedemption = z.infer<typeof insertGiftCodeRedemptionSchema>;
export type GiftCodeRedemption = typeof giftCodeRedemptions.$inferSelect;
export type InsertUserBalance = z.infer<typeof insertUserBalanceSchema>;
export type UserBalance = typeof userBalances.$inferSelect;
export type InsertDepositVerification = z.infer<typeof insertDepositVerificationSchema>;
export type DepositVerification = typeof depositVerifications.$inferSelect;
export type InsertSupportTicket = z.infer<typeof insertSupportTicketSchema>;
export type SupportTicket = typeof supportTickets.$inferSelect;
export type InsertTicketMessage = z.infer<typeof insertTicketMessageSchema>;
export type TicketMessage = typeof ticketMessages.$inferSelect;
export type TicketStatus = "open" | "in_progress" | "resolved" | "closed";
export type TicketPriority = "low" | "medium" | "high";

export type PlatformCategory = "forex" | "binary" | "crypto";
export type RequestStatus = "pending" | "approved" | "declined";
export type WithdrawalStatus = "pending" | "approved" | "declined" | "completed";
export type BrokerStatus = "active" | "limited" | "closed";
export type EarningsPotential = "low" | "medium" | "high";
export type CommissionType = "cpa" | "revenue_share";
export type DepositVerificationStatus = "pending" | "registered" | "not_registered";
