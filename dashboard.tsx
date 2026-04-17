import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Users, 
  Activity, 
  DollarSign, 
  Key, 
  Globe, 
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Send,
  UserCheck,
  UserX
} from "lucide-react";
import type { TelegramUser, Platform, ProgramRequest, AccessKey, ActivityLog, Withdrawal } from "@shared/schema";

interface Stats {
  totalUsers: number;
  verifiedUsers: number;
  totalReferrals: number;
  totalCommission: number;
  todayRegistrations: number;
  pendingRequests: number;
}

function StatCard({ 
  title, 
  value, 
  icon: Icon, 
  description, 
  trend 
}: { 
  title: string; 
  value: string | number; 
  icon: typeof Users; 
  description?: string;
  trend?: "up" | "down" | "neutral";
}) {
  return (
    <Card className="hover-elevate">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {description && (
          <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
            {trend === "up" && <TrendingUp className="h-3 w-3 text-green-500" />}
            {description}
          </p>
        )}
      </CardContent>
    </Card>
  );
}

function UserRow({ user }: { user: TelegramUser }) {
  return (
    <div 
      className="flex items-center justify-between gap-4 p-3 rounded-md hover-elevate"
      data-testid={`row-user-${user.id}`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
          <span className="text-sm font-medium text-primary">
            {(user.fullName || user.telegramUsername || "U")[0].toUpperCase()}
          </span>
        </div>
        <div className="min-w-0">
          <p className="font-medium truncate">{user.fullName || user.telegramUsername || "Unknown"}</p>
          <p className="text-xs text-muted-foreground truncate">
            {user.email || `@${user.telegramUsername}` || user.telegramId}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        {user.isBanned ? (
          <Badge variant="destructive" className="gap-1">
            <UserX className="h-3 w-3" />
            Banned
          </Badge>
        ) : user.isVerified ? (
          <Badge variant="default" className="gap-1 bg-green-500/10 text-green-600 border-green-500/20">
            <UserCheck className="h-3 w-3" />
            Verified
          </Badge>
        ) : (
          <Badge variant="secondary" className="gap-1">
            <Clock className="h-3 w-3" />
            Pending
          </Badge>
        )}
      </div>
    </div>
  );
}

function PlatformRow({ platform }: { platform: Platform }) {
  const categoryColors: Record<string, string> = {
    forex: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    binary: "bg-purple-500/10 text-purple-600 border-purple-500/20",
    crypto: "bg-orange-500/10 text-orange-600 border-orange-500/20",
  };

  return (
    <div 
      className="flex items-center justify-between gap-4 p-3 rounded-md hover-elevate"
      data-testid={`row-platform-${platform.id}`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="h-9 w-9 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
          <Globe className="h-4 w-4 text-primary" />
        </div>
        <div className="min-w-0">
          <p className="font-medium truncate">{platform.name}</p>
          <p className="text-xs text-muted-foreground truncate">
            {platform.firstDepositCommission}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <Badge className={categoryColors[platform.category] || ""}>
          {platform.category.charAt(0).toUpperCase() + platform.category.slice(1)}
        </Badge>
        {platform.isActive ? (
          <CheckCircle className="h-4 w-4 text-green-500" />
        ) : (
          <XCircle className="h-4 w-4 text-red-500" />
        )}
      </div>
    </div>
  );
}

function RequestRow({ request, users, platforms }: { 
  request: ProgramRequest; 
  users: TelegramUser[]; 
  platforms: Platform[];
}) {
  const user = users.find(u => u.id === request.userId);
  const platform = platforms.find(p => p.id === request.platformId);

  const statusConfig: Record<string, { color: string; icon: typeof CheckCircle }> = {
    pending: { color: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20", icon: Clock },
    approved: { color: "bg-green-500/10 text-green-600 border-green-500/20", icon: CheckCircle },
    declined: { color: "bg-red-500/10 text-red-600 border-red-500/20", icon: XCircle },
  };

  const config = statusConfig[request.status || "pending"];
  const StatusIcon = config.icon;

  return (
    <div 
      className="flex items-center justify-between gap-4 p-3 rounded-md hover-elevate"
      data-testid={`row-request-${request.id}`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="h-9 w-9 rounded-md bg-secondary flex items-center justify-center flex-shrink-0">
          <Send className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="min-w-0">
          <p className="font-medium truncate">{user?.fullName || user?.telegramUsername || "Unknown"}</p>
          <p className="text-xs text-muted-foreground truncate">
            {platform?.name || "Unknown platform"}
          </p>
        </div>
      </div>
      <Badge className={`gap-1 ${config.color}`}>
        <StatusIcon className="h-3 w-3" />
        {request.status?.charAt(0).toUpperCase() + (request.status?.slice(1) || "")}
      </Badge>
    </div>
  );
}

function AccessKeyRow({ accessKey }: { accessKey: AccessKey }) {
  return (
    <div 
      className="flex items-center justify-between gap-4 p-3 rounded-md hover-elevate"
      data-testid={`row-key-${accessKey.id}`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="h-9 w-9 rounded-md bg-secondary flex items-center justify-center flex-shrink-0">
          <Key className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="min-w-0">
          <code className="font-mono text-sm">{accessKey.key}</code>
          <p className="text-xs text-muted-foreground mt-0.5">
            {accessKey.createdAt ? new Date(accessKey.createdAt).toLocaleDateString() : "Unknown date"}
          </p>
        </div>
      </div>
      {accessKey.usedBy ? (
        <Badge variant="secondary" className="gap-1">
          <CheckCircle className="h-3 w-3" />
          Used
        </Badge>
      ) : accessKey.isActive ? (
        <Badge className="gap-1 bg-green-500/10 text-green-600 border-green-500/20">
          Available
        </Badge>
      ) : (
        <Badge variant="destructive" className="gap-1">
          Disabled
        </Badge>
      )}
    </div>
  );
}

function ActivityRow({ log }: { log: ActivityLog }) {
  const actionIcons: Record<string, typeof Activity> = {
    user_created: Users,
    access_key_verified: Key,
    account_created: UserCheck,
    program_requested: Send,
    program_approved: CheckCircle,
    program_declined: XCircle,
    withdrawal_requested: DollarSign,
    user_banned: UserX,
    user_unbanned: UserCheck,
    key_generated: Key,
    platform_created: Globe,
  };

  const Icon = actionIcons[log.action] || Activity;

  return (
    <div 
      className="flex items-center gap-3 p-3 rounded-md hover-elevate"
      data-testid={`row-log-${log.id}`}
    >
      <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
        <Icon className="h-4 w-4 text-muted-foreground" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">
          {log.action.split("_").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
        </p>
        {log.details && (
          <p className="text-xs text-muted-foreground truncate">{log.details}</p>
        )}
      </div>
      <span className="text-xs text-muted-foreground flex-shrink-0">
        {log.createdAt ? new Date(log.createdAt).toLocaleTimeString() : ""}
      </span>
    </div>
  );
}

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery<Stats>({
    queryKey: ["/api/stats"],
    refetchInterval: 30000,
  });

  const { data: users = [], isLoading: usersLoading } = useQuery<TelegramUser[]>({
    queryKey: ["/api/users"],
    refetchInterval: 30000,
  });

  const { data: platforms = [] } = useQuery<Platform[]>({
    queryKey: ["/api/platforms"],
  });

  const { data: requests = [] } = useQuery<ProgramRequest[]>({
    queryKey: ["/api/requests"],
    refetchInterval: 30000,
  });

  const { data: accessKeys = [] } = useQuery<AccessKey[]>({
    queryKey: ["/api/access-keys"],
    refetchInterval: 30000,
  });

  const { data: activityLogs = [] } = useQuery<ActivityLog[]>({
    queryKey: ["/api/activity-logs"],
    refetchInterval: 15000,
  });

  const pendingRequests = requests.filter(r => r.status === "pending");

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
              <Send className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Partner Program Dashboard</h1>
              <p className="text-sm text-muted-foreground">Telegram Bot Admin Panel</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard
            title="Total Users"
            value={statsLoading ? "..." : stats?.totalUsers || 0}
            icon={Users}
            description={`${stats?.todayRegistrations || 0} new today`}
            trend="up"
          />
          <StatCard
            title="Verified Partners"
            value={statsLoading ? "..." : stats?.verifiedUsers || 0}
            icon={UserCheck}
            description="Active partners"
          />
          <StatCard
            title="Total Referrals"
            value={statsLoading ? "..." : stats?.totalReferrals || 0}
            icon={TrendingUp}
            description="All time"
          />
          <StatCard
            title="Commission Paid"
            value={statsLoading ? "..." : `$${(stats?.totalCommission || 0).toFixed(2)}`}
            icon={DollarSign}
            description="Lifetime"
          />
        </div>

        {pendingRequests.length > 0 && (
          <Card className="mb-6 border-yellow-500/20 bg-yellow-500/5">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-yellow-600">
                <AlertCircle className="h-5 w-5" />
                Pending Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                You have <span className="font-semibold text-yellow-600">{pendingRequests.length}</span> pending program request{pendingRequests.length !== 1 ? "s" : ""} awaiting review in the Telegram bot.
              </p>
            </CardContent>
          </Card>
        )}

        <Tabs defaultValue="users" className="space-y-4">
          <TabsList className="grid grid-cols-5 w-full max-w-2xl">
            <TabsTrigger value="users" data-testid="tab-users">Users</TabsTrigger>
            <TabsTrigger value="platforms" data-testid="tab-platforms">Platforms</TabsTrigger>
            <TabsTrigger value="requests" data-testid="tab-requests">Requests</TabsTrigger>
            <TabsTrigger value="keys" data-testid="tab-keys">Keys</TabsTrigger>
            <TabsTrigger value="activity" data-testid="tab-activity">Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  All Users
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[400px]">
                  <div className="p-4 space-y-1">
                    {usersLoading ? (
                      <p className="text-center text-muted-foreground py-8">Loading users...</p>
                    ) : users.length === 0 ? (
                      <p className="text-center text-muted-foreground py-8">No users yet</p>
                    ) : (
                      users.map(user => <UserRow key={user.id} user={user} />)
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="platforms">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  Trading Platforms
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[400px]">
                  <div className="p-4 space-y-1">
                    {platforms.length === 0 ? (
                      <p className="text-center text-muted-foreground py-8">No platforms configured</p>
                    ) : (
                      platforms.map(platform => <PlatformRow key={platform.id} platform={platform} />)
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="requests">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Send className="h-5 w-5" />
                  Program Requests
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[400px]">
                  <div className="p-4 space-y-1">
                    {requests.length === 0 ? (
                      <p className="text-center text-muted-foreground py-8">No requests yet</p>
                    ) : (
                      requests.map(request => (
                        <RequestRow 
                          key={request.id} 
                          request={request} 
                          users={users} 
                          platforms={platforms} 
                        />
                      ))
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="keys">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Key className="h-5 w-5" />
                  Access Keys
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[400px]">
                  <div className="p-4 space-y-1">
                    {accessKeys.length === 0 ? (
                      <p className="text-center text-muted-foreground py-8">
                        No access keys generated. Use the Telegram bot admin panel to generate keys.
                      </p>
                    ) : (
                      accessKeys.map(key => <AccessKeyRow key={key.id} accessKey={key} />)
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[400px]">
                  <div className="p-4 space-y-1">
                    {activityLogs.length === 0 ? (
                      <p className="text-center text-muted-foreground py-8">No activity yet</p>
                    ) : (
                      activityLogs.map(log => <ActivityRow key={log.id} log={log} />)
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          <p>Manage the bot via Telegram using the /admin command.</p>
          <p className="mt-1">Admin ID: <code className="bg-secondary px-2 py-0.5 rounded">{import.meta.env.VITE_ADMIN_ID || "7049127887"}</code></p>
        </div>
      </main>
    </div>
  );
}
