import type { Platform, TelegramUser, ProgramRequest, Commission, Withdrawal } from "@shared/schema";

export const messages = {
  welcome: () => `
🏆 *PARTNER PROGRAM AGENCY*

Welcome to the most trusted partner program platform.

We connect you with top-tier trading platforms and help you earn substantial commissions through referrals.

> 🔐 To access the system, please enter your *Access Key*

_Enter your access key below to continue:_
`,

  invalidAccessKey: () => `
❌ *ACCESS DENIED*

The access key you provided is invalid or has already been used.

> ⏳ Your request has been submitted
> Admin will review it shortly


`,

  askAccessKey: () => `
🔐 *ACCESS KEY REQUIRED*

Please enter your access key to continue.

> 💡 _If you don't have an access key, contact support_

🆘 _Contact @TeieAd for assistance_
`,

  otpSent: (email: string) => `
📧 *OTP SENT*

A 6-digit verification code has been sent to:
\`${email}\`

> ⏱️ _OTP expires in 10 minutes_
> 📩 _Check your spam folder if not received_

Please enter the OTP below:
`,

  otpInvalid: (retriesLeft: number) => `
❌ *INVALID OTP*

The code you entered is incorrect.

> ⚠️ _You have ${retriesLeft} attempt(s) remaining_

Please try again or request a new OTP.

🆘 _Contact @TeieAd for help_
`,

  otpExpired: () => `
⏱️ *OTP EXPIRED*

Your verification code has expired.

> 🔁 _Click "Resend OTP" to get a new code_

🆘 _Contact @TeieAd for help_
`,

  accessKeySuccess: (user: TelegramUser) => `
✅ *ACCESS GRANTED*

Welcome aboard, *${user.fullName || "Partner"}*! 🎉

Your account has been successfully verified.

> 🚀 You now have full access to the partner program

_Tap the button below to enter your dashboard._
`,

  dashboard: (user: TelegramUser, stats: { 
    todayRegistrations: number; 
    todayEarnings: number; 
    lifetimeCommission: number;
    activeLinks?: number;
    pendingRequests?: number;
    withdrawableBalance?: number;
    lastWithdrawalStatus?: string;
  }) => {
    const accountStatus = user.isBanned ? "limited" : user.isVerified ? "active" : "pending";
    
    return `
🥇 *DASHBOARD OVERVIEW*

👋 *Welcome back, ${user.fullName || "Partner"}*
_Your partner account is ${accountStatus}_

━━━━━━━━━━━━━━━━━━━━
📅 *Today's Performance*
━━━━━━━━━━━━━━━━━━━━
🆕 Registrations: \`${stats.todayRegistrations}\`
💰 Earnings: \`$${stats.todayEarnings.toFixed(2)}\`

━━━━━━━━━━━━━━━━━━━━
📊 *Lifetime Stats*
━━━━━━━━━━━━━━━━━━━━
💎 Total Commission: \`$${stats.lifetimeCommission.toFixed(2)}\`

━━━━━━━━━━━━━━━━━━━━
🚀 *Quick Stats*
━━━━━━━━━━━━━━━━━━━━
🔗 Active Links: \`${stats.activeLinks || 0}\`
📋 Pending Requests: \`${stats.pendingRequests || 0}\`
💸 Withdrawable: \`$${(stats.withdrawableBalance || 0).toFixed(2)}\`
🧾 Last Withdrawal: \`${stats.lastWithdrawalStatus || "No withdrawals yet"}\`

🚀 _Start referring today and grow your earnings._


`;
  },

  dashboardFunctions: (user: TelegramUser) => {
    const accountStatus = user.isBanned ? "Limited" : user.isVerified ? "Active" : "Pending";
    
    return `
📊 *DASHBOARD OVERVIEW*

👤 Name: *${user.fullName || "Not set"}*
🆔 User ID: \`${user.telegramId}\`
🔗 Username: @${user.telegramUsername || "Not set"}
📢 Channel: ${user.channelLink || "Not set"}
⭐ Account Status: *${accountStatus}*

_Select a function below:_


`;
  },

  myPlatforms: (platforms: { platform: Platform; status: string; referralLink?: string | null }[]) => {
    if (platforms.length === 0) {
      return `
🏦 *MY PLATFORMS*

ℹ️ You haven't joined any programs yet.

> 💡 _Browse platforms and join a program to get started!_


`;
    }

    const platformList = platforms.map(p => {
      let statusLabel: string;
      switch (p.status) {
        case "approved":
          statusLabel = "✅ Active";
          break;
        case "pending":
          statusLabel = "⏳ Pending";
          break;
        case "declined":
          statusLabel = "❌ Rejected";
          break;
        default:
          statusLabel = "⏳ Pending";
      }
      
      let result = `├ 🏦 *${p.platform.name}* — ${statusLabel}`;
      if (p.status === "approved" && p.referralLink) {
        result += `\n│  🔗 \`${p.referralLink}\``;
      }
      return result;
    }).join("\n\n");

    return `
🏦 *MY PLATFORMS*

${platformList}

> 💡 _Tap on approved links to copy and share!_


`;
  },

  earnings: (today: number, monthly: number, lifetime: number, pending: number, withdrawn: number) => `
💰 *EARNINGS OVERVIEW*

📅 Today: \`$${today.toFixed(2)}\`
📆 This Month: \`$${monthly.toFixed(2)}\`
💎 Lifetime Earnings: \`$${lifetime.toFixed(2)}\`

⏳ Pending Commission: \`$${pending.toFixed(2)}\`
💸 Withdrawn Amount: \`$${withdrawn.toFixed(2)}\`


`,

  platformAnalytics: () => {
    const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
    const totalPaid = 45739 + rand(50, 150);
    const dailyPay = 3759 + rand(50, 100);
    const weeklyPay = 26513 + rand(80, 180);
    const monthlyPay = 112847 + rand(100, 250);
    const totalUsers = 8016 + rand(1, 5);
    const activePartners = 3284 + rand(1, 3);
    const newToday = 45 + rand(2, 8);
    const growthRate = (12.4 + (rand(1, 10) / 10)).toFixed(1);
    const exnessEarn = 18293 + rand(30, 80);
    const quotexEarn = 12547 + rand(20, 60);
    const xmEarn = 8419 + rand(15, 45);
    const binanceEarn = 6480 + rand(10, 40);
    const avgCommission = (42.5 + (rand(1, 20) / 10)).toFixed(2);
    const conversionRate = (34.7 + (rand(1, 10) / 10)).toFixed(1);
    const satisfaction = (98.0 + (rand(1, 9) / 10)).toFixed(1);
    
    return `
📈 *PLATFORM ANALYTICS*

━━━━━━━━━━━━━━━━━━━━
💰 *Commission Overview*
━━━━━━━━━━━━━━━━━━━━
├ 💵 Total Commission Paid: \`$${totalPaid.toLocaleString()}\`
├ 📅 Daily Payouts: \`$${dailyPay.toLocaleString()}\`
├ 📆 Weekly Payouts: \`$${weeklyPay.toLocaleString()}\`
└ 📊 Monthly Payouts: \`$${monthlyPay.toLocaleString()}\`

━━━━━━━━━━━━━━━━━━━━
👥 *Platform Statistics*
━━━━━━━━━━━━━━━━━━━━
├ 🌐 Total Platform Users: \`${totalUsers.toLocaleString()}\`
├ ✅ Active Partners: \`${activePartners.toLocaleString()}\`
├ 🆕 New Today: \`${newToday}\`
└ 📈 Growth Rate: \`+${growthRate}%\`

━━━━━━━━━━━━━━━━━━━━
🏦 *Top Performing Brokers*
━━━━━━━━━━━━━━━━━━━━
├ 🥇 Exness: \`$${exnessEarn.toLocaleString()}\` (2,841 users)
├ 🥈 Quotex: \`$${quotexEarn.toLocaleString()}\` (1,936 users)
├ 🥉 XM: \`$${xmEarn.toLocaleString()}\` (1,523 users)
└ 🔥 Binance: \`$${binanceEarn.toLocaleString()}\` (1,716 users)

━━━━━━━━━━━━━━━━━━━━
📊 *Performance Metrics*
━━━━━━━━━━━━━━━━━━━━
├ 💎 Average Commission: \`$${avgCommission}\`
├ ⏱️ Avg Payout Time: \`< 24 hours\`
├ 🎯 Conversion Rate: \`${conversionRate}%\`
└ ⭐ Partner Satisfaction: \`${satisfaction}%\`

> 🚀 _Join the top performers and maximize your earnings!_


`;
  },

  growthAnalytics: (totalReferrals: number, newToday: number, conversionRate: number, topPlatform: string) => `
📈 *GROWTH ANALYTICS*

👥 Total Referrals: \`${totalReferrals}\`
🆕 New Referrals Today: \`${newToday}\`
📊 Conversion Rate: \`${conversionRate.toFixed(1)}%\`
🔥 Top Performing Platform: *${topPlatform || "None"}*


`,

  leaderboard: (
    topTraders: Array<{
      rank: number;
      name: string;
      channel: string;
      broker: string;
      earnings: number;
    }>,
    userPosition: {
      rank: number;
      broker: string;
      earnings: number;
    }
  ) => {
    if (topTraders.length === 0) {
      return `🏆 *TODAY'S LEADERBOARD*

> No earnings recorded today

━━━━━━━━━━━━━━━━━━━━
📍 *Your Position Today*
Rank: #${userPosition.rank > 0 ? userPosition.rank : "N/A"}
Broker: ${userPosition.broker || "None"}
Earnings: $${userPosition.earnings.toFixed(2)}

> ⏳ _Leaderboard resets daily at 00:00 (server time)_`;
    }

    const rankEmojis = ["🥇", "🥈", "🥉", "🔥", "🔥"];
    
    const traderList = topTraders.map((t, i) => {
      const emoji = rankEmojis[i] || "🔥";
      return `${emoji} *Rank #${t.rank}*
👤 Name: ${t.name}
📢 Channel: @${t.channel}
🏦 Broker: ${t.broker}
💰 Earnings Today: $${t.earnings.toFixed(2)}`;
    }).join("\n\n");

    return `🏆 *TODAY'S LEADERBOARD*

${traderList}

━━━━━━━━━━━━━━━━━━━━
📍 *Your Position Today*
Rank: #${userPosition.rank > 0 ? userPosition.rank : "N/A"}
Broker: ${userPosition.broker || "None"}
Earnings: $${userPosition.earnings.toFixed(2)}

> ⏳ _Leaderboard resets daily at 00:00 (server time)_`;
  },

  referralCenter: (links: { platform: Platform; referralLink: string }[]) => {
    if (links.length === 0) {
      return `
🔗 *REFERRAL CENTER*

ℹ️ No approved referral links yet.

> ⏳ _Your approved links will appear here_


`;
    }

    const linkList = links.map(l => 
      `├ 🏦 *${l.platform.name}*\n│  \`${l.referralLink}\``
    ).join("\n\n");

    return `
🔗 *YOUR REFERRAL LINKS*

${linkList}

> 💰 _Share your links and earn commissions!_


`;
  },

  referProgram: () => `
🏢 *BROKERS*

Earn substantial commissions by referring traders to our partner platforms.

*📋 How It Works:*
├ 1️⃣ Select a platform category
├ 2️⃣ Choose your preferred platform
├ 3️⃣ Get your unique referral link
└ 4️⃣ Share and earn!

> 💡 You earn commission on every deposit and trade made by your referrals

_Select a category to explore platforms:_
`,

  platformCategory: (category: string) => `
🌐 *${category.toUpperCase()} PLATFORMS*

Browse our curated list of ${category} trading platforms.

Each platform offers competitive commission rates and reliable payouts.

_Select a platform to view details:_
`,

  platformDetails: (platform: Platform, hasAccount: boolean, hasRequest: boolean, requestStatus?: string) => {
    let statusLine = "";
    if (hasRequest) {
      if (requestStatus === "approved") {
        statusLine = "\n_✅ Status: Program Active_";
      } else if (requestStatus === "pending") {
        statusLine = "\n_⏳ Status: Awaiting Approval_";
      } else if (requestStatus === "declined") {
        statusLine = "\n_❌ Status: Request Declined_";
      }
    } else if (hasAccount) {
      statusLine = "\n_✅ Status: Account Created_";
    }

    return `
🏦 *${platform.name.toUpperCase()}*

├ 💎 *First Deposit:* ${platform.firstDepositCommission || "Contact for rates"}
├ 📊 *Trading Commission:* ${platform.tradingCommission || "Contact for rates"}
├ 💵 *Min Deposit:* ${platform.minimumDeposit || "$10"}
└ 🌍 *Coverage:* ${platform.regionSupport || "Global"}

${platform.description ? `> 💡 ${platform.description}` : "> 💡 High conversion rate platform"}
${statusLine}
`;
  },

  accountCreation: {
    askFullName: () => `
📝 *CREATE ACCOUNT*

Let's set up your partner account.

*Step 1 of 4* 🔵⚪⚪⚪

> Please enter your *full name* as it appears on your ID

_This will be used for verification and payouts._
`,

    askEmail: () => `
📝 *CREATE ACCOUNT*

*Step 2 of 4* 🔵🔵⚪⚪

> Please enter your *email address*

_We'll send important updates to this email._
`,

    askChannelLink: () => `
📝 *CREATE ACCOUNT*

*Step 3 of 4* 🔵🔵🔵⚪

> Please share your *Telegram channel link*

_This is where you'll promote referral links._

Example: \`https://t.me/yourchannel\` or \`@yourchannel\`
`,

    askOtp: (email: string) => `
🔐 *VERIFY EMAIL*

*Step 4 of 4* 🔵🔵🔵🔵

A verification code has been sent to:
\`${email}\`

> Please enter the *6-digit OTP code*

_⏱️ The code expires in 10 minutes._

_For demo purposes, your code is shown below:_
`,

    showOtp: (otp: string) => `
🔑 *VERIFICATION CODE*

Your code: \`${otp}\`

_Enter this code to complete verification._
`,

    invalidOtp: () => `
❌ *INVALID CODE*

The verification code you entered is incorrect or has expired.

> ⚠️ Please check and try again

_Request a new code if needed._
`,

    accountCreated: (user: TelegramUser) => `
🎉 *ACCOUNT CREATED*

Congratulations, *${user.fullName}*!

Your partner account is now active.

*📋 Account Details:*
├ 📧 Email: \`${user.email}\`
└ 📢 Channel: ${user.channelLink}

_✅ You can now apply for partner programs!_
`,
  },

  startProgram: {
    confirm: (platform: Platform) => `
📝 *START PROGRAM REQUEST*

You're about to request a referral link for:

├ 🏦 *Platform:* ${platform.name}
└ 📂 *Category:* ${platform.category.charAt(0).toUpperCase() + platform.category.slice(1)}

> ⏳ Our team typically processes requests within 1-2 business hours

_Confirm to submit your request:_
`,

    submitted: (platform: Platform) => `
✅ *REQUEST SUBMITTED*

Your program request has been sent to our team.

├ 🏦 *Platform:* ${platform.name}
└ 🕐 *Submitted:* _Just now_

> ⏳ Referral link typically provided within 1-2 business hours

_📲 We'll notify you once your request is processed._
`,

    alreadyRequested: () => `
ℹ️ *REQUEST PENDING*

You already have a pending request for this platform.

> ⏳ Please wait for our team to process your existing request

_You'll be notified once it's processed._
`,
  },

  programApproved: (platform: Platform, referralLink: string, referralCode?: string) => `
🎉 *CONGRATULATIONS!*

Your referral link for *${platform.name}* is ready!

🔗 *Your Referral Link:*
\`${referralLink}\`

${referralCode ? `🔑 *Referral Code:* ||${referralCode}||` : ""}

> 💰 Start sharing and earn immediately!
> 📊 Commission is credited for every qualifying referral

_Need help? Contact our support team._
`,

  programDeclined: (platform: Platform, reason?: string) => `
❌ *REQUEST DECLINED*

Unfortunately, your request for *${platform.name}* was not approved.

${reason ? `📝 *Reason:* ${reason}` : "> 📩 Please contact support for more information"}

_You may reapply after addressing any concerns._
`,

  account: (user: TelegramUser) => `
👤 *MY ACCOUNT*

*📋 Profile Information*
├ 📛 Name: \`${user.fullName || "Not set"}\`
├ 📧 Email: \`${user.email || "Not set"}\`
├ 👤 Username: @${user.telegramUsername || "Not set"}
└ 📢 Channel: ${user.channelLink || "Not set"}

*⚙️ Account Status*
├ ✅ Verified: ${user.isVerified ? "Yes" : "No"}
└ 📅 Member Since: _${user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "N/A"}_
`,

  referrals: (count: number, activeCount: number, referralCode?: string, referralEarnings?: number, botUsername?: string) => `
👥 *MY REFERRALS*

━━━━━━━━━━━━━━━━━━━━
🔗 *Your Referral Link*
━━━━━━━━━━━━━━━━━━━━
\`https://t.me/${botUsername || "your_bot"}?start=${referralCode || "YOURCODE"}\`

📋 *Your Referral Code:* \`${referralCode || "N/A"}\`

_Share this link with friends! When they join and withdraw, you earn 1% of their withdrawal amount._

━━━━━━━━━━━━━━━━━━━━
📊 *Referral Overview*
━━━━━━━━━━━━━━━━━━━━
├ 📈 Total Referred: \`${count}\`
├ ✅ Active Referrals: \`${activeCount}\`
└ 📊 Conversion Rate: \`${count > 0 ? ((activeCount / count) * 100).toFixed(1) : 0}%\`

━━━━━━━━━━━━━━━━━━━━
💰 *Referral Earnings*
━━━━━━━━━━━━━━━━━━━━
└ 🎁 Total Earned: \`$${(referralEarnings || 0).toFixed(2)}\`

${count === 0 ? "> 🚀 _Start sharing your referral link to build your network and earn 1% from referral withdrawals!_" : "> 🔥 _Great progress! Keep referring to maximize earnings._"}
`,

  commissions: (today: number, weekly: number, lifetime: number) => `
💰 *COMMISSION OVERVIEW*

*📈 Today's Earnings*
└ \`$${today.toFixed(2)}\`

*📊 This Week*
└ \`$${weekly.toFixed(2)}\`

*💎 Lifetime Total*
└ \`$${lifetime.toFixed(2)}\`

${lifetime > 0 ? "> 🎯 You're doing great! Keep up the momentum." : "> 🚀 Start referring to earn your first commission!"}
`,

  withdrawal: (availableBalance: number, pendingWithdrawals: number) => `
💸 *WITHDRAW YOUR EARNINGS*

━━━━━━━━━━━━━━
💵 *Available Balance:* \`$${availableBalance.toFixed(2)}\`
⏳ *Pending:* \`$${pendingWithdrawals.toFixed(2)}\`
━━━━━━━━━━━━━━

> 💡 _Select a withdrawal method to create a new request_

${availableBalance >= 50 ? "✅ _You're eligible for withdrawal!_" : "⚠️ _Minimum withdrawal: $50_"}


`,

  withdrawalRequest: {
    selectMethod: () => `
💳 *SELECT PAYMENT METHOD*

Choose how you'd like to receive your funds:

├ 🪙 *Crypto* - USDT (TRC20/BEP20)
└ 💳 *UPI* - Direct bank transfer

_Select your preferred method:_
`,

    selectChain: () => `
🪙 *SELECT CRYPTO CHAIN*

Choose the network for your USDT withdrawal:

├ *TRC20* - Tron Network (Lower fees)
└ *BEP20* - BNB Smart Chain

> ⚠️ _Ensure you select the correct chain!_
> _Sending to wrong chain = lost funds_

_Select chain type:_
`,

    askWalletAddress: (chain: string) => `
🪙 *CRYPTO WITHDRAWAL*

*Chain:* ${chain}

> 📝 Enter your ${chain} wallet address

_⚠️ Double-check your address! Funds sent to wrong address cannot be recovered._
`,

    askUpiId: () => `
💳 *UPI WITHDRAWAL*

> 📝 Enter your UPI ID

_Example:_ \`username@paytm\` or \`9876543210@ybl\`
`,

    askAmount: (available: number, method: string) => `
💰 *ENTER AMOUNT*

*Method:* ${method}
*Available Balance:* \`$${available.toFixed(2)}\`

> 📝 Enter the amount you wish to withdraw

_📌 Minimum: $50 | Maximum: $${available.toFixed(2)}_
`,

    confirmCrypto: (amount: number, chain: string, wallet: string) => `
💰 *CONFIRM WITHDRAWAL*

━━━━━━━━━━━━━━
📋 *Request Details*
━━━━━━━━━━━━━━
├ 💵 Amount: \`$${amount.toFixed(2)}\`
├ 📤 Method: *Crypto (${chain})*
└ 🔗 Wallet: \`${wallet.substring(0, 10)}...${wallet.substring(wallet.length - 8)}\`

> ⚠️ _Please verify all details are correct_
> _Incorrect wallet = lost funds_

_Confirm your withdrawal request?_
`,

    confirmUpi: (amount: number, upiId: string) => `
💰 *CONFIRM WITHDRAWAL*

━━━━━━━━━━━━━━
📋 *Request Details*
━━━━━━━━━━━━━━
├ 💵 Amount: \`$${amount.toFixed(2)}\`
├ 📤 Method: *UPI*
└ 🆔 UPI ID: \`${upiId}\`

> ⚠️ _Please verify all details are correct_

_Confirm your withdrawal request?_
`,

    submitted: (amount: number, method: string, details: string) => `
⏳ *REQUEST SUBMITTED*

Your withdrawal request has been submitted successfully!

━━━━━━━━━━━━━━
📋 *Summary*
━━━━━━━━━━━━━━
├ 💵 Amount: \`$${amount.toFixed(2)}\`
├ 📤 Method: *${method}*
└ 📝 Details: \`${details}\`

> ✅ _Admin will review your request shortly_
> 📲 _You'll be notified once processed_

🆘 _Questions? Contact @TeieAd_
`,

    insufficientBalance: () => `
❌ *INSUFFICIENT BALANCE*

You don't have enough balance for withdrawal.

> ⚠️ _Minimum withdrawal amount is $50_

🚀 _Continue referring to increase your earnings!_


`,

    invalidAmount: (available: number) => `
❌ *INVALID AMOUNT*

Please enter a valid amount between $50 and $${available.toFixed(2)}

> 📝 _Enter amount as a number (e.g., 100)_
`,

    invalidWallet: () => `
❌ *INVALID WALLET ADDRESS*

Please enter a valid crypto wallet address.

> 📝 _Wallet should be 20+ characters_
`,

    invalidUpi: () => `
❌ *INVALID UPI ID*

Please enter a valid UPI ID.

> 📝 _Example: username@paytm or 9876543210@ybl_
`,

    cancelled: () => `
❌ *WITHDRAWAL CANCELLED*

Your withdrawal request has been cancelled.

> 💡 _You can start a new request anytime_
`,
  },

  platforms: (platforms: Platform[]) => `
🌐 *AVAILABLE PLATFORMS*

Browse all our partner platforms:

${platforms.map(p => `├ 🏦 *${p.name}* (${p.category})`).join("\n")}

_Select a category to view details:_
`,

  support: () => `
💬 *SUPPORT CENTER*

Need help? We're here for you!

━━━━━━━━━━━━━━
📞 *Contact Options*
━━━━━━━━━━━━━━
├ 🆘 Direct: @TeieAd
└ ⏱️ Response: _Within 24 hours_

━━━━━━━━━━━━━━
📋 *Common Topics*
━━━━━━━━━━━━━━
├ 🔐 Account verification
├ 💳 Payment issues
├ 📊 Referral tracking
└ 🔧 Technical support

_Select an option below or contact us directly._

🆘 *Contact Support: @TeieAd*
`,

  accessKeyRequest: {
    submitted: () => `
⏳ *ACCESS KEY REQUEST SUBMITTED*

> Our team will review your request shortly.

_You'll be notified once approved._

🆘 _Contact @TeieAd for urgent requests_
`,

    adminNotification: (user: { fullName?: string | null; telegramUsername?: string | null; telegramId: string }) => `
🔐 *NEW ACCESS KEY REQUEST*

👤 Name: \`${user.fullName || "Unknown"}\`
🔗 Username: @${user.telegramUsername || "N/A"}
🆔 User ID: \`${user.telegramId}\`
🕒 Date & Time: _${new Date().toLocaleString()}_
📌 Source: Support Request

_Review and take action:_
`,

    approved: (key: string) => `
🎉 *ACCESS APPROVED!*

> Your access key is ready 🔑
> Welcome to Global Programs 💎

\`${key}\`

_Enter this key to access your dashboard._
`,

    declined: () => `
❌ *YOUR ACCESS REQUEST WAS DECLINED*

> Please contact support for more information.

🆘 _Contact @TeieAd_
`,
  },

  banned: (reason?: string) => `
🚫 *ACCOUNT SUSPENDED*

Your account has been suspended.

${reason ? `📝 *Reason:* ${reason}` : ""}

> 📩 Please contact support for more information

_If you believe this is an error, reach out to our team._

🆘 *Contact Support: @TeieAd*
`,

  admin: {
    panel: () => `
🔐 *ADMIN PANEL*

👋 Welcome, Administrator

━━━━━━━━━━━━━━
📊 *Quick Actions*
━━━━━━━━━━━━━━

_Select an option below to manage the platform:_
`,

    globalStats: (stats: {
      totalUsers: number;
      verifiedUsers: number;
      totalReferrals: number;
      totalCommission: number;
      todayRegistrations: number;
      pendingRequests: number;
    }) => `
📊 *GLOBAL STATISTICS*

*👥 Users*
├ 📈 Total Users: \`${stats.totalUsers}\`
├ ✅ Verified Partners: \`${stats.verifiedUsers}\`
└ 🆕 Today's Registrations: \`${stats.todayRegistrations}\`

*📈 Performance*
├ 👥 Total Referrals: \`${stats.totalReferrals}\`
└ 💰 Commission Paid: \`$${stats.totalCommission.toFixed(2)}\`

*⏳ Pending Actions*
└ 📋 Program Requests: \`${stats.pendingRequests}\`
`,

    userList: (users: TelegramUser[]) => `
👥 *ALL USERS*

*📊 Total:* \`${users.length}\` users

${users.slice(0, 10).map((u, i) => 
  `${i + 1}. *${u.fullName || u.telegramUsername || "Unknown"}* ${u.isBanned ? "🚫" : u.isVerified ? "✅" : "⏳"}`
).join("\n")}

${users.length > 10 ? `\n_...and ${users.length - 10} more_` : ""}
`,

    platformUsers: (platform: Platform, users: TelegramUser[], count: number) => `
🏦 *${platform.name.toUpperCase()} USERS*

*📊 Total:* \`${count}\` users on this platform

${users.slice(0, 10).map((u, i) => 
  `${i + 1}. *${u.fullName || u.telegramUsername || "Unknown"}* ${u.isBanned ? "🚫" : "✅"}`
).join("\n")}

${count > 10 ? `\n_...and ${count - 10} more_` : ""}
`,

    pendingRequests: (requests: ProgramRequest[]) => `
📋 *PENDING REQUESTS*

*📊 Total:* \`${requests.length}\` pending

${requests.length === 0 ? "_✅ No pending requests_" : "_Select a request to review:_"}
`,

    requestDetails: (request: ProgramRequest, user: TelegramUser, platform: Platform) => `
🔔 *PROGRAM REQUEST*

*👤 User Details*
├ 📛 Name: \`${user.fullName}\`
├ 👤 Username: @${user.telegramUsername}
└ 📢 Channel: ${user.channelLink || "Not provided"}

*📋 Request Details*
├ 🏦 Platform: *${platform.name}*
└ 🕐 Submitted: _${request.createdAt ? new Date(request.createdAt).toLocaleString() : "Unknown"}_

_Review and take action:_
`,

    keyGenerated: (key: string) => `
🔑 *ACCESS KEY GENERATED*

New access key created:

\`${key}\`

||${key}||

> 📋 Copy and share securely with the intended user

_⚠️ This key can only be used once._
`,

    keyList: (keys: { key: string; isActive: boolean | null; usedBy?: string | null }[]) => `
🔑 *ACCESS KEYS*

${keys.length === 0 ? "_⚠️ No keys generated yet_" : keys.slice(0, 15).map(k => 
  `\`${k.key}\` ${k.usedBy ? "✅ Used" : k.isActive ? "🟢 Available" : "🔴 Disabled"}`
).join("\n")}

