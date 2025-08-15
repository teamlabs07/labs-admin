"use client";

import React, { useState } from "react";
import {
  Globe,
  ExternalLink,
  Check,
  AlertTriangle,
  X,
  RefreshCw,
  Save,
} from "../components/icons";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { mockSiteSettings } from "@/lib/mock-data";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("site");

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-heading">
            Settings
          </h1>
          <p className="text-muted-foreground">
            Manage your platform configuration and preferences
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Reset to Defaults
          </Button>
          <Button className="gap-2">
            <Save className="h-4 w-4" />
            Save All Changes
          </Button>
        </div>
      </div>

      {/* Settings Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="space-y-6"
      >
        <TabsList className="grid w-full grid-cols-1">
          <TabsTrigger value="site" className="gap-2">
            <Globe className="h-4 w-4" />
            Site
          </TabsTrigger>
        </TabsList>

        {/* Site Settings */}
        <TabsContent value="site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  General Information
                </CardTitle>
                <CardDescription>
                  Basic information about your platform
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">
                      Site Name
                    </Label>
                    <p className="text-base font-medium mt-1">
                      {mockSiteSettings.name}
                    </p>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">
                      Description
                    </Label>
                    <p className="text-base mt-1">
                      {mockSiteSettings.description}
                    </p>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">
                      Site URL
                    </Label>
                    <p className="text-base mt-1 text-primary">
                      <a
                        href={mockSiteSettings.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline flex items-center gap-1"
                      >
                        {mockSiteSettings.url}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">
                        Language
                      </Label>
                      <p className="text-base mt-1">
                        {mockSiteSettings.language}
                      </p>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">
                        Timezone
                      </Label>
                      <p className="text-base mt-1">
                        {mockSiteSettings.timezone === "America/New_York"
                          ? "Eastern Time"
                          : mockSiteSettings.timezone === "America/Chicago"
                          ? "Central Time"
                          : mockSiteSettings.timezone === "America/Los_Angeles"
                          ? "Pacific Time"
                          : mockSiteSettings.timezone}
                      </p>
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">
                      Currency
                    </Label>
                    <p className="text-base mt-1">
                      {mockSiteSettings.currency}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>
                  Contact details for your platform
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">
                      Support Email
                    </Label>
                    <p className="text-base mt-1">
                      <a
                        href={`mailto:${mockSiteSettings.supportEmail}`}
                        className="text-primary hover:underline"
                      >
                        {mockSiteSettings.supportEmail}
                      </a>
                    </p>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">
                      Contact Phone
                    </Label>
                    <p className="text-base mt-1">
                      <a
                        href={`tel:${mockSiteSettings.contactPhone}`}
                        className="text-primary hover:underline"
                      >
                        {mockSiteSettings.contactPhone}
                      </a>
                    </p>
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">
                      Address
                    </Label>
                    <p className="text-base mt-1">{mockSiteSettings.address}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* <Card>
              <CardHeader>
                <CardTitle>Platform Status</CardTitle>
                <CardDescription>
                  Current operational status and settings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">
                        Maintenance Mode
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        Current maintenance status
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          mockSiteSettings.maintenanceMode
                            ? "destructive"
                            : "success"
                        }
                      >
                        {mockSiteSettings.maintenanceMode
                          ? "Maintenance"
                          : "Active"}
                      </Badge>
                      {mockSiteSettings.maintenanceMode ? (
                        <AlertTriangle className="h-4 w-4 text-destructive" />
                      ) : (
                        <Check className="h-4 w-4 text-green-600" />
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">
                        User Registrations
                      </Label>
                      <p className="text-xs text-muted-foreground">
                        New user signup availability
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          mockSiteSettings.allowRegistrations
                            ? "success"
                            : "secondary"
                        }
                      >
                        {mockSiteSettings.allowRegistrations
                          ? "Open"
                          : "Closed"}
                      </Badge>
                      {mockSiteSettings.allowRegistrations ? (
                        <Check className="h-4 w-4 text-green-600" />
                      ) : (
                        <X className="h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card> */}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
