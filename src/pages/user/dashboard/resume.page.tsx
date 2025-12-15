"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/shadcn/card";
import { Button } from "@/components/ui/shadcn/button";
import { FileText, Upload, Plus, X, Loader2 } from "lucide-react";
import { useAuth } from "@/providers/auth.provider";
import { userApi } from "@/apis/user.api";
import { skillApi } from "@/apis/skill.api";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/shadcn/dialog";
import { Input } from "@/components/ui/shadcn/input";
import { ScrollArea } from "@/components/ui/shadcn/scroll-area";

interface Skill {
  id: number;
  name: string;
}

export default function ResumePage() {
  const { user, token } = useAuth();
  const [userSkills, setUserSkills] = useState<Skill[]>([]);
  const [allSkills, setAllSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [addingSkill, setAddingSkill] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Load user skills
  useEffect(() => {
    if (user?.id && token) {
      loadUserSkills();
    }
  }, [user?.id, token]);

  const loadUserSkills = async () => {
    if (!user?.id || !token) return;
    
    try {
      setLoading(true);
      console.log("Loading skills for user:", user.id);
      const response = await userApi.getSkills(user.id, token);
      console.log("Skills API response:", response);
      console.log("Response type:", typeof response);
      console.log("Is array?", Array.isArray(response));
      
      // Handle different response formats
      let skills: Skill[] = [];
      if (Array.isArray(response)) {
        skills = response;
      } else if (response && typeof response === 'object' && 'data' in response) {
        skills = Array.isArray((response as any).data) ? (response as any).data : [];
      } else if (response && typeof response === 'object' && '$values' in response) {
        skills = Array.isArray((response as any).$values) ? (response as any).$values : [];
      }
      
      console.log("Final skills:", skills);
      setUserSkills(skills);
    } catch (error) {
      console.error("Failed to load user skills:", error);
      setUserSkills([]);
    } finally {
      setLoading(false);
    }
  };

  // Load all skills when dialog opens
  const loadAllSkills = async () => {
    if (!token) return;
    
    try {
      const response = await skillApi.getAll(1, 100, token);
      setAllSkills(response.data || []);
    } catch (error) {
      console.error("Failed to load all skills:", error);
    }
  };

  // Handle add skill
  const handleAddSkill = async (skillId: number) => {
    if (!user?.id || !token) return;
    
    try {
      setAddingSkill(true);
      await userApi.addSkill(user.id, skillId, token);
      await loadUserSkills();
      setDialogOpen(false);
      setSearchQuery("");
    } catch (error) {
      console.error("Failed to add skill:", error);
      alert("Thêm kỹ năng thất bại");
    } finally {
      setAddingSkill(false);
    }
  };

  // Handle remove skill
  const handleRemoveSkill = async (skillId: number) => {
    if (!user?.id || !token) return;
    
    try {
      await userApi.removeSkill(user.id, skillId, token);
      await loadUserSkills();
    } catch (error) {
      console.error("Failed to remove skill:", error);
      alert("Xóa kỹ năng thất bại");
    }
  };

  // Filter skills
  const filteredSkills = Array.isArray(allSkills) ? allSkills.filter(
    (skill) =>
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !Array.isArray(userSkills) ? true : !userSkills.some((us) => us.id === skill.id)
  ) : [];

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              Vui lòng đăng nhập để xem hồ sơ
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Hồ sơ / CV của tôi</h1>
          
        </div>

        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="text-foreground">Thông tin chung</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-foreground">Họ và tên</label>
                <p className="text-muted-foreground">{user.fullName}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground">Email</label>
                <p className="text-muted-foreground">{user.email}</p>
              </div>
              {user.phone && (
                <div>
                  <label className="text-sm font-medium text-foreground">Số điện thoại</label>
                  <p className="text-muted-foreground">{user.phone}</p>
                </div>
              )}
              {user.address && (
                <div>
                  <label className="text-sm font-medium text-foreground">Địa chỉ</label>
                  <p className="text-muted-foreground">{user.address}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-foreground">Kỹ năng</CardTitle>
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  size="sm"
                  onClick={loadAllSkills}
                  className="hover:scale-105 transition-transform"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Thêm kỹ năng
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card">
                <DialogHeader>
                  <DialogTitle className="text-foreground">Chọn kỹ năng</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <Input
                    placeholder="Tìm kiếm kỹ năng..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-background"
                  />
                  <ScrollArea className="h-[300px] pr-4">
                    <div className="space-y-2">
                      {filteredSkills.length === 0 ? (
                        <p className="text-center text-muted-foreground py-4">
                          {searchQuery ? "Không tìm thấy kỹ năng" : "Không có kỹ năng khả dụng"}
                        </p>
                      ) : (
                        filteredSkills.map((skill) => (
                          <Button
                            key={skill.id}
                            variant="outline"
                            className="w-full justify-start hover:bg-primary/10 hover:text-primary"
                            onClick={() => handleAddSkill(skill.id)}
                            disabled={addingSkill}
                          >
                            {skill.name}
                          </Button>
                        ))
                      )}
                    </div>
                  </ScrollArea>
                </div>
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex justify-center py-4">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
              </div>
            ) : userSkills.length === 0 ? (
              <p className="text-center text-muted-foreground py-4">
                Chưa có kỹ năng nào. Hãy thêm kỹ năng của bạn!
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {userSkills.map((skill) => (
                  <span
                    key={skill.id}
                    className="group px-3 py-1 bg-primary/10 text-primary rounded-full text-sm flex items-center gap-2 hover:bg-primary/20 transition-colors"
                  >
                    {skill.name}
                    <button
                      onClick={() => handleRemoveSkill(skill.id)}
                      className="hover:bg-primary/30 rounded-full p-0.5 transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-card">
          <CardHeader>
            <CardTitle className="text-foreground">CV đã tải lên</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed rounded-lg p-8 text-center">
              <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground mb-4">
                Chưa có CV nào được tải lên
              </p>
              <Button variant="outline" className="hover:bg-primary/10 hover:text-primary">
                <Upload className="h-4 w-4 mr-2" />
                Tải CV lên
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