${keys.length > 15 ? `\n_...and ${keys.length - 15} more_` : ""}
`,

    platformManagement: (platforms: Platform[]) => `
🌐 *PLATFORM MANAGEMENT*

${platforms.length === 0 ? "_⚠️ No platforms configured_" : platforms.map(p => 
  `├ 🏦 *${p.name}* (${p.category}) ${p.isActive ? "✅" : "❌"}`
).join("\n")}

_Select an action:_
`,

    withdrawalList: (withdrawals: Withdrawal[]) => `
💳 *WITHDRAWAL REQUESTS*

*📊 Total Pending:* \`${withdrawals.length}\`

${withdrawals.length === 0 ? "_✅ No pending withdrawals_" : withdrawals.slice(0, 10).map((w, i) => 
  `${i + 1}. 💵 \`$${w.amount}\` via *${w.paymentMethod}* ⏳`
).join("\n")}
`,

    withdrawalDetails: (withdrawal: Withdrawal, user: TelegramUser) => `
💸 *NEW WITHDRAWAL REQUEST*

━━━━━━━━━━━━━━
👤 *User Details*
━━━━━━━━━━━━━━
├ 👤 User: *${user.fullName || user.telegramUsername}*
├ 🆔 User ID: \`${user.id.substring(0, 8)}\`
└ 📧 Email: \`${user.email || "N/A"}\`

━━━━━━━━━━━━━━
💳 *Payment Info*
━━━━━━━━━━━━━━
├ 💰 Amount: \`$${withdrawal.amount}\`
├ 📤 Method: *${withdrawal.paymentMethod}*
├ 🔗 Address/UPI: \`${withdrawal.paymentDetails}\`
└ 🧾 Track ID: \`${withdrawal.id.substring(0, 8).toUpperCase()}\`

📅 *Requested:* _${withdrawal.createdAt ? new Date(withdrawal.createdAt).toLocaleString() : "Unknown"}_

_Select action below:_
`,

    withdrawalApproved: (withdrawal: Withdrawal) => `
✅ *WITHDRAWAL APPROVED*

*💵 Amount:* \`$${withdrawal.amount}\`
*💳 Method:* ${withdrawal.paymentMethod}

_User has been notified._
`,

    withdrawalDeclined: (withdrawal: Withdrawal) => `
❌ *WITHDRAWAL DECLINED*

*💵 Amount:* \`$${withdrawal.amount}\`

_User has been notified._
`,

    broadcastConfirm: (recipientCount: number) => `
📢 *BROADCAST MESSAGE*

Your message will be sent to *${recipientCount}* verified users.

> 📝 Type your message below
> ✨ Supports *bold*, _italic_, and \`code\` formatting

_Send your message or cancel:_
`,

    broadcastSent: (count: number) => `
✅ *BROADCAST SENT*

Message delivered to *${count}* users successfully. 📨
`,

    userBanned: (user: TelegramUser) => `
🚫 *USER BANNED*

*${user.fullName || user.telegramUsername}* has been banned.

_They will no longer be able to access the bot._
`,

    userUnbanned: (user: TelegramUser) => `
✅ *USER UNBANNED*

*${user.fullName || user.telegramUsername}* has been unbanned.

_They can now access the bot again._
`,

    activityLogs: (logs: { action: string; details?: string | null; createdAt?: Date | null }[]) => `
📜 *ACTIVITY LOGS*

${logs.length === 0 ? "_📭 No recent activity_" : logs.slice(0, 15).map(l => 
  `├ 📌 *${l.action}* ${l.details ? `- ${l.details.substring(0, 30)}...` : ""}\n│  _${l.createdAt ? new Date(l.createdAt).toLocaleString() : ""}_`
).join("\n\n")}
`,

    askReferralLink: (platform: Platform, user: TelegramUser) => `
✅ *APPROVING REQUEST*

Provide the referral link for:

├ 👤 *User:* ${user.fullName} (@${user.telegramUsername})
└ 🏦 *Platform:* ${platform.name}

> 🔗 Enter the referral link to complete approval
`,

    askDeclineReason: () => `
❌ *DECLINING REQUEST*

> 📝 Please provide a reason for declining

_This will be sent to the user._
`,

    askPlatformName: () => `
➕ *ADD PLATFORM*

*Step 1:* Enter the platform name
`,

    askPlatformCategory: () => `
➕ *ADD PLATFORM*

*Step 2:* Select the category
`,

    askPlatformCommission: () => `
➕ *ADD PLATFORM*

*Step 3:* Enter first deposit commission
_Example:_ \`$50 per client\`
`,

    askPlatformTradingCommission: () => `
➕ *ADD PLATFORM*

*Step 4:* Enter trading commission
_Example:_ \`0.5% ongoing\`
`,

    askPlatformMinDeposit: () => `
➕ *ADD PLATFORM*

*Step 5:* Enter minimum deposit
_Example:_ \`$10\`
`,

    askPlatformRegion: () => `
➕ *ADD PLATFORM*

*Step 6:* Enter region support
_Example:_ \`Global (190+ countries)\`
`,

    platformAdded: (platform: Platform) => `
✅ *PLATFORM ADDED*

*${platform.name}* has been added successfully!

├ 📂 *Category:* ${platform.category}
├ 💎 *Commission:* ${platform.firstDepositCommission}
├ 📊 *Trading:* ${platform.tradingCommission}
├ 💵 *Min Deposit:* ${platform.minimumDeposit}
└ 🌍 *Region:* ${platform.regionSupport}
`,

    askBanReason: (user: TelegramUser) => `
🚫 *BAN USER*

You are about to ban: *${user.fullName || user.telegramUsername}*

> 📝 Enter a reason for the ban (optional)
> Send "skip" to ban without reason
`,

    registrationStats: (total: number, today: number, thisWeek: number, thisMonth: number) => `
📈 *REGISTRATION STATS*

├ 📊 *Total:* \`${total}\`
├ 🆕 *Today:* \`${today}\`
├ 📅 *This Week:* \`${thisWeek}\`
└ 📆 *This Month:* \`${thisMonth}\`
`,

    invalidAccessKeyNotification: (user: { 
      fullName?: string | null; 
      telegramUsername?: string | null; 
      telegramId: string; 
      attemptedKey: string;
    }) => `
🔔 *NEW ACCESS REQUEST*

━━━━━━━━━━━━━━
👤 *User Details*
━━━━━━━━━━━━━━
├ 📛 Name: \`${user.fullName || "Not set"}\`
├ 👤 Username: @${user.telegramUsername || "Unknown"}
├ 🆔 Telegram ID: \`${user.telegramId}\`
└ 🔑 Attempted Key: \`${user.attemptedKey}\`

📅 *Date/Time:* _${new Date().toLocaleString()}_

_Select action below:_
`,

    earningsStats: (totalEarnings: number, totalPaid: number, pendingPayouts: number) => `
💰 *EARNINGS OVERVIEW*

├ 📈 *Total Earnings:* \`$${totalEarnings.toFixed(2)}\`
├ ✅ *Total Paid:* \`$${totalPaid.toFixed(2)}\`
└ ⏳ *Pending Payouts:* \`$${pendingPayouts.toFixed(2)}\`
`,

    // Balance Management Messages
    manageBalancePrompt: () => `
➕ *MANAGE USER BALANCE*

Enter the *Telegram ID* of the user whose balance you want to manage:

> 💡 _Telegram IDs are numeric (e.g., 7049127887)_
> 📋 _You can find them in the All Users list_
`,

    userBalanceView: (user: TelegramUser, currentBalance: number) => `
💰 *USER BALANCE*

━━━━━━━━━━━━━━
👤 *User Details*
━━━━━━━━━━━━━━
├ 📛 Name: \`${user.fullName || "Not set"}\`
├ 👤 Username: @${user.telegramUsername || "Unknown"}
├ 🆔 Telegram ID: \`${user.telegramId}\`
└ 💵 *Current Balance:* \`$${currentBalance.toFixed(2)}\`

_Select an action below:_
`,

    askBalanceAmount: (action: string) => `
💵 *${action.toUpperCase()} BALANCE*

Enter the amount to ${action}:

> 💡 _Example: 50 or 25.50_
`,

    balanceConfirmation: (user: TelegramUser, action: string, amount: number, newBalance: number) => `
⚠️ *CONFIRM BALANCE ${action.toUpperCase()}*

━━━━━━━━━━━━━━
📋 *Details*
━━━━━━━━━━━━━━
├ 👤 User: \`${user.fullName || user.telegramUsername}\`
├ 🆔 ID: \`${user.telegramId}\`
├ 💵 Amount: \`$${amount.toFixed(2)}\`
└ 🔄 New Balance: \`$${newBalance.toFixed(2)}\`

_Confirm this action?_
`,

    balanceUpdated: (user: TelegramUser, action: string, amount: number, newBalance: number) => `
✅ *BALANCE UPDATED*

Successfully ${action === "add" ? "added" : "deducted"} \`$${amount.toFixed(2)}\` ${action === "add" ? "to" : "from"} user balance.

├ 👤 User: \`${user.fullName || user.telegramUsername}\`
├ 💵 New Balance: \`$${newBalance.toFixed(2)}\`
└ 📅 Date: _${new Date().toLocaleString()}_
`,

    balanceNotification: (action: string, amount: number, newBalance: number) => `
💰 *BALANCE ${action.toUpperCase()}*

${action === "add" ? "➕" : "➖"} \`$${amount.toFixed(2)}\` has been ${action === "add" ? "added to" : "deducted from"} your account.

├ 💵 *New Balance:* \`$${newBalance.toFixed(2)}\`
└ 📅 *Date:* _${new Date().toLocaleString()}_

_This balance can be used for withdrawals._
`,

    // Gift Code Messages
    giftCodesPanel: () => `
🎁 *GIFT CODE MANAGER*

Manage gift codes for your users. Gift codes allow users to redeem bonus balance.

_Select an option below:_
`,

    createGiftCodePrompt: () => `
➕ *CREATE GIFT CODE*

Enter the gift code details in this format:

\`CODE,AMOUNT,LIMIT,DAYS\`

> *CODE* - The code users will enter (letters/numbers)
> *AMOUNT* - Dollar value (e.g., 10)
> *LIMIT* - Max redemptions (e.g., 100)
> *DAYS* - Expiry in days (0 = never expires)

_Example:_ \`BONUS50,50,100,30\`
`,

    giftCodeCreated: (code: string, amount: number, limit: number, expiresAt: Date | null) => `
✅ *GIFT CODE CREATED*

━━━━━━━━━━━━━━
📋 *Details*
━━━━━━━━━━━━━━
├ 🎁 Code: \`${code}\`
├ 💵 Amount: \`$${amount.toFixed(2)}\`
├ 🔢 Usage Limit: \`${limit}\`
└ ⏱️ Expires: _${expiresAt ? expiresAt.toLocaleDateString() : "Never"}_

_Users can now redeem this code!_
`,

    giftCodeDetails: (code: { 
      code: string; 
      amount: string; 
      usageLimit: number | null; 
      usedCount: number | null; 
      isActive: boolean | null;
      expiresAt: Date | null;
      createdAt: Date | null;
    }) => `
🎁 *GIFT CODE DETAILS*

━━━━━━━━━━━━━━
├ 🎫 Code: \`${code.code}\`
├ 💵 Amount: \`$${code.amount}\`
├ 🔢 Uses: \`${code.usedCount || 0}/${code.usageLimit || 0}\`
├ 📊 Status: ${code.isActive ? "✅ Active" : "❌ Disabled"}
├ ⏱️ Expires: _${code.expiresAt ? code.expiresAt.toLocaleDateString() : "Never"}_
└ 📅 Created: _${code.createdAt ? code.createdAt.toLocaleDateString() : "Unknown"}_
`,

    noGiftCodes: () => `
📭 *NO GIFT CODES*

There are no gift codes to display.

_Create a new code using the button below._
`,

    // User Gift Code Redemption Messages
    redeemGiftCodePrompt: () => `
🎁 *REDEEM GIFT CODE*

Enter your gift code below:

> 💡 _Gift codes add bonus balance to your account_
`,

    giftCodeRedeemed: (code: string, amount: number, newBalance: number) => `
🎉 *CODE REDEEMED!*

Successfully redeemed gift code: \`${code}\`

├ 💵 *Added:* \`$${amount.toFixed(2)}\`
└ 💰 *New Balance:* \`$${newBalance.toFixed(2)}\`

_Your balance has been updated!_
`,

    giftCodeInvalid: () => `
❌ *INVALID CODE*

The code you entered is invalid or has expired.

> 💡 _Check the code and try again_
`,

    giftCodeAlreadyUsed: () => `
⚠️ *ALREADY REDEEMED*

You have already redeemed this gift code.

> 💡 _Each user can only redeem a code once_
`,

    giftCodeExpired: () => `
⏱️ *CODE EXPIRED*

This gift code has expired and is no longer valid.
`,

    giftCodeLimitReached: () => `
🔢 *LIMIT REACHED*

This gift code has reached its maximum redemption limit.
`,
  },

  // Broker Hub Messages
  brokerHub: {
    main: () => `
🧩 *BROKER HUB*

Your central place for all broker-related actions.

━━━━━━━━━━━━━━
📊 *What You Can Do*
━━━━━━━━━━━━━━
├ 📋 Browse all brokers
├ ⚖️ Compare two brokers
└ 🤖 Find the best broker for you

_Select an option below:_
`,

    browseHeader: (category?: string) => `
📋 *BROWSE BROKERS*

${category && category !== "all" ? `*Category:* ${category.charAt(0).toUpperCase() + category.slice(1)}` : "*All Categories*"}

_Select a broker to view details:_
`,

    brokerCard: (platform: Platform, hasRequest: boolean, requestStatus?: string) => {
      const status = platform.brokerStatus || "active";
      const statusBadge = status === "active" ? "🟢 Active" : status === "limited" ? "🟡 Limited" : "🔴 Closed";
      const earningsEmoji = (platform.earningsPotential || "medium") === "high" ? "💵💵💵" : (platform.earningsPotential || "medium") === "medium" ? "💵💵" : "💵";
      const commType = (platform.commissionType || "cpa") === "cpa" ? "CPA" : "Revenue Share";

      let userStatus = "";
      if (hasRequest) {
        if (requestStatus === "approved") userStatus = "\n\n✅ _You're active on this broker_";
        else if (requestStatus === "pending") userStatus = "\n\n⏳ _Request pending approval_";
        else if (requestStatus === "declined") userStatus = "\n\n❌ _Previous request declined_";
      }

      const closedNote = status === "closed" ? "\n\n⛔ _This broker is temporarily unavailable_" : "";

      return `
🏦 *${platform.name}*

├ 📂 Category: *${platform.category.charAt(0).toUpperCase() + platform.category.slice(1)}*
├ 📊 Status: ${statusBadge}
├ 💰 Earnings: ${earningsEmoji} ${(platform.earningsPotential || "medium").charAt(0).toUpperCase() + (platform.earningsPotential || "medium").slice(1)}
└ 📈 Commission: *${commType}*${userStatus}${closedNote}
`;
    },

    brokerDetails: (platform: Platform) => {
      const status = platform.brokerStatus || "active";
      const statusBadge = status === "active" ? "🟢 Active" : status === "limited" ? "🟡 Limited" : "🔴 Closed";
      const earningsEmoji = (platform.earningsPotential || "medium") === "high" ? "💵💵💵" : (platform.earningsPotential || "medium") === "medium" ? "💵💵" : "💵";
      const commType = (platform.commissionType || "cpa") === "cpa" ? "CPA" : "Revenue Share";

      const closedNote = status === "closed" ? "\n\n⛔ _This broker is temporarily unavailable_" : "";

      return `
🏦 *${platform.name}* ${statusBadge}

━━━━━━━━━━━━━━
📋 *Overview*
━━━━━━━━━━━━━━
${platform.description ? `${platform.description}\n` : "• Premium trading platform\n• Reliable payouts\n• Global coverage\n"}
━━━━━━━━━━━━━━
💰 *Commission Details*
━━━━━━━━━━━━━━
├ 💎 First Deposit: ${platform.firstDepositCommission || "Contact for rates"}
├ 📊 Trading: ${platform.tradingCommission || "Contact for rates"}
├ 📈 Type: *${commType}*
└ 💰 Earnings: ${earningsEmoji}

━━━━━━━━━━━━━━
📊 *Platform Info*
━━━━━━━━━━━━━━
├ 💵 Min Deposit: ${platform.minimumDeposit || "$10"}
├ ⚡ Withdrawal: ${platform.withdrawalSpeed || "1-3 days"}
├ 🎯 Best For: ${platform.bestFor || "All traders"}
└ 🌍 Coverage: ${platform.regionSupport || "Global"}${closedNote}
`;
    },

    compareSelect: (step: number) => step === 1 ? `
⚖️ *COMPARE BROKERS*

*Step 1/2:* Select first broker

_Choose Broker A to compare:_
` : `
⚖️ *COMPARE BROKERS*

*Step 2/2:* Select second broker

_Choose Broker B to compare:_
`,

    comparisonResult: (platformA: Platform, platformB: Platform) => {
      const getEarningsEmoji = (p: string) => p === "high" ? "💵💵💵" : p === "medium" ? "💵💵" : "💵";
      const getStatusEmoji = (s: string) => s === "active" ? "🟢" : s === "limited" ? "🟡" : "🔴";
      const getCommType = (c: string) => c === "cpa" ? "CPA" : "Rev Share";

      return `
⚖️ *BROKER COMPARISON*

━━━━━━━━━━━━━━━━━━━━━━
         🏦 *${platformA.name}*  vs  🏦 *${platformB.name}*
━━━━━━━━━━━━━━━━━━━━━━

📂 *Category*
    ${platformA.category.toUpperCase()}  |  ${platformB.category.toUpperCase()}

📊 *Status*
    ${getStatusEmoji(platformA.brokerStatus || "active")}  |  ${getStatusEmoji(platformB.brokerStatus || "active")}

💵 *Min Deposit*
    ${platformA.minimumDeposit || "$10"}  |  ${platformB.minimumDeposit || "$10"}

💰 *Earnings*
    ${getEarningsEmoji(platformA.earningsPotential || "medium")}  |  ${getEarningsEmoji(platformB.earningsPotential || "medium")}

📈 *Commission*
    ${getCommType(platformA.commissionType || "cpa")}  |  ${getCommType(platformB.commissionType || "cpa")}

⚡ *Withdrawal*
    ${platformA.withdrawalSpeed || "1-3 days"}  |  ${platformB.withdrawalSpeed || "1-3 days"}

🎯 *Best For*
    ${platformA.bestFor || "All"}  |  ${platformB.bestFor || "All"}

_Select a broker to start:_
`;
    },

    // Quiz Messages
    quizStart: () => `
🤖 *BEST BROKER FOR ME*

Answer 3 quick questions to find your perfect broker match.

*Question 1/3*
━━━━━━━━━━━━━━

📊 *What's your trading experience?*
`,

    quizCapital: () => `
🤖 *BEST BROKER FOR ME*

*Question 2/3*
━━━━━━━━━━━━━━

💰 *What's your starting capital?*
`,

    quizStyle: () => `
🤖 *BEST BROKER FOR ME*

*Question 3/3*
━━━━━━━━━━━━━━

🎯 *What's your trading style?*
`,

    quizResult: (platform: Platform, reasons: string[]) => {
      const earningsEmoji = (platform.earningsPotential || "medium") === "high" ? "💵💵💵" : (platform.earningsPotential || "medium") === "medium" ? "💵💵" : "💵";
      const commType = (platform.commissionType || "cpa") === "cpa" ? "CPA" : "Revenue Share";

      return `
🎯 *BEST BROKER PICKED FOR YOU*

━━━━━━━━━━━━━━
🏆 *${platform.name}*
━━━━━━━━━━━━━━

*Why this broker?*
${reasons.map(r => `├ ✅ ${r}`).join("\n")}

━━━━━━━━━━━━━━
💰 *Commission Info*
━━━━━━━━━━━━━━
├ 💰 Earnings Potential: ${earningsEmoji}
├ 📈 Commission Type: ${commType}
├ 💎 First Deposit: ${platform.firstDepositCommission || "Contact for rates"}
└ 📊 Trading: ${platform.tradingCommission || "Contact for rates"}

_Ready to start earning?_
`;
    },

    brokerClosed: (platform: Platform) => `
⛔ *BROKER UNAVAILABLE*

*${platform.name}* is temporarily closed.

> You cannot start a program on this broker at this time.

_Please select another broker._
`,
  },

  // Admin Broker Control Panel Messages
  adminBroker: {
    panel: () => `
🛡️ *BROKER CONTROL PANEL*

Manage all broker settings and statuses.

━━━━━━━━━━━━━━
📊 *Available Actions*
━━━━━━━━━━━━━━
├ ➕ Add new brokers
├ ✏️ Edit broker details
├ 🔄 Change status (Active/Limited/Closed)
├ 💰 Set earnings potential
└ 📊 View broker statistics

_Select an action:_
`,

    selectBroker: (action: string) => `
🏦 *SELECT BROKER*

*Action:* ${action}

_Select a broker to modify:_
`,

    statusChanged: (platform: Platform, newStatus: string) => {
      const badge = newStatus === "active" ? "🟢 Active" : newStatus === "limited" ? "🟡 Limited" : "🔴 Closed";
      return `
✅ *STATUS UPDATED*

*Broker:* ${platform.name}
*New Status:* ${badge}

_Changes applied instantly._
`;
    },

    earningsChanged: (platform: Platform, newPotential: string) => {
      const emoji = newPotential === "high" ? "💵💵💵" : newPotential === "medium" ? "💵💵" : "💵";
      return `
✅ *EARNINGS UPDATED*

*Broker:* ${platform.name}
*Earnings Potential:* ${emoji} ${newPotential.charAt(0).toUpperCase() + newPotential.slice(1)}

_Changes applied instantly._
`;
    },

    editBroker: (platform: Platform) => `
✏️ *EDIT BROKER*

*${platform.name}*

Select a field to edit:
`,

    askBrokerName: () => `
📝 *ENTER BROKER NAME*

> Enter the name for this broker

_This will be displayed to users._
`,

    askBrokerDeposit: () => `
💵 *ENTER MINIMUM DEPOSIT*

> Enter the minimum deposit amount

_Example:_ \`$10\` or \`$50\`
`,

    askBrokerCommission: () => `
📈 *ENTER COMMISSION RATE*

> Enter the first deposit commission

_Example:_ \`$50 per deposit\` or \`30%\`
`,

    askBrokerBestFor: () => `
🎯 *ENTER BEST FOR*

> Who is this broker best for?

_Example:_ \`Beginners\`, \`Signals\`, \`Scalping\`
`,

    askBrokerWithdrawal: () => `
⚡ *ENTER WITHDRAWAL SPEED*

> How fast are withdrawals processed?

_Example:_ \`Instant\`, \`1-2 hours\`, \`1-3 days\`
`,

    askBrokerPayout: () => `
💵 *ENTER PAYOUT PERCENTAGE*

> What's the payout percentage?

_Example:_ \`85%\`, \`90%\`
`,

    askBrokerDescription: () => `
📄 *ENTER DESCRIPTION*

> Enter a short broker description

_Keep it to 2-3 bullet points_
`,

    fieldUpdated: (field: string, value: string) => `
✅ *FIELD UPDATED*

*Field:* ${field}
*New Value:* ${value}

_Changes saved successfully._
`,

    stats: (platforms: Platform[], totalUsers: number, activeRequests: number) => `
📊 *BROKER STATISTICS*

*📈 Overview*
├ 🏦 Total Brokers: \`${platforms.length}\`
├ 👥 Active Users: \`${totalUsers}\`
└ 📋 Active Requests: \`${activeRequests}\`

*📊 Status Breakdown*
├ 🟢 Active: \`${platforms.filter(p => (p.brokerStatus || "active") === "active").length}\`
├ 🟡 Limited: \`${platforms.filter(p => p.brokerStatus === "limited").length}\`
└ 🔴 Closed: \`${platforms.filter(p => p.brokerStatus === "closed").length}\`
`,

    newBrokerCreated: (platform: Platform) => `
✅ *BROKER CREATED*

*${platform.name}* has been added successfully.

├ 📂 Category: ${platform.category}
├ 📊 Status: 🟢 Active
└ 💰 Earnings: 💵💵 Medium

_Edit broker details to customize._
`,
  },
};
