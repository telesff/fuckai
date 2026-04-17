import { storage } from "./storage";
import { bot } from "./bot/index";
import type { Commission } from "@shared/schema";

const ADMIN_TELEGRAM_ID = process.env.ADMIN_TELEGRAM_ID;

async function sendWeeklyReportsToUsers() {
  console.log("[Scheduler] Running weekly reports...");
  
  try {
    const users = await storage.getVerifiedUsers();
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    
    for (const user of users) {
      // Skip if report was sent recently (within 6 days)
      if (user.lastWeeklyReport && new Date(user.lastWeeklyReport) > oneWeekAgo) {
        continue;
      }
      
      try {
        // Get user stats
        const commissions = await storage.getCommissionsByUser(user.id);
        const referrals = await storage.getReferralsByUser(user.id);
        const withdrawals = await storage.getWithdrawalsByUser(user.id);
        const userBalance = await storage.getUserBalance(user.id);
        
        // Calculate weekly stats
        const weeklyCommissions = commissions.filter(c => 
          c.createdAt && new Date(c.createdAt) >= oneWeekAgo
        );
        const weeklyEarnings = weeklyCommissions.reduce((sum, c) => sum + parseFloat(c.amount || "0"), 0);
        const weeklyReferrals = referrals.filter(r => 
          r.createdAt && new Date(r.createdAt) >= oneWeekAgo
        ).length;
        const totalBalance = parseFloat(userBalance?.balance || "0");
        const totalEarnings = commissions.reduce((sum, c) => sum + parseFloat(c.amount || "0"), 0);
        const pendingWithdrawals = withdrawals
          .filter(w => w.status === "pending")
          .reduce((sum, w) => sum + parseFloat(w.amount || "0"), 0);
        const completedWithdrawals = withdrawals
          .filter(w => w.status === "completed")
          .reduce((sum, w) => sum + parseFloat(w.amount || "0"), 0);
        
        // Get top performing platform this week
        const platformStats: Record<string, number> = {};
        for (const c of weeklyCommissions) {
          if (c.platformId) {
            platformStats[c.platformId] = (platformStats[c.platformId] || 0) + parseFloat(c.amount || "0");
          }
        }
        let topPlatformName = "N/A";
        let topPlatformEarnings = 0;
        for (const [platformId, earnings] of Object.entries(platformStats)) {
          if (earnings > topPlatformEarnings) {
            const platform = await storage.getPlatform(platformId);
            topPlatformName = platform?.name || "Unknown";
            topPlatformEarnings = earnings;
          }
        }
        
        const weekStart = new Date(oneWeekAgo);
        const weekEnd = new Date();
        
        const reportMessage = `📊 *WEEKLY PERFORMANCE REPORT*
━━━━━━━━━━━━━━

👋 Hi ${user.fullName || user.telegramUsername || "Partner"}!

📅 *Week:* ${weekStart.toLocaleDateString()} - ${weekEnd.toLocaleDateString()}

━━━━━━━━━━━━━━
💰 *EARNINGS SUMMARY*
━━━━━━━━━━━━━━
├ 📈 This Week: *$${weeklyEarnings.toFixed(2)}*
├ 💵 Total Earnings: $${totalEarnings.toFixed(2)}
├ 💳 Available Balance: $${totalBalance.toFixed(2)}
├ ⏳ Pending Withdrawals: $${pendingWithdrawals.toFixed(2)}
└ ✅ Total Withdrawn: $${completedWithdrawals.toFixed(2)}

━━━━━━━━━━━━━━
👥 *REFERRALS*
━━━━━━━━━━━━━━
├ 📊 New This Week: ${weeklyReferrals}
└ 📈 Total Referrals: ${referrals.length}

━━━━━━━━━━━━━━
🏆 *TOP PERFORMER*
━━━━━━━━━━━━━━
${topPlatformEarnings > 0 ? `└ ${topPlatformName}: $${topPlatformEarnings.toFixed(2)}` : "└ No earnings this week"}

━━━━━━━━━━━━━━

${weeklyEarnings > 0 ? "🎉 Great job this week! Keep up the momentum!" : "💪 Let's make next week even better!"}

_Sent automatically every Monday_`;

        await bot.sendMessage(parseInt(user.telegramId), reportMessage, { parse_mode: "Markdown" });
        
        // Update last report timestamp
        await storage.updateTelegramUser(user.id, { lastWeeklyReport: new Date() });
        
        console.log(`[Scheduler] Weekly report sent to ${user.telegramUsername || user.telegramId}`);
        
        // Small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 100));
      } catch (e) {
        console.error(`[Scheduler] Failed to send weekly report to user ${user.id}:`, e);
      }
    }
    
    console.log("[Scheduler] Weekly reports completed");
  } catch (e) {
    console.error("[Scheduler] Error running weekly reports:", e);
  }
}

