'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users as UsersIcon,
  Building2,
  Truck,
  Activity,
  Calendar,
  Download,
} from 'lucide-react';
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  BarChart,
  Bar,
  ComposedChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

const metrics = {
  overview: {
    totalUsers: { value: 1247, change: 12.5, trend: 'up' },
    activeCompanies: { value: 89, change: 8.2, trend: 'up' },
    totalVehicles: { value: 3456, change: -2.1, trend: 'down' },
    systemUptime: { value: 99.9, change: 0.1, trend: 'up' },
  },
  usage: [
    { month: 'Jan', users: 1100, companies: 82, vehicles: 3200 },
    { month: 'Feb', users: 1150, companies: 84, vehicles: 3300 },
    { month: 'Mar', users: 1200, companies: 87, vehicles: 3400 },
    { month: 'Apr', users: 1247, companies: 89, vehicles: 3456 },
  ],
  revenueByMonth: [
    { month: 'Jan', mrr: 58500, growth: 4.2 },
    { month: 'Feb', mrr: 61200, growth: 4.6 },
    { month: 'Mar', mrr: 64100, growth: 4.7 },
    { month: 'Apr', mrr: 66450, growth: 3.7 },
  ],
  topCompanies: [
    { name: 'TransLogistics Corp', users: 245, vehicles: 89, revenue: 24990 },
    { name: 'Global Freight Solutions', users: 312, vehicles: 128, revenue: 24990 },
    { name: 'Metro Delivery Services', users: 156, vehicles: 67, revenue: 12990 },
    { name: 'Swift Transport Inc', users: 89, vehicles: 34, revenue: 5990 },
  ],
};

const usageChartConfig = {
  users: {
    label: 'Users',
    color: 'hsl(var(--chart-1))',
  },
  companies: {
    label: 'Companies',
    color: 'hsl(var(--chart-2))',
  },
  vehicles: {
    label: 'Vehicles',
    color: 'hsl(var(--chart-3))',
  },
} as const;

const revenueChartConfig = {
  mrr: {
    label: 'MRR ($)',
    color: 'hsl(var(--chart-4))',
  },
  growth: {
    label: 'Growth %',
    color: 'hsl(var(--chart-5))',
  },
} as const;

export default function MetricsPage() {
  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Analytics & Metrics</h1>
              <p className="text-gray-600 mt-1">Monitor system performance and usage statistics</p>
            </div>
            <div className="flex items-center space-x-3">
              <Select defaultValue="30days">
                <SelectTrigger className="w-40">
                  <Calendar className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7days">Last 7 days</SelectItem>
                  <SelectItem value="30days">Last 30 days</SelectItem>
                  <SelectItem value="90days">Last 90 days</SelectItem>
                  <SelectItem value="1year">Last year</SelectItem>
                </SelectContent>
              </Select>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Download className="h-4 w-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Users</p>
                  <p className="text-3xl font-bold text-gray-900">{metrics.overview.totalUsers.value.toLocaleString()}</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                    <span className="text-sm text-green-600">+{metrics.overview.totalUsers.change}%</span>
                  </div>
                </div>
                <div className="p-3 bg-blue-100 rounded-full">
                  <UsersIcon className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Companies</p>
                  <p className="text-3xl font-bold text-gray-900">{metrics.overview.activeCompanies.value}</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                    <span className="text-sm text-green-600">+{metrics.overview.activeCompanies.change}%</span>
                  </div>
                </div>
                <div className="p-3 bg-green-100 rounded-full">
                  <Building2 className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Vehicles</p>
                  <p className="text-3xl font-bold text-gray-900">{metrics.overview.totalVehicles.value.toLocaleString()}</p>
                  <div className="flex items-center mt-2">
                    <TrendingDown className="h-4 w-4 text-red-600 mr-1" />
                    <span className="text-sm text-red-600">{metrics.overview.totalVehicles.change}%</span>
                  </div>
                </div>
                <div className="p-3 bg-orange-100 rounded-full">
                  <Truck className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">System Uptime</p>
                  <p className="text-3xl font-bold text-gray-900">{metrics.overview.systemUptime.value}%</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="h-4 w-4 text-green-600 mr-1" />
                    <span className="text-sm text-green-600">+{metrics.overview.systemUptime.change}%</span>
                  </div>
                </div>
                <div className="p-3 bg-purple-100 rounded-full">
                  <Activity className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Usage Trends - Line Chart (shadcn + recharts) */}
          <Card>
            <CardHeader>
              <CardTitle>Usage Trends</CardTitle>
              <CardDescription>Monthly growth in users, companies, and vehicles</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={usageChartConfig} className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={metrics.usage} margin={{ left: 8, right: 8, top: 8, bottom: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} />
                    <YAxis tickLine={false} axisLine={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Line type="monotone" dataKey="users" stroke="var(--color-users)" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="companies" stroke="var(--color-companies)" strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="vehicles" stroke="var(--color-vehicles)" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Revenue Analytics - Bar + Line (Composed) */}
          <Card>
            <CardHeader>
              <CardTitle>Revenue Analytics</CardTitle>
              <CardDescription>Monthly recurring revenue and growth</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={revenueChartConfig} className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={metrics.revenueByMonth} margin={{ left: 8, right: 8, top: 8, bottom: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} />
                    <YAxis yAxisId="left" tickLine={false} axisLine={false} />
                    <YAxis yAxisId="right" orientation="right" tickFormatter={(v) => `${v}%`} tickLine={false} axisLine={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Bar yAxisId="left" dataKey="mrr" fill="var(--color-mrr)" radius={[6, 6, 0, 0]} />
                    <Line yAxisId="right" type="monotone" dataKey="growth" stroke="var(--color-growth)" strokeWidth={2} dot={false} />
                  </ComposedChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>

        {/* Top Companies */}
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Companies</CardTitle>
            <CardDescription>Companies ranked by revenue and usage metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {metrics.topCompanies.map((company, index) => (
                <div key={company.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{company.name}</h4>
                      <p className="text-sm text-gray-500">{company.users} users • {company.vehicles} vehicles</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">${company.revenue.toLocaleString()}</p>
                    <p className="text-sm text-gray-500">Monthly Revenue</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
