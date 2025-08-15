"use client";

import React from "react";
import {
  DollarSign,
  Users,
  BookOpen,
  ShoppingCart,
  TrendingUp,
  Activity,
  Clock,
  Target,
} from "../components/icons";
import { StatsCard } from "@/components/dashboard/stats-card";
import { OverviewChart } from "@/components/dashboard/overview-chart";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  mockAnalytics,
  mockActivityItems,
  generateRevenueChart,
  generateUserGrowthChart,
  generateCoursePerformanceChart,
} from "@/lib/mock-data";
import { formatDateTime } from "@/lib/utils";

export default function DashboardPage() {
  const revenueData = generateRevenueChart();
  const userGrowthData = generateUserGrowthChart();
  const coursePerformanceData = generateCoursePerformanceChart();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-heading">
            Dashboard
          </h1>
          <p className="text-muted-foreground">
            Overview of your admin panel performance and key metrics
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Clock className="h-4 w-4 mr-2 " />
            Last 30 days
          </Button>
          <Button size="sm">
            <TrendingUp className="h-4 w-4 mr-2" />
            View Reports
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatsCard
          title="Total Revenue"
          value={mockAnalytics.revenue.total}
          change={mockAnalytics.revenue.growth}
          trend="up"
          icon={DollarSign}
          format="currency"
          description="Total revenue this month"
        />
        <StatsCard
          title="Active Users"
          value={mockAnalytics.users.active}
          change={mockAnalytics.users.growth}
          trend="up"
          icon={Users}
          description="Currently active users"
        />
        <StatsCard
          title="Total Courses"
          value={mockAnalytics.courses.published}
          change={15.2}
          trend="up"
          icon={BookOpen}
          description="Published courses"
        />
        <StatsCard
          title="Total Sales"
          value={mockAnalytics.sales.total}
          change={mockAnalytics.sales.growth}
          trend="up"
          icon={ShoppingCart}
          description="Sales this month"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <OverviewChart
          title="Revenue Overview"
          description="Monthly revenue for the past 7 months"
          data={revenueData}
          type="area"
          color="#3b82f6"
        />
        <OverviewChart
          title="User Growth"
          description="User registration growth over time"
          data={userGrowthData}
          type="line"
          color="#10b981"
        />
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Course Performance */}
        <div className="xl:col-span-2">
          <OverviewChart
            title="Course Performance"
            description="Course enrollments by category"
            data={coursePerformanceData}
            type="bar"
            color="#6366f1"
            height={300}
          />
        </div>

        {/* Quick Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
            <CardDescription>Key performance indicators</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">
                Course Completion Rate
              </span>
              <div className="flex items-center gap-2">
                <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-success transition-all duration-300"
                    style={{ width: `${mockAnalytics.courses.completion}%` }}
                  />
                </div>
                <span className="text-sm text-muted-foreground">
                  {mockAnalytics.courses.completion}%
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Active Instructors</span>
              <Badge variant="secondary">24</Badge>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Pending Reviews</span>
              <Badge variant="warning">8</Badge>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Support Tickets</span>
              <Badge variant="destructive">3</Badge>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">System Health</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-success rounded-full" />
                <span className="text-sm text-success">Healthy</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-heading">
            <Activity className="h-5 w-5" />
            Recent Activity
          </CardTitle>
          <CardDescription>
            Latest activities and updates from your platform
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockActivityItems.slice(0, 5).map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-4 pb-4 border-b last:border-0"
              >
                <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium">{activity.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {activity.description}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatDateTime(activity.timestamp)}
                  </p>
                </div>
                <Badge
                  variant={
                    activity.type === "user"
                      ? "default"
                      : activity.type === "course"
                      ? "secondary"
                      : activity.type === "order"
                      ? "success"
                      : "outline"
                  }
                  className="text-xs"
                >
                  {activity.type}
                </Badge>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t">
            <Button variant="outline" size="sm" className="w-full">
              View All Activities
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
