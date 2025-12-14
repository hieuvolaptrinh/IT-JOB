"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/shadcn/button";
import { Badge } from "@/components/ui/shadcn/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/shadcn/avatar";
import {
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  MapPin,
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";

// User interface matching backend response
export interface AdminUser {
  id: number;
  fullName: string;
  email: string;
  phone?: string;
  gender?: string;
  dateOfBirth?: string;
  avatar?: string;
  coverImage?: string;
  role?: string;
  address?: string;
  createdAt?: string;
}

interface UserRowProps {
  user: AdminUser;
  onEdit?: (user: AdminUser) => void;
  onDelete?: (user: AdminUser) => void;
}

const getRoleColor = (role?: string) => {
  switch (role?.toLowerCase()) {
    case "admin":
      return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";
    case "employer":
    case "hr":
      return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400";
    case "user":
    case "candidate":
      return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400";
    default:
      return "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400";
  }
};

const getRoleIcon = (role?: string) => {
  switch (role?.toLowerCase()) {
    case "admin":
      return <Shield className="h-3 w-3" />;
    default:
      return null;
  }
};

// Table row component for users - renders full tr
export function AdminUserRow({ user, onEdit, onDelete }: UserRowProps) {
  return (
    <tr className="border-b hover:bg-muted/30 transition-colors">
      {/* User Info */}
      <td className="p-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 ring-2 ring-primary/10">
            <AvatarImage src={user.avatar} alt={user.fullName} />
            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
              {user.fullName?.charAt(0) || "U"}
            </AvatarFallback>
          </Avatar>
          <div>
            <Link 
              href={`/profile/${user.id}`}
              className="font-semibold hover:text-primary transition-colors"
            >
              {user.fullName}
            </Link>
            <p className="text-sm text-muted-foreground">ID: {user.id}</p>
          </div>
        </div>
      </td>

      {/* Contact */}
      <td className="p-4">
        <div className="space-y-1 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Mail className="h-3 w-3" />
            <span className="truncate max-w-[180px]">{user.email}</span>
          </div>
          {user.phone && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="h-3 w-3" />
              <span>{user.phone}</span>
            </div>
          )}
        </div>
      </td>

      {/* Role */}
      <td className="p-4">
        <Badge className={cn("font-mono text-xs gap-1", getRoleColor(user.role))}>
          {getRoleIcon(user.role)}
          {user.role?.toUpperCase() || "USER"}
        </Badge>
      </td>

      {/* Status - Always active for now */}
      <td className="p-4">
        <div className="flex items-center gap-2">
          <CheckCircle className="h-4 w-4 text-green-500" />
          <span className="text-sm">Active</span>
        </div>
      </td>

      {/* Gender */}
      <td className="p-4">
        <span className="text-sm text-muted-foreground">
          {user.gender || "-"}
        </span>
      </td>

      {/* Created */}
      <td className="p-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>{user.createdAt ? new Date(user.createdAt).toLocaleDateString("vi-VN") : "-"}</span>
        </div>
      </td>

      {/* Actions */}
      <td className="p-4">
        <div className="flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
            asChild
          >
            <Link href={`/profile/${user.id}`}>
              <Eye className="h-4 w-4" />
            </Link>
          </Button>
          {onEdit && (
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => onEdit(user)}
            >
              <Edit className="h-4 w-4" />
            </Button>
          )}
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-100"
              onClick={() => onDelete(user)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      </td>
    </tr>
  );
}

// Get columns for users table
export function getUserTableColumns() {
  return [
    { key: "user", header: "Người dùng", width: "20%" },
    { key: "contact", header: "Liên hệ", width: "22%" },
    { key: "role", header: "Vai trò", width: "10%" },
    { key: "status", header: "Trạng thái", width: "10%" },
    { key: "gender", header: "Giới tính", width: "10%" },
    { key: "created", header: "Ngày tạo", width: "15%" },
    { key: "actions", header: "Thao tác", width: "13%" },
  ];
}

export default AdminUserRow;
