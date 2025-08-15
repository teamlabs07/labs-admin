"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Search,
  Filter,
  MoreHorizontal,
  Plus,
  Eye,
  Download,
  Edit,
  Trash2,
  Upload,
  Star,
  FileText,
  DollarSign, 
  Calendar,
  Languages,
  HardDrive,
  Target,
} from "../components/icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { StatsCard } from "@/components/dashboard/stats-card"; 
import { formatCurrency, formatDate } from "@/lib/utils";
import type { EBook } from "@/types"; 
import { supabase } from "../../lib/supabase";  

export default function EBooksPage() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [formatFilter, setFormatFilter] = useState("all");
  const [selectedEBook, setSelectedEBook] = useState<EBook | null>(null);

  const [ebooks, setEbooks] = useState<EBook[]>([]); 
    useEffect(() => {
      const fetchEbooks = async () => {
        const { data, error } = await supabase
          .from("ebooks")
          .select(`
            id,
            title,
            author,
            description,
            price,
            original_price,
            cover,
            category,
            pages,
            language,
            format,
            file,
            file_size,
            downloads,
            rating,
            reviews,
            status,
            created_at,
            tags
          `);
    
        if (error) {
          console.error("Error fetching eBooks:", error.message);
        } else {
          const mapped = data.map((ebook) => ({
            ...ebook,
            originalPrice: ebook.original_price,
            fileSize: ebook.file_size,
            createdAt: ebook.created_at,
          }));
          setEbooks(mapped);
        }
      };
    
      fetchEbooks();
    }, []);
  
    const handleDeleteEbook = async (
      id: string,
      coverPath?: string,
      filePath?: string
    ) => {
      const confirmed = window.confirm(
        "Are you sure you want to delete this eBook?"
      );
      if (!confirmed) return;

      try {
        // 1. Delete from Supabase Storage (cover and book files)
        if (coverPath) {
          await supabase.storage.from("ebooks").remove([coverPath]);
        }
        if (filePath) {
          await supabase.storage.from("ebooks").remove([filePath]);
        }

        // 2. Delete the record from the database
        const { error } = await supabase.from("ebooks").delete().eq("id", id);

        if (error) {
          console.error("Failed to delete eBook:", error.message);
          alert("Failed to delete eBook.");
          return;
        }

        // 3. Optionally: Refresh the list
        setEbooks((prev) => prev.filter((ebook) => ebook.id !== id));
        alert("eBook deleted successfully!");
      } catch (err) {
        console.error("Delete error:", err);
        alert("Something went wrong while deleting.");
      }
    };
  

  const filteredEBooks = ebooks.filter((ebook) => {
    const matchesSearch =
      ebook.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ebook.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (ebook.tags ?? []).some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );

    const matchesStatus =
      statusFilter === "all" || ebook.status === statusFilter;

    const matchesCategory =
      categoryFilter === "all" || ebook.category === categoryFilter;

    const matchesFormat =
      formatFilter === "all" || ebook.format === formatFilter;

    return matchesSearch && matchesStatus && matchesCategory && matchesFormat;
  });
  
  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "success";
      case "draft":
        return "warning";
      case "archived":
        return "secondary";
      default:
        return "secondary";
    }
  };

  const getFormatIcon = (format: string) => {
    switch (format.toLowerCase()) {
      case "pdf":
        return <FileText className="h-4 w-4 text-red-500" />;
      case "epub":
        return <BookOpen className="h-4 w-4 text-blue-500" />;
      case "mobi":
        return <BookOpen className="h-4 w-4 text-green-500" />;
      default:
        return <FileText className="h-4 w-4" />;
    }
  };

  const getFormatColor = (format: string) => {
    switch (format.toLowerCase()) {
      case "pdf":
        return "destructive";
      case "epub":
        return "default";
      case "mobi":
        return "success";
      default:
        return "secondary";
    }
  };

  // Calculate stats
  const totalEBooks = ebooks.length;

  const publishedEBooks = ebooks.filter(
    (book) => book.status === "published"
  ).length;

  const totalDownloads = ebooks.reduce(
    (sum, book) => sum + book.downloads,
    0
  ); 
 

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-heading">
            eBook Management
          </h1>
          <p className="text-muted-foreground">
            Manage your digital library, upload new eBooks, and track
            performance
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Export Library
          </Button>
          <Button
            className="gap-2"
            onClick={() => router.push("/ebooks/upload")}
          >
            <Plus className="h-4 w-4" />
            Upload eBook
          </Button>
        </div>
      </div>

      {/* eBook Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatsCard
          title="Total eBooks"
          value={totalEBooks} 
          trend="up"
          icon={BookOpen}
          description="Books in library"
        />
        <StatsCard
          title="Total Downloads"
          value={totalDownloads} 
          trend="up"
          icon={Download}
          description="Cumulative downloads"
        />
        <StatsCard
          title="Published Books"
          value={publishedEBooks} 
          trend="up"
          icon={Target}
          description="Live in store"
        />
      </div>

      {/* eBooks Management */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                eBook Library
              </CardTitle>
              <CardDescription>
                Manage your digital book collection and uploads
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-6 flex-wrap">
                <div className="relative flex-1 min-w-64 max-w-sm">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search eBooks..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="gap-2">
                      <Filter className="h-4 w-4" />
                      Status: {statusFilter === "all" ? "All" : statusFilter}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setStatusFilter("all")}>
                      All eBooks
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => setStatusFilter("published")}
                    >
                      Published
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setStatusFilter("draft")}>
                      Draft
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => setStatusFilter("archived")}
                    >
                      Archived
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="gap-2">
                      <FileText className="h-4 w-4" />
                      Format:{" "}
                      {formatFilter === "all"
                        ? "All"
                        : formatFilter.toUpperCase()}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuLabel>Filter by Format</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setFormatFilter("all")}>
                      All Formats
                    </DropdownMenuItem> 
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="gap-2">
                      <Target className="h-4 w-4" />
                      Category:{" "}
                      {categoryFilter === "all" ? "All" : categoryFilter}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuLabel>Filter by Category</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setCategoryFilter("all")}>
                      All Categories
                    </DropdownMenuItem> 
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredEBooks.map((ebook) => (
                  <Card
                    key={ebook.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${
                      selectedEBook?.id === ebook.id
                        ? "ring-2 ring-primary"
                        : ""
                    }`}
                    onClick={() => !handleDeleteEbook && setSelectedEBook(ebook)}
                  >
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        {/* Book Cover */}
                        <div className="aspect-[3/4] relative overflow-hidden rounded-lg bg-muted">
                          <img
                            src={ebook.cover}
                            alt={ebook.title}
                            className="object-cover w-full h-full"
                          />
                          <div className="absolute top-2 left-2">
                            <Badge
                              variant={getFormatColor(ebook.format) as any}
                              className="gap-1"
                            >
                              {getFormatIcon(ebook.format)}
                              {ebook.format.toUpperCase()}
                            </Badge>
                          </div>
                          <div className="absolute top-2 right-2">
                            <Badge
                              variant={getStatusColor(ebook.status) as any}
                            >
                              {ebook.status}
                            </Badge>
                          </div>
                        </div>

                        {/* Book Info */}
                        <div className="space-y-2">
                          <h3 className="font-semibold text-sm line-clamp-2">
                            {ebook.title}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            by {ebook.author}
                          </p>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-xs font-medium">
                              {ebook.rating}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              ({ebook.reviews} reviews)
                            </span>
                          </div>
                        </div>

                        {/* Pricing */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm">
                              {formatCurrency(ebook.price)}
                            </span>
                            {ebook.originalPrice && (
                              <span className="text-xs text-muted-foreground line-through">
                                {formatCurrency(ebook.originalPrice)}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Download className="h-3 w-3" />
                            {ebook.downloads}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between pt-2">
                          <Badge variant="outline" className="text-xs">
                            {ebook.category}
                          </Badge>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem
                                onClick={() => setSelectedEBook(ebook)}
                              >
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit eBook
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Download className="h-4 w-4 mr-2" />
                                Download File
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                className="text-destructive"
                                onClick={() =>
                                  handleDeleteEbook(
                                    ebook.id,
                                    ebook.cover,
                                    ebook?.file,
                                  )
                                }
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete eBook
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {filteredEBooks.length === 0 && (
                <div className="text-center py-12">
                  <BookOpen className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-medium mb-2">No eBooks found</h3>
                  <p className="text-muted-foreground mb-4">
                    No eBooks match your current filters.
                  </p>
                  <Button
                    className="gap-2"
                    onClick={() => router.push("/ebooks/upload")}
                  >
                    <Plus className="h-4 w-4" />
                    Upload First eBook
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* eBook Details Sidebar */}
        <div>
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                eBook Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              {selectedEBook ? (
                <div className="space-y-6">
                  {/* Book Cover & Title */}
                  <div className="space-y-3">
                    <div className="aspect-[3/4] relative overflow-hidden rounded-lg bg-muted max-w-48 mx-auto">
                      <img
                        src={selectedEBook.cover}
                        alt={selectedEBook.title}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <div className="text-center space-y-1">
                      <h3 className="font-semibold text-lg">
                        {selectedEBook.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        by {selectedEBook.author}
                      </p>
                      <div className="flex items-center justify-center gap-2">
                        <Badge
                          variant={getStatusColor(selectedEBook.status) as any}
                        >
                          {selectedEBook.status}
                        </Badge>
                        <Badge
                          variant={getFormatColor(selectedEBook.format) as any}
                          className="gap-1"
                        >
                          {getFormatIcon(selectedEBook.format)}
                          {selectedEBook.format.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Rating & Reviews */}
                  <div className="space-y-2">
                    <h4 className="font-medium flex items-center gap-2">
                      <Star className="h-4 w-4" />
                      Rating & Reviews
                    </h4>
                    <div className="p-3 bg-muted/30 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < Math.floor(selectedEBook.rating)
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="font-medium">
                          {selectedEBook.rating}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Based on {selectedEBook.reviews} reviews
                      </p>
                    </div>
                  </div>

                  {/* Book Details */}
                  <div className="space-y-2">
                    <h4 className="font-medium flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      Book Information
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Category:</span>
                        <Badge variant="outline">
                          {selectedEBook.category}
                        </Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Pages:</span>
                        <span>{selectedEBook.pages}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Language:</span>
                        <div className="flex items-center gap-1">
                          <Languages className="h-3 w-3" />
                          <span>{selectedEBook.language}</span>
                        </div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          File Size:
                        </span>
                        <div className="flex items-center gap-1">
                          <HardDrive className="h-3 w-3" />
                          <span>{selectedEBook.fileSize} MB</span>
                        </div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          Downloads:
                        </span>
                        <div className="flex items-center gap-1">
                          <Download className="h-3 w-3" />
                          <span>{selectedEBook.downloads}</span>
                        </div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Created:</span>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          <span>{formatDate(selectedEBook.createdAt)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Pricing */}
                  <div className="space-y-2">
                    <h4 className="font-medium flex items-center gap-2">
                      <DollarSign className="h-4 w-4" />
                      Pricing
                    </h4>
                    <div className="p-3 bg-muted/30 rounded-lg space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">Current Price:</span>
                        <span className="font-bold">
                          {formatCurrency(selectedEBook.price)}
                        </span>
                      </div>
                      {selectedEBook.originalPrice && (
                        <div className="flex justify-between">
                          <span className="text-sm">Original Price:</span>
                          <span className="text-sm line-through text-muted-foreground">
                            {formatCurrency(selectedEBook.originalPrice)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="space-y-2">
                    <h4 className="font-medium">Tags</h4>
                    <div className="flex flex-wrap gap-1">
                      {selectedEBook.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="text-xs"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <h4 className="font-medium">Description</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {selectedEBook.description}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="space-y-2">
                    <Button className="w-full gap-2">
                      <Edit className="h-4 w-4" />
                      Edit eBook
                    </Button>
                    <Button variant="outline" className="w-full gap-2">
                      <Download className="h-4 w-4" />
                      Download File
                    </Button>
                    {selectedEBook.status === "draft" && (
                      <Button variant="outline" className="w-full gap-2">
                        <Upload className="h-4 w-4" />
                        Publish eBook
                      </Button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <BookOpen className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="font-medium mb-2">Select an eBook</h3>
                  <p className="text-sm text-muted-foreground">
                    Click on an eBook to view its details here.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
