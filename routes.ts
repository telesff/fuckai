import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

async function seedPlatforms() {
  const existingPlatforms = await storage.getAllPlatforms();
  
  if (existingPlatforms.length === 0) {
    const platforms = [
      {
        name: "Exness",
        category: "forex" as const,
        firstDepositCommission: "$50 per client",
        tradingCommission: "0.5% ongoing",
        minimumDeposit: "$10",
        regionSupport: "Global (190+ countries)",
        description: "Leading forex broker with instant withdrawals",
      },
      {
        name: "XM",
        category: "forex" as const,
        firstDepositCommission: "$35 per client",
        tradingCommission: "0.3% ongoing",
        minimumDeposit: "$5",
        regionSupport: "Global (196 countries)",
        description: "Award-winning forex & CFD broker",
      },
      {
        name: "Quotex",
        category: "binary" as const,
        firstDepositCommission: "$40 per client",
        tradingCommission: "5% of trades",
        minimumDeposit: "$10",
        regionSupport: "Global (except USA, EU)",
        description: "Modern binary options platform",
      },
      {
        name: "Binomo",
        category: "binary" as const,
        firstDepositCommission: "$30 per client",
        tradingCommission: "3% of trades",
        minimumDeposit: "$10",
        regionSupport: "Global (130+ countries)",
        description: "Popular trading platform",
      },
      {
        name: "Binance",
        category: "crypto" as const,
        firstDepositCommission: "20% commission share",
        tradingCommission: "Up to 40% rebate",
        minimumDeposit: "$1",
        regionSupport: "Global (except sanctioned)",
        description: "World's largest crypto exchange",
      },
      {
        name: "Bybit",
        category: "crypto" as const,
        firstDepositCommission: "$25 per client",
        tradingCommission: "30% commission share",
        minimumDeposit: "$1",
        regionSupport: "Global (except USA)",
        description: "Leading crypto derivatives exchange",
      },
    ];

    for (const platform of platforms) {
      await storage.createPlatform(platform);
    }
    console.log("Seeded platforms successfully");
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  await seedPlatforms();

  app.get("/api/stats", async (_req, res) => {
    try {
      const stats = await storage.getGlobalStats();
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to get stats" });
    }
  });

  app.get("/api/users", async (_req, res) => {
    try {
      const users = await storage.getAllTelegramUsers();
      res.json(users);
    } catch (error) {
      res.status(500).json({ error: "Failed to get users" });
    }
  });

  app.get("/api/platforms", async (_req, res) => {
    try {
      const platforms = await storage.getAllPlatforms();
      res.json(platforms);
    } catch (error) {
      res.status(500).json({ error: "Failed to get platforms" });
    }
  });

  app.get("/api/requests", async (_req, res) => {
    try {
      const requests = await storage.getAllProgramRequests();
      res.json(requests);
    } catch (error) {
      res.status(500).json({ error: "Failed to get requests" });
    }
  });

  app.get("/api/access-keys", async (_req, res) => {
    try {
      const keys = await storage.getAllAccessKeys();
      res.json(keys);
    } catch (error) {
      res.status(500).json({ error: "Failed to get access keys" });
    }
  });

  app.get("/api/activity-logs", async (_req, res) => {
    try {
      const logs = await storage.getAllActivityLogs();
      res.json(logs);
    } catch (error) {
      res.status(500).json({ error: "Failed to get activity logs" });
    }
  });

  app.get("/api/withdrawals", async (_req, res) => {
    try {
      const pending = await storage.getWithdrawalsByStatus("pending");
      res.json(pending);
    } catch (error) {
      res.status(500).json({ error: "Failed to get withdrawals" });
    }
  });

  app.get("/api/broadcasts", async (_req, res) => {
    try {
      const broadcasts = await storage.getAllBroadcasts();
      res.json(broadcasts);
    } catch (error) {
      res.status(500).json({ error: "Failed to get broadcasts" });
    }
  });

  app.get("/api/mini-app/stats", async (req, res) => {
    try {
      const initData = req.query.initData as string;
      const telegramId = req.query.telegramId as string;
      
      if (!initData || !telegramId) {
        return res.status(400).json({ error: "Missing authentication data" });
      }

      // Basic validation - check that initData contains the user id
      // In production, you should validate the hash using HMAC-SHA256 with bot token
      const decodedInitData = decodeURIComponent(initData);
      if (!decodedInitData.includes(`"id":${telegramId}`) && !decodedInitData.includes(`id=${telegramId}`)) {
        return res.status(403).json({ error: "Invalid authentication" });
      }

      const user = await storage.getTelegramUserByTelegramId(telegramId);
      
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      if (!user.isVerified) {
        return res.status(403).json({ error: "Account not verified" });
      }

      const referrals = await storage.getReferralsByUser(user.id);
      const commissions = await storage.getCommissionsByUser(user.id);
      const withdrawals = await storage.getWithdrawalsByUser(user.id);
      const requests = await storage.getProgramRequestsByUser(user.id);
      const userBalance = await storage.getUserBalance(user.id);

      const now = new Date();
      const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

      const todayCommissions = commissions.filter(c => c.createdAt && new Date(c.createdAt) >= startOfToday);
      const monthlyCommissions = commissions.filter(c => c.createdAt && new Date(c.createdAt) >= startOfMonth);

      const todayEarnings = todayCommissions.reduce((sum, c) => sum + parseFloat(c.amount || "0"), 0);
      const monthlyEarnings = monthlyCommissions.reduce((sum, c) => sum + parseFloat(c.amount || "0"), 0);
      const lifetimeEarnings = commissions.reduce((sum, c) => sum + parseFloat(c.amount || "0"), 0);

      const approvedWithdrawals = withdrawals.filter(w => w.status === "approved");
      const pendingWithdrawals = withdrawals.filter(w => w.status === "pending");
      const totalWithdrawn = approvedWithdrawals.reduce((sum, w) => sum + parseFloat(w.amount || "0"), 0);
      const pendingAmount = pendingWithdrawals.reduce((sum, w) => sum + parseFloat(w.amount || "0"), 0);

      const todayReferrals = referrals.filter(r => r.createdAt && new Date(r.createdAt) >= startOfToday).length;
      const activeReferrals = referrals.filter(r => r.isActive).length;
      const approvedPlatforms = requests.filter(r => r.status === "approved").length;

      res.json({
        user: {
          fullName: user.fullName,
          telegramUsername: user.telegramUsername,
          email: user.email,
          isVerified: user.isVerified,
        },
        stats: {
          todayEarnings,
          monthlyEarnings,
          lifetimeEarnings,
          pendingWithdrawals: pendingAmount,
          totalWithdrawn,
          totalReferrals: referrals.length,
          activeReferrals,
          todayReferrals,
          platforms: approvedPlatforms,
          balance: parseFloat(userBalance?.balance || "0"),
        },
      });
    } catch (error) {
      console.error("Mini-app stats error:", error);
      res.status(500).json({ error: "Failed to get stats" });
    }
  });

  return httpServer;
}