async function sendDailyAdminSummary() {
  if (!ADMIN_TELEGRAM_ID) return;
  
  console.log("[Scheduler] Running daily admin summary...");
  
  try {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    yesterday.setHours(0, 0, 0, 0);
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Get all users
    const allUsers = await storage.getAllTelegramUsers();
    const verifiedUsers = allUsers.filter(u => u.isVerified);
    
    // Yesterday's signups
    const yesterdaySignups = allUsers.filter(u => 
      u.createdAt && new Date(u.createdAt) >= yesterday && new Date(u.createdAt) < today
    );
    
    // Get all deposit verifications
    const pendingDeposits = await storage.getPendingDepositVerifications();
    
    // Get all withdrawals
    const withdrawals = await storage.getAllWithdrawals();
    const pendingWithdrawals = withdrawals.filter(w => w.status === "pending");
    const yesterdayWithdrawals = withdrawals.filter(w => 
      w.createdAt && new Date(w.createdAt) >= yesterday && new Date(w.createdAt) < today
    );
    const yesterdayApproved = yesterdayWithdrawals.filter(w => w.status === "completed" || w.status === "approved");
    const yesterdayPending = yesterdayWithdrawals.filter(w => w.status === "pending");
    const yesterdayWithdrawalAmount = yesterdayWithdrawals.reduce((sum, w) => sum + parseFloat(w.amount || "0"), 0);
    
    // Get commissions
    const allCommissions: Commission[] = await storage.getAllCommissions();
    const yesterdayCommissions = allCommissions.filter((c: Commission) => 
      c.createdAt && new Date(c.createdAt) >= yesterday && new Date(c.createdAt) < today
    );
    const yesterdayEarnings = yesterdayCommissions.reduce((sum: number, c: Commission) => sum + parseFloat(c.amount || "0"), 0);
    
    // Get program requests
    const requests = await storage.getAllProgramRequests();
    const pendingRequests = requests.filter(r => r.status === "pending");
    const yesterdayRequests = requests.filter(r => 
      r.createdAt && new Date(r.createdAt) >= yesterday && new Date(r.createdAt) < today
    );
    
    // Get support tickets
    const openTickets = await storage.getSupportTicketsByStatus("open");
    const inProgressTickets = await storage.getSupportTicketsByStatus("in_progress");
    
    const summaryMessage = `📊 *DAILY ADMIN SUMMARY*
━━━━━━━━━━━━━━

📅 *Date:* ${yesterday.toLocaleDateString()}

━━━━━━━━━━━━━━
👥 *USER ACTIVITY*
━━━━━━━━━━━━━━
├ 🆕 New Signups Yesterday: *${yesterdaySignups.length}*
├ 👥 Total Users: ${allUsers.length}
└ ✅ Verified Users: ${verifiedUsers.length}

━━━━━━━━━━━━━━
💰 *FINANCIAL OVERVIEW*
━━━━━━━━━━━━━━
├ 💵 Earnings Generated: *$${yesterdayEarnings.toFixed(2)}*
├ 💸 Withdrawal Requests: ${yesterdayWithdrawals.length} ($${yesterdayWithdrawalAmount.toFixed(2)})
├ ⏳ Pending Withdrawals: *${pendingWithdrawals.length}*
└ 🔍 Pending Deposit Verifications: *${pendingDeposits.length}*

━━━━━━━━━━━━━━
📋 *PENDING ACTIONS*
━━━━━━━━━━━━━━
├ 🏦 Program Requests: ${pendingRequests.length}
├ 🎫 Open Tickets: ${openTickets.length}
└ 🔄 In-Progress Tickets: ${inProgressTickets.length}

━━━━━━━━━━━━━━
📈 *REQUESTS*
━━━━━━━━━━━━━━
└ Yesterday's Program Requests: ${yesterdayRequests.length}

━━━━━━━━━━━━━━

${pendingWithdrawals.length > 0 || pendingDeposits.length > 0 || pendingRequests.length > 0 
  ? "⚠️ *Action Required:* You have pending items to review!" 
  : "✅ All caught up!"}

_Sent automatically every morning_`;

    await bot.sendMessage(parseInt(ADMIN_TELEGRAM_ID), summaryMessage, { parse_mode: "Markdown" });
    
    console.log("[Scheduler] Daily admin summary sent");
  } catch (e) {
    console.error("[Scheduler] Error sending daily admin summary:", e);
  }
}

function scheduleJobs() {
  console.log("[Scheduler] Starting scheduled jobs...");
  
  // Check every hour if we need to send reports
  setInterval(async () => {
    const now = new Date();
    const hour = now.getHours();
    const dayOfWeek = now.getDay(); // 0 = Sunday, 1 = Monday
    
    // Daily admin summary at 8 AM
    if (hour === 8) {
      // Only run once per hour (check if already ran)
      const lastRunKey = `admin_summary_${now.toDateString()}`;
      if (!(global as any)[lastRunKey]) {
        (global as any)[lastRunKey] = true;
        await sendDailyAdminSummary();
      }
    }
    
    // Weekly user reports on Monday at 9 AM
    if (dayOfWeek === 1 && hour === 9) {
      const lastRunKey = `weekly_reports_${now.toDateString()}`;
      if (!(global as any)[lastRunKey]) {
        (global as any)[lastRunKey] = true;
        await sendWeeklyReportsToUsers();
      }
    }
  }, 60 * 60 * 1000); // Check every hour
  
  console.log("[Scheduler] Jobs scheduled:");
  console.log("  - Daily Admin Summary: 8:00 AM every day");
  console.log("  - Weekly User Reports: 9:00 AM every Monday");
}

// Export functions for manual triggering
export { scheduleJobs, sendWeeklyReportsToUsers, sendDailyAdminSummary };
