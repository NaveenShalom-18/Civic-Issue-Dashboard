import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import { type Issue, categoryIcons } from "./mockData";
import {
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Users,
  MapPin,
  ArrowLeft,
} from "lucide-react";

interface AnalyticsProps {
  issues?: Issue[];
  onBack?: () => void;
}

// Types for chart data
type TrendPoint = { day: string; reports: number; resolved: number };
type DeptPoint = { name: string; resolved: number; pending: number; avgTime: string };
type DistPoint = { name: string; value: number; icon?: React.ReactNode };

export function Analytics({ issues = [], onBack }: AnalyticsProps) {
  // Key metrics
  const totalIssues = issues.length;
  const openIssues = issues.filter((i) => i.status === "Open").length;
  const inProgressIssues = issues.filter((i) => i.status === "In-progress").length;
  const resolvedIssues = issues.filter((i) => i.status === "Resolved").length;
  const urgentIssues = issues.filter((i) => i.priority === "Urgent").length;

  const avgResolutionTime = "2.5 days";
  const responseRate =
    totalIssues > 0 ? Math.round((resolvedIssues / totalIssues) * 100) : 0;

  // Category breakdown
  const categoryData: DistPoint[] = Object.entries(
    issues.reduce((acc, issue) => {
      const key = issue.category as string;
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([category, count]) => ({
    name: category.charAt(0).toUpperCase() + category.slice(1),
    value: count,
    icon: categoryIcons[category as keyof typeof categoryIcons] ?? null,
  }));

  // Priority distribution
  const priorityData: DistPoint[] = Object.entries(
    issues.reduce((acc, issue) => {
      const key = issue.priority as string;
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([priority, count]) => ({
    name: priority.charAt(0).toUpperCase() + priority.slice(1),
    value: count,
  }));

  // Status distribution
  const statusData: DistPoint[] = Object.entries(
    issues.reduce((acc, issue) => {
      const key = issue.status as string;
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([status, count]) => ({
    name:
      status.replace("-", " ").charAt(0).toUpperCase() +
      status.replace("-", " ").slice(1),
    value: count,
  }));

  // Department performance (mock data)
  const departmentData: DeptPoint[] = [
    { name: "Public Works", resolved: 8, pending: 3, avgTime: "2.1 days" },
    { name: "Sanitation", resolved: 12, pending: 2, avgTime: "1.5 days" },
    { name: "Water & Utilities", resolved: 4, pending: 1, avgTime: "3.2 days" },
    { name: "Parks & Rec", resolved: 6, pending: 2, avgTime: "2.8 days" },
  ];

  // Trend data (last 7 days)
  const trendData: TrendPoint[] = [
    { day: "Mon", reports: 4, resolved: 2 },
    { day: "Tue", reports: 6, resolved: 3 },
    { day: "Wed", reports: 8, resolved: 4 },
    { day: "Thu", reports: 3, resolved: 5 },
    { day: "Fri", reports: 7, resolved: 3 },
    { day: "Sat", reports: 2, resolved: 1 },
    { day: "Sun", reports: 1, resolved: 2 },
  ];

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8"];

  return (
    <div className="p-6 h-screen overflow-y-auto">
      <div className="mb-6">
        <div className="flex items-center gap-4 mb-4">
          {onBack && (
            <Button
              variant="ghost"
              onClick={onBack}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
          )}
          <div>
            <h2 className="mb-2">Analytics Dashboard</h2>
            <p className="text-muted-foreground">
              Municipal issue reporting insights and performance metrics
            </p>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Issues</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{totalIssues}</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Open Issues</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{openIssues}</div>
            <p className="text-xs text-muted-foreground">Requires attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Resolution Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{responseRate}%</div>
            <p className="text-xs text-muted-foreground">+5% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Avg. Resolution</CardTitle>
            <Clock className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{avgResolutionTime}</div>
            <p className="text-xs text-muted-foreground">
              -0.5 days improvement
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Trend Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Line
                  type="monotone"
                  dataKey="reports"
                  stroke="#8884d8"
                  name="New Reports"
                />
                <Line
                  type="monotone"
                  dataKey="resolved"
                  stroke="#82ca9d"
                  name="Resolved"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Issues by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Priority Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Priority Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={priorityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Bar dataKey="value" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Department Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Department Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {departmentData.map((dept) => (
                <div
                  key={dept.name}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div>
                    <div className="text-sm">{dept.name}</div>
                    <div className="text-xs text-muted-foreground">
                      Avg. resolution: {dept.avgTime}
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Badge variant="secondary">{dept.resolved} resolved</Badge>
                    <Badge variant="outline">{dept.pending} pending</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recent Activity Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl text-green-600">{resolvedIssues}</div>
              <div className="text-sm text-muted-foreground">Issues Resolved</div>
              <div className="text-xs text-muted-foreground">This week</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl text-blue-600">{inProgressIssues}</div>
              <div className="text-sm text-muted-foreground">In Progress</div>
              <div className="text-xs text-muted-foreground">Currently active</div>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="text-2xl text-red-600">{urgentIssues}</div>
              <div className="text-sm text-muted-foreground">Urgent Issues</div>
              <div className="text-xs text-muted-foreground">
                Needs immediate attention
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
