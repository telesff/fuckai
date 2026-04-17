import type { InlineKeyboardButton } from "node-telegram-bot-api";
import type { Platform, ProgramRequest, TelegramUser, Withdrawal, ManualLeaderboardEntry, GiftCode, DepositVerification, SupportTicket } from "@shared/schema";

type InlineKeyboard = InlineKeyboardButton[][];

export const keyboards = {
  start: (): InlineKeyboard => [
    [{ text: "💬 Contact Support", callback_data: "support" }],
  ],

  accessKeyPrompt: (): InlineKeyboard => [
    [{ text: "🔁 Try Again", callback_data: "try_access_key" }],
    [{ text: "🆘 Contact Support", url: "https://t.me/TeieAd" }],
  ],

  otpActions: (): InlineKeyboard => [
    [{ text: "🔁 Resend OTP", callback_data: "resend_otp" }],
    [{ text: "❌ Cancel Registration", callback_data: "cancel_registration" }],
  ],

  accessGranted: (): InlineKeyboard => [
    [{ text: "📊 Enter Dashboard", callback_data: "dashboard" }],
  ],

  mainMenu: (): InlineKeyboard => [
    [
      { text: "🥇 Dashboard", callback_data: "dashboard" },
      { text: "🧩 Broker Hub", callback_data: "broker_hub" },
    ],
    [
      { text: "👤 Account", callback_data: "account" },
      { text: "👥 Referrals", callback_data: "referrals" },
      { text: "💰 Commission", callback_data: "commission" },
    ],
    [
      { text: "💳 Withdrawal", callback_data: "withdrawal" },
      { text: "🏆 Leaderboard", callback_data: "leaderboard" },
    ],
    [
      { text: "🔫 Verify Deposit", callback_data: "verify_deposit" },
      { text: "📈 Platform Analytics", callback_data: "platform_analytics" },
    ],
    [
      { text: "🔄 Refresh", callback_data: "refresh_dashboard" },
      { text: "🆘 Support", callback_data: "support" },
    ],
  ],

  mainMenuWithMiniApp: (miniAppUrl: string): InlineKeyboard => [
    [
      { text: "🥇 Dashboard", callback_data: "dashboard" },
      { text: "🧩 Broker Hub", callback_data: "broker_hub" },
    ],
    [
      { text: "👤 Account", callback_data: "account" },
      { text: "👥 Referrals", callback_data: "referrals" },
      { text: "💰 Commission", callback_data: "commission" },
    ],
    [
      { text: "💳 Withdrawal", callback_data: "withdrawal" },
      { text: "🏆 Leaderboard", callback_data: "leaderboard" },
    ],
    [
      { text: "🔫 Verify Deposit", callback_data: "verify_deposit" },
      { text: "📈 Platform Analytics", callback_data: "platform_analytics" },
    ],
    [
      { text: "🔄 Refresh", callback_data: "refresh_dashboard" },
      { text: "🆘 Support", callback_data: "support" },
    ],
    [
      { text: "📊 Quick Stats", web_app: { url: miniAppUrl } },
    ],
  ],

  dashboardFunctions: (): InlineKeyboard => [
    [
      { text: "🏦 My Platforms", callback_data: "my_platforms" },
      { text: "💰 Earnings", callback_data: "earnings" },
    ],
    [
      { text: "📈 Growth Analytics", callback_data: "growth_analytics" },
      { text: "🔗 Referral Center", callback_data: "referral_center" },
    ],
    [
      { text: "📤 Withdrawals", callback_data: "withdrawal" },
      { text: "🏆 Leaderboard", callback_data: "leaderboard" },
    ],
    [
      { text: "🆘 Support", callback_data: "support" },
    ],
    [{ text: "🔙 Back to Main Menu", callback_data: "menu" }],
  ],

  leaderboardMenu: (): InlineKeyboard => [
    [{ text: "🔄 Refresh", callback_data: "leaderboard" }],
    [{ text: "🔙 Back to Dashboard", callback_data: "dashboard" }],
  ],

  dashboardBack: (): InlineKeyboard => [
    [{ text: "⬅️ Back to Dashboard", callback_data: "dashboard" }],
  ],

  myPlatformsMenu: (): InlineKeyboard => [
    [{ text: "➕ Join New Platform", callback_data: "refer_program" }],
    [{ text: "🆘 Contact Support", url: "https://t.me/TeieAd" }],
    [{ text: "🔙 Back to Dashboard", callback_data: "dashboard" }],
  ],

  earningsMenu: (): InlineKeyboard => [
    [{ text: "🔄 Refresh", callback_data: "earnings" }],
    [{ text: "🆘 Contact Support", url: "https://t.me/TeieAd" }],
    [{ text: "🔙 Back to Dashboard", callback_data: "dashboard" }],
  ],

  platformAnalyticsMenu: (): InlineKeyboard => [
    [{ text: "🔄 Refresh Stats", callback_data: "platform_analytics" }],
    [{ text: "🔙 Back to Dashboard", callback_data: "dashboard" }],
  ],

  growthMenu: (): InlineKeyboard => [
    [{ text: "🔄 Refresh", callback_data: "growth_analytics" }],
    [{ text: "🆘 Contact Support", url: "https://t.me/TeieAd" }],
    [{ text: "🔙 Back to Dashboard", callback_data: "dashboard" }],
  ],

  referralCenterMenu: (hasLinks: boolean): InlineKeyboard => {
    const buttons: InlineKeyboard = [];
    if (!hasLinks) {
      buttons.push([{ text: "➕ Join a Program", callback_data: "refer_program" }]);
    }
    buttons.push([{ text: "🆘 Contact Support", url: "https://t.me/TeieAd" }]);
    buttons.push([{ text: "🔙 Back to Dashboard", callback_data: "dashboard" }]);
    return buttons;
  },

  supportMenu: (): InlineKeyboard => [
    [{ text: "🎫 Create New Ticket", callback_data: "create_ticket" }],
    [{ text: "📋 My Tickets", callback_data: "my_tickets" }],
    [{ text: "💬 Live Chat / FAQ", callback_data: "live_chat_faq" }],
    [{ text: "📞 Contact Admin", url: "https://t.me/TeieAd" }],
    [{ text: "🔑 Request Access Key", callback_data: "request_access_key" }],
    [{ text: "🔙 Back to Dashboard", callback_data: "dashboard" }],
  ],

  // Ticket category selection
  ticketCategories: (): InlineKeyboard => [
    [{ text: "💰 Withdrawal Issue", callback_data: "ticket_cat_withdrawal" }],
    [{ text: "🔗 Referral Link Problem", callback_data: "ticket_cat_referral" }],
    [{ text: "📊 Commission Query", callback_data: "ticket_cat_commission" }],
    [{ text: "🏦 Platform Issue", callback_data: "ticket_cat_platform" }],
    [{ text: "🔐 Account Problem", callback_data: "ticket_cat_account" }],
    [{ text: "❓ Other", callback_data: "ticket_cat_other" }],
    [{ text: "❌ Cancel", callback_data: "support" }],
  ],

  // User tickets list
  userTicketsList: (tickets: SupportTicket[]): InlineKeyboard => {
    const statusIcon = (status: string) => {
      switch (status) {
        case "open": return "🔵";
        case "in_progress": return "🟡";
        case "resolved": return "🟢";
        case "closed": return "⚫";
        default: return "⚪";
      }
    };
    const buttons: InlineKeyboard = tickets.slice(0, 8).map(t => [
      { text: `${statusIcon(t.status || "open")} ${t.ticketNumber}: ${t.subject.length > 18 ? t.subject.slice(0, 18) + "..." : t.subject}`, callback_data: `view_ticket_${t.id}` },
    ]);
    buttons.push([{ text: "🎫 Create New Ticket", callback_data: "create_ticket" }]);
    buttons.push([{ text: "🔙 Back to Support", callback_data: "support" }]);
    return buttons;
  },

  // View ticket actions (user)
  ticketActions: (ticketId: string, status: string): InlineKeyboard => {
    const buttons: InlineKeyboard = [];
    if (status === "open" || status === "in_progress") {
      buttons.push([{ text: "💬 Reply", callback_data: `reply_ticket_${ticketId}` }]);
      buttons.push([{ text: "❌ Close Ticket", callback_data: `close_ticket_${ticketId}` }]);
    } else if (status === "resolved") {
      buttons.push([{ text: "🔄 Reopen Ticket", callback_data: `reopen_ticket_${ticketId}` }]);
    }
    buttons.push([{ text: "🔙 Back to My Tickets", callback_data: "my_tickets" }]);
    return buttons;
  },

  // Live Chat / FAQ menu
  liveChatFAQ: (): InlineKeyboard => [
    [{ text: "❓ How do I withdraw?", callback_data: "faq_withdraw" }],
    [{ text: "❓ How to get referral link?", callback_data: "faq_referral" }],
    [{ text: "❓ When do I get paid?", callback_data: "faq_payment" }],
    [{ text: "❓ How to verify deposit?", callback_data: "faq_deposit" }],
    [{ text: "❓ Minimum withdrawal amount?", callback_data: "faq_minimum" }],
    [{ text: "❓ How to redeem gift code?", callback_data: "faq_giftcode" }],
    [{ text: "🎫 Still need help? Create Ticket", callback_data: "create_ticket" }],
    [{ text: "🔙 Back to Support", callback_data: "support" }],
  ],

  faqBack: (): InlineKeyboard => [
    [{ text: "❓ More FAQs", callback_data: "live_chat_faq" }],
    [{ text: "🎫 Create Ticket", callback_data: "create_ticket" }],
    [{ text: "🔙 Back to Support", callback_data: "support" }],
  ],

  cancelTicket: (): InlineKeyboard => [
    [{ text: "❌ Cancel", callback_data: "support" }],
  ],

  // Admin ticket management
  adminTicketsPanel: (): InlineKeyboard => [
    [{ text: "🔵 Open Tickets", callback_data: "admin_tickets_open" }],
    [{ text: "🟡 In Progress", callback_data: "admin_tickets_progress" }],
    [{ text: "🟢 Resolved", callback_data: "admin_tickets_resolved" }],
    [{ text: "📋 All Tickets", callback_data: "admin_tickets_all" }],
    [{ text: "🔙 Back to Admin", callback_data: "admin_panel" }],
  ],

  adminTicketList: (tickets: Array<{ ticket: SupportTicket; user: TelegramUser }>): InlineKeyboard => {
    const statusIcon = (status: string) => {
      switch (status) {
        case "open": return "🔵";
        case "in_progress": return "🟡";
        case "resolved": return "🟢";
        case "closed": return "⚫";
        default: return "⚪";
      }
    };
    const buttons: InlineKeyboard = tickets.slice(0, 8).map(t => [
      { text: `${statusIcon(t.ticket.status || "open")} ${t.ticket.ticketNumber} - ${t.user.fullName || t.user.telegramUsername}`, callback_data: `admin_ticket_${t.ticket.id}` },
    ]);
    buttons.push([{ text: "🔙 Back to Tickets", callback_data: "admin_tickets" }]);
    return buttons;
  },

  adminTicketActions: (ticketId: string, status: string): InlineKeyboard => {
    const buttons: InlineKeyboard = [];
    buttons.push([{ text: "💬 Reply to User", callback_data: `admin_reply_ticket_${ticketId}` }]);
    if (status === "open") {
      buttons.push([{ text: "🟡 Mark In Progress", callback_data: `admin_ticket_progress_${ticketId}` }]);
    }
    if (status !== "resolved" && status !== "closed") {
      buttons.push([{ text: "🟢 Mark Resolved", callback_data: `admin_ticket_resolve_${ticketId}` }]);
    }
    if (status !== "closed") {
      buttons.push([{ text: "⚫ Close Ticket", callback_data: `admin_ticket_close_${ticketId}` }]);
    }
    buttons.push([{ text: "🔙 Back to Tickets", callback_data: "admin_tickets" }]);
    return buttons;
  },

  accessKeyRequestAdmin: (telegramId: string): InlineKeyboard => [
    [{ text: "🔑 Generate & Send Key", callback_data: `approve_access_${telegramId}` }],
    [{ text: "❌ Decline Request", callback_data: `decline_access_${telegramId}` }],
  ],

  backToMenu: (): InlineKeyboard => [
    [{ text: "⬅️ Back to Menu", callback_data: "menu" }],
  ],

  platformCategories: (): InlineKeyboard => [
    [
      { text: "💹 Forex", callback_data: "category_forex" },
      { text: "📈 Binary", callback_data: "category_binary" },
    ],
    [{ text: "₿ Crypto", callback_data: "category_crypto" }],
    [{ text: "⬅️ Back to Menu", callback_data: "menu" }],
  ],

  platformList: (platforms: Platform[], category: string): InlineKeyboard => {
    const buttons: InlineKeyboard = platforms.map(p => [
      { text: `🏦 ${p.name}`, callback_data: `platform_${p.id}` },
    ]);
    buttons.push([{ text: "⬅️ Back", callback_data: "refer_program" }]);
    return buttons;
  },

  platformActions: (platform: Platform, hasAccount: boolean, hasRequest: boolean, requestStatus?: string): InlineKeyboard => {
    const buttons: InlineKeyboard = [];

    if (!hasAccount) {
      buttons.push([{ text: "📝 Create Account", callback_data: "create_account" }]);
    } else if (!hasRequest) {
      buttons.push([{ text: "🚀 Start Program", callback_data: `start_program_${platform.id}` }]);
    } else if (requestStatus === "approved") {
      buttons.push([{ text: "🔗 View Referral Link", callback_data: `view_link_${platform.id}` }]);
    } else if (requestStatus === "declined") {
      buttons.push([{ text: "🔄 Reapply", callback_data: `start_program_${platform.id}` }]);
    }

    buttons.push([{ text: "ℹ️ More Info", callback_data: `info_${platform.id}` }]);
    buttons.push([{ text: "⬅️ Back", callback_data: `category_${platform.category}` }]);

    return buttons;
  },

  confirmStartProgram: (platformId: string): InlineKeyboard => [
    [
      { text: "✅ Confirm", callback_data: `confirm_program_${platformId}` },
      { text: "❌ Cancel", callback_data: `platform_${platformId}` },
    ],
  ],

  withdrawalMenu: (availableBalance: number, hasPin: boolean = false): InlineKeyboard => {
    const buttons: InlineKeyboard = [];
    buttons.push([{ text: "🔹 Make New Request", callback_data: "make_withdrawal_request" }]);
    buttons.push([{ text: "🎁 Redeem Gift Code", callback_data: "redeem_gift_code" }]);
    buttons.push([{ text: hasPin ? "🔐 Change PIN" : "🔐 Set Security PIN", callback_data: "set_withdrawal_pin" }]);
    buttons.push([{ text: "🔄 Refresh Balance", callback_data: "withdrawal" }]);
    buttons.push([{ text: "📜 Withdrawal History", callback_data: "withdrawal_history" }]);
    buttons.push([{ text: "🆘 Contact Support", url: "https://t.me/TeieAd" }]);
    buttons.push([{ text: "⬅️ Back to Menu", callback_data: "menu" }]);
    return buttons;
  },
  
  pinActions: (): InlineKeyboard => [
    [{ text: "❌ Cancel", callback_data: "withdrawal" }],
  ],
  
  pinVerification: (): InlineKeyboard => [
    [{ text: "❌ Cancel Withdrawal", callback_data: "withdrawal" }],
  ],

  paymentMethods: (): InlineKeyboard => [
    [{ text: "🪙 Crypto", callback_data: "payment_crypto" }],
    [{ text: "💳 UPI", callback_data: "payment_upi" }],
    [{ text: "⬅️ Back", callback_data: "withdrawal" }],
  ],

  cryptoChainSelect: (): InlineKeyboard => [
    [{ text: "TRC20", callback_data: "chain_trc20" }],
    [{ text: "BEP20", callback_data: "chain_bep20" }],
    [{ text: "⬅️ Back", callback_data: "make_withdrawal_request" }],
  ],

  withdrawalConfirm: (): InlineKeyboard => [
    [
      { text: "✅ Confirm", callback_data: "confirm_withdrawal" },
      { text: "❌ Cancel", callback_data: "cancel_withdrawal" },
    ],
  ],

  withdrawalBack: (backTo: string): InlineKeyboard => [
    [{ text: "⬅️ Back", callback_data: backTo }],
  ],

  adminPanel: (): InlineKeyboard => [
    [
      { text: "📊 Global Stats", callback_data: "admin_stats" },
      { text: "👥 All Users", callback_data: "admin_users" },
    ],
    [
      { text: "📊 Platform Users", callback_data: "admin_platform_users" },
      { text: "🔗 Platform Requests", callback_data: "admin_requests" },
    ],
    [
      { text: "🛡️ Broker Control", callback_data: "admin_broker_panel" },
      { text: "🎁 Gift Codes", callback_data: "admin_gift_codes" },
    ],
    [
      { text: "🔐 Generate Key", callback_data: "generate_key" },
      { text: "🔑 View Keys", callback_data: "view_keys" },
    ],
    [
      { text: "💸 Withdrawals", callback_data: "admin_withdrawals" },
      { text: "📣 Broadcast", callback_data: "admin_broadcast" },
    ],
    [
      { text: "➕ Manage Balance", callback_data: "admin_manage_balance" },
      { text: "🔫 Deposit Verify", callback_data: "admin_deposit_verifications" },
    ],
    [
      { text: "🎫 Support Tickets", callback_data: "admin_tickets" },
      { text: "📜 Activity Logs", callback_data: "admin_logs" },
    ],
    [
      { text: "🚫 Ban User", callback_data: "admin_ban" },
      { text: "✅ Unban User", callback_data: "admin_unban" },
    ],
    [
      { text: "📈 Registrations", callback_data: "admin_registrations" },
      { text: "💰 Earnings", callback_data: "admin_earnings" },
    ],
    [
      { text: "🏆 Leaderboard", callback_data: "admin_leaderboard" },
      { text: "⚙️ Bot Settings", callback_data: "admin_settings" },
    ],
  ],

  adminPlatformList: (platforms: Platform[]): InlineKeyboard => {
    const buttons: InlineKeyboard = platforms.map(p => [
      { text: `🏦 ${p.name} Users`, callback_data: `platform_users_${p.id}` },
    ]);
    buttons.push([{ text: "⬅️ Back", callback_data: "admin_panel" }]);
    return buttons;
  },

  adminRequestActions: (requestId: string): InlineKeyboard => [
    [
      { text: "✅ Approve", callback_data: `approve_${requestId}` },
      { text: "❌ Decline", callback_data: `decline_${requestId}` },
    ],
    [{ text: "⬅️ Back", callback_data: "admin_requests" }],
  ],

  adminKeyActions: (): InlineKeyboard => [
    [{ text: "🔑 Generate New Key", callback_data: "generate_key" }],
    [{ text: "📋 View All Keys", callback_data: "view_keys" }],
    [{ text: "⬅️ Back", callback_data: "admin_panel" }],
  ],

  adminPlatformActions: (): InlineKeyboard => [
    [{ text: "➕ Add Platform", callback_data: "add_platform" }],
    [{ text: "📋 View All Platforms", callback_data: "view_platforms" }],
    [{ text: "⬅️ Back", callback_data: "admin_panel" }],
  ],

  adminUserList: (users: TelegramUser[]): InlineKeyboard => {
    const buttons: InlineKeyboard = users.slice(0, 8).map(u => [
      {
        text: `${u.isBanned ? "🚫" : u.isVerified ? "✅" : "⏳"} ${u.fullName || u.telegramUsername || "User"}`,
        callback_data: `admin_user_${u.id}`,
      },
    ]);
    buttons.push([{ text: "⬅️ Back", callback_data: "admin_panel" }]);
    return buttons;
  },

  adminUserActions: (user: TelegramUser): InlineKeyboard => {
    const buttons: InlineKeyboard = [];
    if (user.isBanned) {
      buttons.push([{ text: "✅ Unban User", callback_data: `unban_${user.id}` }]);
    } else {
      buttons.push([{ text: "🚫 Ban User", callback_data: `ban_${user.id}` }]);
    }
    buttons.push([{ text: "📜 View Activity", callback_data: `activity_${user.id}` }]);
    buttons.push([{ text: "⬅️ Back", callback_data: "admin_users" }]);
    return buttons;
  },

  adminPendingRequests: (requests: Array<{ request: ProgramRequest; user: TelegramUser; platform: Platform }>): InlineKeyboard => {
    const buttons: InlineKeyboard = requests.slice(0, 8).map(r => [
      {
        text: `📋 ${r.user.fullName || r.user.telegramUsername} - ${r.platform.name}`,
        callback_data: `request_${r.request.id}`,
      },
    ]);
    buttons.push([{ text: "⬅️ Back", callback_data: "admin_panel" }]);
    return buttons;
  },

  adminWithdrawalList: (withdrawals: Array<{ withdrawal: Withdrawal; user: TelegramUser }>): InlineKeyboard => {
    const buttons: InlineKeyboard = withdrawals.slice(0, 8).map(w => [
      {
        text: `💳 $${w.withdrawal.amount} - ${w.user.fullName || w.user.telegramUsername}`,
        callback_data: `withdrawal_${w.withdrawal.id}`,
      },
    ]);
    buttons.push([{ text: "⬅️ Back", callback_data: "admin_panel" }]);
    return buttons;
  },

  adminWithdrawalActions: (withdrawalId: string): InlineKeyboard => [
    [{ text: "✅ Approve & Mark Paid", callback_data: `approve_withdrawal_${withdrawalId}` }],
    [{ text: "❌ Reject Withdrawal", callback_data: `decline_withdrawal_${withdrawalId}` }],
    [{ text: "⬅️ Back", callback_data: "admin_withdrawals" }],
  ],

  backToAdmin: (): InlineKeyboard => [
    [{ text: "⬅️ Back to Admin", callback_data: "admin_panel" }],
  ],

  adminAccessRequest: (telegramId: string): InlineKeyboard => [
    [{ text: "✅ Generate & Send Key", callback_data: `send_key_${telegramId}` }],
    [{ text: "❌ Decline Request", callback_data: `decline_access_${telegramId}` }],
  ],

  platformCategorySelect: (): InlineKeyboard => [
    [{ text: "💹 Forex", callback_data: "new_platform_forex" }],
    [{ text: "📈 Binary", callback_data: "new_platform_binary" }],
    [{ text: "₿ Crypto", callback_data: "new_platform_crypto" }],
    [{ text: "❌ Cancel", callback_data: "admin_platforms" }],
  ],

  cancelAction: (backTo: string): InlineKeyboard => [
    [{ text: "❌ Cancel", callback_data: backTo }],
  ],

  broadcastConfirm: (): InlineKeyboard => [
    [
      { text: "✅ Send", callback_data: "send_broadcast" },
      { text: "❌ Cancel", callback_data: "admin_panel" },
    ],
  ],

  adminLeaderboardPanel: (): InlineKeyboard => [
    [{ text: "🔄 Refresh Leaderboard", callback_data: "admin_refresh_leaderboard" }],
    [{ text: "➕ Add Manual Ranker", callback_data: "admin_add_manual_ranker" }],
    [{ text: "📋 View Manual Rankers", callback_data: "admin_view_manual_rankers" }],
    [
      { text: "🙈 Hide User", callback_data: "admin_leaderboard_hide_list" },
      { text: "🧊 Freeze User", callback_data: "admin_leaderboard_freeze_list" },
    ],
    [
      { text: "👁️ Hidden Users", callback_data: "admin_leaderboard_hidden" },
      { text: "🔥 Frozen Users", callback_data: "admin_leaderboard_frozen" },
    ],
    [{ text: "⬅️ Back to Admin", callback_data: "admin_panel" }],
  ],

  adminLeaderboardUserList: (users: TelegramUser[], action: "hide" | "show" | "freeze" | "unfreeze"): InlineKeyboard => {
    const buttons: InlineKeyboard = users.slice(0, 8).map(u => [
      {
        text: `${u.fullName || u.telegramUsername || "User"}`,
        callback_data: `leaderboard_${action}_${u.id}`,
      },
    ]);
    buttons.push([{ text: "⬅️ Back", callback_data: "admin_leaderboard" }]);
    return buttons;
  },

  adminLeaderboardUserActions: (user: TelegramUser): InlineKeyboard => {
    const buttons: InlineKeyboard = [];
    if (user.hideFromLeaderboard) {
      buttons.push([{ text: "👁️ Show on Leaderboard", callback_data: `leaderboard_show_${user.id}` }]);
    } else {
      buttons.push([{ text: "🙈 Hide from Leaderboard", callback_data: `leaderboard_hide_${user.id}` }]);
    }
    if (user.freezeEarnings) {
      buttons.push([{ text: "🔥 Unfreeze Earnings", callback_data: `leaderboard_unfreeze_${user.id}` }]);
    } else {
      buttons.push([{ text: "🧊 Freeze Earnings", callback_data: `leaderboard_freeze_${user.id}` }]);
    }
    buttons.push([{ text: "⬅️ Back", callback_data: "admin_leaderboard" }]);
    return buttons;
  },

  manualRankSelect: (): InlineKeyboard => [
    [
      { text: "🥇 Rank #1", callback_data: "manual_rank_1" },
      { text: "🥈 Rank #2", callback_data: "manual_rank_2" },
    ],
    [
      { text: "🥉 Rank #3", callback_data: "manual_rank_3" },
      { text: "🔥 Rank #4", callback_data: "manual_rank_4" },
    ],
    [{ text: "🔥 Rank #5", callback_data: "manual_rank_5" }],
    [{ text: "❌ Cancel", callback_data: "admin_leaderboard" }],
  ],

  manualRankersView: (entries: ManualLeaderboardEntry[]): InlineKeyboard => {
    const buttons: InlineKeyboard = entries.map(e => [
      { text: `❌ #${e.forcedRank}: ${e.traderName}`, callback_data: `remove_manual_${e.id}` },
    ]);
    buttons.push([{ text: "⬅️ Back", callback_data: "admin_leaderboard" }]);
    return buttons;
  },

  cancelManualRanker: (): InlineKeyboard => [
    [{ text: "❌ Cancel", callback_data: "admin_leaderboard" }],
  ],

  // Balance Management
  adminBalanceActions: (userId: string): InlineKeyboard => [
    [{ text: "➕ Add Balance", callback_data: `balance_add_${userId}` }],
    [{ text: "➖ Deduct Balance", callback_data: `balance_deduct_${userId}` }],
    [{ text: "⬅️ Back", callback_data: "admin_manage_balance" }],
  ],

  balanceConfirm: (userId: string, action: string, amount: string): InlineKeyboard => [
    [
      { text: "✅ Confirm", callback_data: `confirm_balance_${action}_${userId}_${amount}` },
      { text: "❌ Cancel", callback_data: "admin_panel" },
    ],
  ],

  cancelBalanceAction: (): InlineKeyboard => [
    [{ text: "❌ Cancel", callback_data: "admin_panel" }],
  ],

  // Gift Code Management
  adminGiftCodesPanel: (): InlineKeyboard => [
    [{ text: "➕ Create Gift Code", callback_data: "admin_create_gift_code" }],
    [{ text: "📋 View Active Codes", callback_data: "admin_view_active_codes" }],
    [{ text: "📜 View All Codes", callback_data: "admin_view_all_codes" }],
    [{ text: "⬅️ Back to Admin", callback_data: "admin_panel" }],
  ],

  giftCodesList: (codes: GiftCode[], showDisable: boolean): InlineKeyboard => {
    const buttons: InlineKeyboard = codes.slice(0, 8).map(c => [
      { 
        text: `${c.isActive ? "✅" : "❌"} ${c.code} - $${c.amount}`, 
        callback_data: showDisable ? `view_gift_${c.id}` : `view_gift_${c.id}` 
      },
    ]);
    buttons.push([{ text: "⬅️ Back", callback_data: "admin_gift_codes" }]);
    return buttons;
  },

  giftCodeActions: (codeId: string, isActive: boolean): InlineKeyboard => [
    isActive 
      ? [{ text: "🚫 Disable Code", callback_data: `disable_gift_${codeId}` }]
      : [{ text: "✅ Enable Code", callback_data: `enable_gift_${codeId}` }],
    [{ text: "⬅️ Back", callback_data: "admin_view_all_codes" }],
  ],

  cancelGiftCode: (): InlineKeyboard => [
    [{ text: "❌ Cancel", callback_data: "admin_gift_codes" }],
  ],

  redeemGiftCodeBack: (): InlineKeyboard => [
    [{ text: "⬅️ Back", callback_data: "withdrawal" }],
  ],

  // Broker Hub Keyboards
  brokerHubMain: (): InlineKeyboard => [
    [{ text: "📋 Browse Brokers", callback_data: "browse_brokers" }],
    [{ text: "⚖️ Compare Brokers", callback_data: "compare_brokers" }],
    [{ text: "🤖 Best Broker For Me", callback_data: "best_broker_quiz" }],
    [{ text: "🔙 Back to Main Menu", callback_data: "menu" }],
  ],

  brokerCategoryFilter: (): InlineKeyboard => [
    [
      { text: "📊 All", callback_data: "brokers_all" },
      { text: "💹 Forex", callback_data: "brokers_forex" },
    ],
    [
      { text: "📈 Binary", callback_data: "brokers_binary" },
      { text: "₿ Crypto", callback_data: "brokers_crypto" },
    ],
    [{ text: "🔙 Back to Broker Hub", callback_data: "broker_hub" }],
  ],

  brokerCard: (platform: Platform, hasAccount: boolean, hasRequest: boolean, requestStatus?: string): InlineKeyboard => {
    const buttons: InlineKeyboard = [];
    buttons.push([{ text: "📊 View Details", callback_data: `broker_details_${platform.id}` }]);
    
    const brokerStatus = platform.brokerStatus || "active";
    if (brokerStatus !== "closed") {
      if (!hasAccount) {
        buttons.push([{ text: "📝 Create Account First", callback_data: "create_account" }]);
      } else if (!hasRequest) {
        buttons.push([{ text: "🚀 Start Program", callback_data: `start_program_${platform.id}` }]);
      } else if (requestStatus === "approved") {
        buttons.push([{ text: "✅ Already Active", callback_data: `view_link_${platform.id}` }]);
      } else if (requestStatus === "pending") {
        buttons.push([{ text: "⏳ Request Pending", callback_data: `broker_details_${platform.id}` }]);
      } else if (requestStatus === "declined") {
        buttons.push([{ text: "🔄 Reapply", callback_data: `start_program_${platform.id}` }]);
      }
    }
    
    buttons.push([{ text: "⬅️ Back", callback_data: "browse_brokers" }]);
    return buttons;
  },

  brokerDetails: (platform: Platform, hasAccount: boolean, hasRequest: boolean, requestStatus?: string): InlineKeyboard => {
    const buttons: InlineKeyboard = [];
    
    const brokerStatus = platform.brokerStatus || "active";
    if (brokerStatus !== "closed") {
      if (!hasAccount) {
        buttons.push([{ text: "📝 Create Account First", callback_data: "create_account" }]);
      } else if (!hasRequest) {
        buttons.push([{ text: "🚀 Start Program", callback_data: `start_program_${platform.id}` }]);
      } else if (requestStatus === "approved") {
        buttons.push([{ text: "🔗 View Referral Link", callback_data: `view_link_${platform.id}` }]);
      } else if (requestStatus === "pending") {
        buttons.push([{ text: "⏳ Request Pending", callback_data: "broker_hub" }]);
      } else if (requestStatus === "declined") {
        buttons.push([{ text: "🔄 Reapply", callback_data: `start_program_${platform.id}` }]);
      }
    }
    
    buttons.push([{ text: "🔙 Back to Broker Hub", callback_data: "broker_hub" }]);
    return buttons;
  },

  // Compare brokers
  compareBrokerSelect: (platforms: Platform[], step: number, selectedId?: string): InlineKeyboard => {
    const buttons: InlineKeyboard = platforms
      .filter(p => p.id !== selectedId)
      .slice(0, 8)
      .map(p => {
        const status = p.brokerStatus || "active";
        const badge = status === "active" ? "🟢" : status === "limited" ? "🟡" : "🔴";
        return [{ text: `${badge} ${p.name}`, callback_data: `compare_select_${step}_${p.id}` }];
      });
    buttons.push([{ text: "🔙 Back to Broker Hub", callback_data: "broker_hub" }]);
    return buttons;
  },

  comparisonResult: (platformA: Platform, platformB: Platform): InlineKeyboard => [
    [
      { text: `🚀 Start ${platformA.name}`, callback_data: `start_program_${platformA.id}` },
    ],
    [
      { text: `🚀 Start ${platformB.name}`, callback_data: `start_program_${platformB.id}` },
    ],
    [{ text: "🔁 Compare Again", callback_data: "compare_brokers" }],
    [{ text: "🔙 Back to Broker Hub", callback_data: "broker_hub" }],
  ],

  // Quiz keyboards
  quizExperience: (): InlineKeyboard => [
    [{ text: "🌱 Beginner", callback_data: "quiz_exp_beginner" }],
    [{ text: "📈 Intermediate", callback_data: "quiz_exp_intermediate" }],
    [{ text: "🏆 Pro", callback_data: "quiz_exp_pro" }],
    [{ text: "❌ Cancel", callback_data: "broker_hub" }],
  ],

  quizCapital: (): InlineKeyboard => [
    [{ text: "💵 Under $50", callback_data: "quiz_cap_low" }],
    [{ text: "💵💵 $50 - $200", callback_data: "quiz_cap_medium" }],
    [{ text: "💵💵💵 $200+", callback_data: "quiz_cap_high" }],
    [{ text: "❌ Cancel", callback_data: "broker_hub" }],
  ],

  quizStyle: (): InlineKeyboard => [
    [{ text: "📡 Signals", callback_data: "quiz_style_signals" }],
    [{ text: "🎯 Manual Trading", callback_data: "quiz_style_manual" }],
    [{ text: "📊 Long-term", callback_data: "quiz_style_longterm" }],
    [{ text: "❌ Cancel", callback_data: "broker_hub" }],
  ],

  quizResult: (platform: Platform): InlineKeyboard => [
    [{ text: "🚀 Start Program", callback_data: `start_program_${platform.id}` }],
    [{ text: "🔁 Retake Quiz", callback_data: "best_broker_quiz" }],
    [{ text: "🔙 Back to Broker Hub", callback_data: "broker_hub" }],
  ],

  // Admin Broker Control Panel
  adminBrokerPanel: (): InlineKeyboard => [
    [{ text: "➕ Add New Broker", callback_data: "admin_add_broker" }],
    [{ text: "✏️ Edit Broker", callback_data: "admin_edit_broker_list" }],
    [{ text: "🔄 Change Broker Status", callback_data: "admin_broker_status_list" }],
    [{ text: "💰 Set Earnings Potential", callback_data: "admin_broker_earnings_list" }],
    [{ text: "📊 View Broker Stats", callback_data: "admin_broker_stats" }],
    [{ text: "🔙 Back to Admin", callback_data: "admin_panel" }],
  ],

  adminBrokerList: (platforms: Platform[], action: string): InlineKeyboard => {
    const buttons: InlineKeyboard = platforms.slice(0, 10).map(p => {
      const status = p.brokerStatus || "active";
      const badge = status === "active" ? "🟢" : status === "limited" ? "🟡" : "🔴";
      return [{ text: `${badge} ${p.name}`, callback_data: `${action}_${p.id}` }];
    });
    buttons.push([{ text: "🔙 Back", callback_data: "admin_broker_panel" }]);
    return buttons;
  },

  adminBrokerStatusSelect: (platformId: string): InlineKeyboard => [
    [{ text: "🟢 Active", callback_data: `set_status_active_${platformId}` }],
    [{ text: "🟡 Limited", callback_data: `set_status_limited_${platformId}` }],
    [{ text: "🔴 Closed", callback_data: `set_status_closed_${platformId}` }],
    [{ text: "🔙 Back", callback_data: "admin_broker_status_list" }],
  ],

  adminBrokerEarningsSelect: (platformId: string): InlineKeyboard => [
    [{ text: "💵 Low", callback_data: `set_earnings_low_${platformId}` }],
    [{ text: "💵💵 Medium", callback_data: `set_earnings_medium_${platformId}` }],
    [{ text: "💵💵💵 High", callback_data: `set_earnings_high_${platformId}` }],
    [{ text: "🔙 Back", callback_data: "admin_broker_earnings_list" }],
  ],

  adminBrokerEditFields: (platformId: string): InlineKeyboard => [
    [{ text: "📝 Name", callback_data: `edit_broker_name_${platformId}` }],
    [{ text: "📂 Category", callback_data: `edit_broker_category_${platformId}` }],
    [{ text: "💰 Min Deposit", callback_data: `edit_broker_deposit_${platformId}` }],
    [{ text: "📈 Commission", callback_data: `edit_broker_commission_${platformId}` }],
    [{ text: "🎯 Best For", callback_data: `edit_broker_bestfor_${platformId}` }],
    [{ text: "⚡ Withdrawal Speed", callback_data: `edit_broker_withdrawal_${platformId}` }],
    [{ text: "💵 Payout %", callback_data: `edit_broker_payout_${platformId}` }],
    [{ text: "📄 Description", callback_data: `edit_broker_description_${platformId}` }],
    [{ text: "🔙 Back", callback_data: "admin_edit_broker_list" }],
  ],

  adminBrokerCategorySelect: (platformId: string): InlineKeyboard => [
    [{ text: "💹 Forex", callback_data: `broker_cat_forex_${platformId}` }],
    [{ text: "📈 Binary", callback_data: `broker_cat_binary_${platformId}` }],
    [{ text: "₿ Crypto", callback_data: `broker_cat_crypto_${platformId}` }],
    [{ text: "🔙 Back", callback_data: `admin_edit_broker_${platformId}` }],
  ],

  cancelBrokerEdit: (platformId: string): InlineKeyboard => [
    [{ text: "❌ Cancel", callback_data: `admin_edit_broker_${platformId}` }],
  ],

  cancelBrokerAdd: (): InlineKeyboard => [
    [{ text: "❌ Cancel", callback_data: "admin_broker_panel" }],
  ],

  // Deposit Verification Keyboards
  depositVerifyButton: (): InlineKeyboard => [
    [{ text: "🔫 Verify Deposit", callback_data: "verify_deposit" }],
  ],

  depositVerifyBack: (): InlineKeyboard => [
    [{ text: "⬅️ Back", callback_data: "menu" }],
  ],

  depositPlatformSelect: (platforms: Platform[]): InlineKeyboard => {
    const buttons: InlineKeyboard = [];
    platforms.forEach(p => {
      buttons.push([{ text: `${p.name}`, callback_data: `deposit_platform_${p.id}` }]);
    });
    buttons.push([{ text: "⬅️ Back", callback_data: "menu" }]);
    return buttons;
  },

  adminDepositVerificationActions: (verificationId: string): InlineKeyboard => [
    [{ text: "✅ Registered", callback_data: `deposit_registered_${verificationId}` }],
    [{ text: "❌ Not Registered", callback_data: `deposit_not_registered_${verificationId}` }],
    [{ text: "⬅️ Back", callback_data: "admin_deposit_verifications" }],
  ],

  adminDepositList: (verifications: Array<{ verification: DepositVerification; user: TelegramUser; platform?: Platform | null }>): InlineKeyboard => {
    const buttons: InlineKeyboard = verifications.slice(0, 8).map(v => [
      {
        text: `🔫 ${v.user.fullName || v.user.telegramUsername || "User"} - ${v.platform?.name || "N/A"}`,
        callback_data: `verify_request_${v.verification.id}`,
      },
    ]);
    buttons.push([{ text: "⬅️ Back", callback_data: "admin_panel" }]);
    return buttons;
  },

  cancelDepositVerify: (): InlineKeyboard => [
    [{ text: "❌ Cancel", callback_data: "admin_panel" }],
  ],
};
