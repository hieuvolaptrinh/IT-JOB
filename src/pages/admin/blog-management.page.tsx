"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/shadcn/card";
import { Badge } from "@/components/ui/shadcn/badge";
import { Button } from "@/components/ui/shadcn/button";
import { Input } from "@/components/ui/shadcn/input";
import { 
  FileText, 
  Search, 
  Plus,
  Eye,
  Edit,
  Trash2,
  Heart,
  MessageSquare,
  Share2,
  Calendar,
  User,
  TrendingUp
} from "lucide-react";
import { cn } from "@/lib/utils";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  author: string;
  category: string;
  status: "published" | "draft" | "scheduled";
  publishDate: string;
  views: number;
  likes: number;
  comments: number;
  image?: string;
}

const BlogManagement = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const posts: BlogPost[] = [
    {
      id: 1,
      title: "How to Ace Your Technical Interview",
      excerpt: "Essential tips and strategies for succeeding in technical interviews...",
      author: "Nguyen Van A",
      category: "Career Tips",
      status: "published",
      publishDate: "2025-01-25",
      views: 2450,
      likes: 156,
      comments: 23,
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400"
    },
    {
      id: 2,
      title: "Top 10 Programming Languages in 2025",
      excerpt: "Discover the most in-demand programming languages this year...",
      author: "Tran Thi B",
      category: "Technology",
      status: "published",
      publishDate: "2025-01-22",
      views: 3120,
      likes: 234,
      comments: 45,
      image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=400"
    },
    {
      id: 3,
      title: "Remote Work Best Practices",
      excerpt: "How to stay productive while working from home...",
      author: "Le Van C",
      category: "Work Culture",
      status: "draft",
      publishDate: "2025-01-30",
      views: 0,
      likes: 0,
      comments: 0,
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400"
    },
    {
      id: 4,
      title: "Building Your Personal Brand",
      excerpt: "Strategies for establishing yourself as an industry expert...",
      author: "Pham Thi D",
      category: "Career Tips",
      status: "scheduled",
      publishDate: "2025-02-01",
      views: 0,
      likes: 0,
      comments: 0,
      image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400"
    },
    {
      id: 5,
      title: "Understanding Salary Negotiations",
      excerpt: "Get the compensation you deserve with these negotiation tactics...",
      author: "Hoang Van E",
      category: "Career Tips",
      status: "published",
      publishDate: "2025-01-20",
      views: 1890,
      likes: 98,
      comments: 17,
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400"
    },
  ];

  const getStatusColor = (status: BlogPost["status"]) => {
    switch (status) {
      case "published":
        return "bg-green-100 text-green-700";
      case "draft":
        return "bg-yellow-100 text-yellow-700";
      case "scheduled":
        return "bg-blue-100 text-blue-700";
    }
  };

  const stats = [
    { label: "Total Posts", value: posts.length, icon: FileText, color: "text-blue-600" },
    { label: "Published", value: posts.filter(p => p.status === "published").length, icon: Eye, color: "text-green-600" },
    { label: "Total Views", value: posts.reduce((sum, p) => sum + p.views, 0).toLocaleString(), icon: TrendingUp, color: "text-purple-600" },
    { label: "Total Engagement", value: posts.reduce((sum, p) => sum + p.likes + p.comments, 0), icon: Heart, color: "text-red-600" },
  ];

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold font-mono bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            Blog Management
          </h1>
          <p className="text-muted-foreground text-lg">
            Create and manage blog posts
          </p>
        </div>
        <Button className="gap-2 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700">
          <Plus className="h-4 w-4" />
          New Post
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground uppercase tracking-wide">
                    {stat.label}
                  </p>
                  <p className="text-3xl font-bold mt-2">{stat.value}</p>
                </div>
                <stat.icon className={cn("h-10 w-10", stat.color)} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search posts by title or category..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredPosts.map((post) => (
          <Card key={post.id} className="hover:shadow-lg transition-all duration-300 group overflow-hidden">
            {post.image && (
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <Badge className={cn("absolute top-4 right-4 font-mono", getStatusColor(post.status))}>
                  {post.status.toUpperCase()}
                </Badge>
              </div>
            )}
            <CardContent className="p-6 space-y-4">
              <div>
                <h3 className="text-xl font-bold group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                  {post.excerpt}
                </p>
              </div>

              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(post.publishDate).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Badge variant="outline" className="font-mono">
                  {post.category}
                </Badge>
              </div>

              {post.status === "published" && (
                <div className="flex items-center gap-6 text-sm pt-2 border-t">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Eye className="h-4 w-4" />
                    <span>{post.views.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Heart className="h-4 w-4" />
                    <span>{post.likes}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MessageSquare className="h-4 w-4" />
                    <span>{post.comments}</span>
                  </div>
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="gap-2 flex-1">
                  <Eye className="h-4 w-4" />
                  View
                </Button>
                <Button variant="outline" size="sm" className="gap-2 flex-1">
                  <Edit className="h-4 w-4" />
                  Edit
                </Button>
                <Button variant="outline" size="sm" className="gap-2 text-red-600 hover:text-red-700">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default BlogManagement;
