import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Loader2, TrendingUp, Users, DollarSign, Wallet, BarChart3, Award, AlertCircle } from "lucide-react";

declare global {
  interface Window {
    Telegram?: {
      WebApp: {
        ready: () => void;
        expand: () => void;
        close: () => void;
        initData: string;
        initDataUnsafe: {
          user?: {
            id: number;
            first_name: string;
            last_name?: string;
            username?: string;
          };
        };
        themeParams: {
          bg_color?: string;
          text_color?: string;
          hint_color?: string;
          link_color?: string;
          button_color?: string;
          button_text_color?: string;
          secondary_bg_color?: string;
        };
        MainButton: {
          text: string;
          show: () => void;
          hide: () => void;
          onClick: (callback: () => void) => void;
        };
        BackButton: {
          show: () => void;
          hide: () => void;
          onClick: (callback: () => void) => void;
        };
      };
    };
  }
}

interface UserStats {
  user: {
    fullName: string;
    telegramUsername: string;
    email: string;
    isVerified: boolean;
  };
  stats: {
    todayEarnings: number;
    monthlyEarnings: number;
    lifetimeEarnings: number;
    pendingWithdrawals: number;
    totalWithdrawn: number;
    totalReferrals: number;
    activeReferrals: number;
    todayReferrals: number;
    platforms: number;
    balance: number;
  };
}

type TelegramWebApp = NonNullable<typeof window.Telegram>["WebApp"];

export default function MiniApp() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<UserStats | null>(null);
  const [tg, setTg] = useState<TelegramWebApp | null>(null);

  useEffect(() => {
    if (window.Telegram?.WebApp) {
      const webapp = window.Telegram.WebApp;
      webapp.ready();
      webapp.expand();
      setTg(webapp);

      webapp.BackButton.show();
      webapp.BackButton.onClick(() => {
        webapp.close();
      });

      const telegramId = webapp.initDataUnsafe?.user?.id;
      
      if (telegramId) {
        fetch(`/api/mini-app/stats?telegramId=${telegramId}&initData=${encodeURIComponent(webapp.initData)}`)
          .then(res => res.json())
          .then(data => {
            if (data.error) {
              setError(data.error);
            } else {
              setStats(data);
            }
            setLoading(false);
          })
          .catch(() => {
            setError("Failed to load stats");
            setLoading(false);
          });
      } else {
        setError("Please open this app from Telegram");
        setLoading(false);
      }
    } else {
      setError("Please open this app from Telegram");
      setLoading(false);
    }
  }, []);

  const bgColor = tg?.themeParams.bg_color || "#1c1c1e";
  const textColor = tg?.themeParams.text_color || "#ffffff";
  const hintColor = tg?.themeParams.hint_color || "#8e8e93";
  const secondaryBg = tg?.themeParams.secondary_bg_color || "#2c2c2e";
  const accentColor = tg?.themeParams.button_color || "#007aff";

  if (loading) {
    return (
      <div 
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: bgColor, color: textColor }}
      >
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin" style={{ color: accentColor }} />
          <span style={{ color: hintColor }}>Loading your stats...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div 
        className="min-h-screen flex items-center justify-center p-4"
        style={{ backgroundColor: bgColor, color: textColor }}
      >
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: "#ff3b3020" }}>
            <AlertCircle className="w-8 h-8" style={{ color: "#ff3b30" }} />
          </div>
          <p style={{ color: hintColor }}>{error}</p>
        </div>
      </div>
    );
  }

  if (!stats) return null;

  const StatCard = ({ icon: Icon, label, value, subValue, iconColor }: { 
    icon: typeof TrendingUp; 
    label: string; 
    value: string; 
    subValue?: string;
    iconColor: string;
  }) => (
    <div 
      className="rounded-xl p-4"
      style={{ backgroundColor: secondaryBg }}
    >
      <div className="flex items-center gap-3 mb-2">
        <div 
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ backgroundColor: `${iconColor}20` }}
        >
          <Icon className="w-5 h-5" style={{ color: iconColor }} />
        </div>
        <span className="text-sm" style={{ color: hintColor }}>{label}</span>
      </div>
      <div className="text-2xl font-bold" style={{ color: textColor }}>{value}</div>
      {subValue && (
        <div className="text-xs mt-1" style={{ color: hintColor }}>{subValue}</div>
      )}
    </div>
  );

  return (
    <div 
      className="min-h-screen pb-6"
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      <div className="p-4">
        <div 
          className="rounded-2xl p-5 mb-4"
          style={{ 
            background: `linear-gradient(135deg, ${accentColor}, #5856d6)`,
          }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-xl font-bold">
              {stats.user.fullName?.charAt(0) || "U"}
            </div>
            <div>
              <div className="font-semibold text-lg">{stats.user.fullName || "User"}</div>
              <div className="text-sm opacity-80">@{stats.user.telegramUsername || "unknown"}</div>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs opacity-70">Available Balance</div>
              <div className="text-3xl font-bold">${stats.stats.balance.toFixed(2)}</div>
            </div>
            <div className="text-right">
              <div className="text-xs opacity-70">Lifetime Earnings</div>
              <div className="text-xl font-semibold">${stats.stats.lifetimeEarnings.toFixed(2)}</div>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <h2 className="text-sm font-medium mb-3 px-1" style={{ color: hintColor }}>
            TODAY'S PERFORMANCE
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <StatCard 
              icon={DollarSign}
              label="Today's Earnings"
              value={`$${stats.stats.todayEarnings.toFixed(2)}`}
              iconColor="#34c759"
            />
            <StatCard 
              icon={Users}
              label="New Referrals"
              value={stats.stats.todayReferrals.toString()}
              subValue="registered today"
              iconColor="#007aff"
            />
          </div>
        </div>

        <div className="mb-4">
          <h2 className="text-sm font-medium mb-3 px-1" style={{ color: hintColor }}>
            EARNINGS OVERVIEW
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <StatCard 
              icon={TrendingUp}
              label="Monthly"
              value={`$${stats.stats.monthlyEarnings.toFixed(2)}`}
              iconColor="#ff9500"
            />
            <StatCard 
              icon={Wallet}
              label="Withdrawn"
              value={`$${stats.stats.totalWithdrawn.toFixed(2)}`}
              iconColor="#5856d6"
            />
          </div>
        </div>

        <div className="mb-4">
          <h2 className="text-sm font-medium mb-3 px-1" style={{ color: hintColor }}>
            REFERRAL STATS
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <StatCard 
              icon={BarChart3}
              label="Total Referrals"
              value={stats.stats.totalReferrals.toString()}
              subValue={`${stats.stats.activeReferrals} active`}
              iconColor="#ff3b30"
            />
            <StatCard 
              icon={Award}
              label="Active Platforms"
              value={stats.stats.platforms.toString()}
              subValue="broker programs"
              iconColor="#af52de"
            />
          </div>
        </div>

        {stats.stats.pendingWithdrawals > 0 && (
          <div 
            className="rounded-xl p-4 flex items-center gap-3"
            style={{ backgroundColor: "#ff950020" }}
          >
            <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: "#ff950030" }}>
              <Wallet className="w-5 h-5" style={{ color: "#ff9500" }} />
            </div>
            <div>
              <div className="font-medium" style={{ color: textColor }}>Pending Withdrawal</div>
              <div className="text-sm" style={{ color: "#ff9500" }}>${stats.stats.pendingWithdrawals.toFixed(2)}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
