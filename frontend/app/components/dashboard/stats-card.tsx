import React from "react";
import { LucideIcon, TrendingUp, TrendingDown, Minus } from "../icons";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { cn, formatCurrency, formatPercentage } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: number;
  trend?: "up" | "down" | "stable";
  icon: LucideIcon;
  description?: string;
  format?: "currency" | "number" | "percentage";
  className?: string;
}

export function StatsCard({
  title,
  value,
  change,
  trend,
  icon: Icon,
  description,
  format = "number",
  className,
}: StatsCardProps) {
  const formatValue = (val: string | number) => {
    if (typeof val === "string") return val;

    switch (format) {
      case "currency":
        return formatCurrency(val);
      case "percentage":
        return formatPercentage(val);
      default:
        return val.toLocaleString();
    }
  };

  const getTrendIcon = () => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-3 w-3" />;
      case "down":
        return <TrendingDown className="h-3 w-3" />;
      default:
        return <Minus className="h-3 w-3" />;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case "up":
        return "text-success";
      case "down":
        return "text-destructive";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <Card className={cn("relative overflow-hidden", className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground font-heading">
          {title}
        </CardTitle>
        <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="h-4 w-4 text-primary" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-2">
          <div className="text-2xl font-bold">{formatValue(value)}</div>
          {change !== undefined && (
            <Badge
              variant="secondary"
              className={cn(
                "flex items-center gap-1 text-xs font-medium",
                getTrendColor()
              )}
            >
              {getTrendIcon()}
              {Math.abs(change)}%
            </Badge>
          )}
        </div>
        {description && (
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        )}

        {/* Decorative background icon */}
        <div className="absolute -right-4 -top-4 opacity-10">
          <Icon className="h-16 w-16" />
        </div>
      </CardContent>
    </Card>
  );
}
