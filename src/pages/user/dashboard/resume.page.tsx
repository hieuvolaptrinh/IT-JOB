"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/shadcn/card";
import { Button } from "@/components/ui/shadcn/button";
import { FileText, Upload, Plus } from "lucide-react";

export default function ResumePage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Hồ sơ / CV của tôi</h1>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Tạo CV mới
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Thông tin chung</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Vị trí mong muốn</label>
                <p className="text-muted-foreground">Full Stack Developer</p>
              </div>
              <div>
                <label className="text-sm font-medium">Mức lương kỳ vọng</label>
                <p className="text-muted-foreground">20-30 triệu VNĐ</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Kỹ năng</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {[
                "React",
                "Next.js",
                "TypeScript",
                "Node.js",
                "MongoDB",
                "PostgreSQL",
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>CV đã tải lên</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="border-2 border-dashed rounded-lg p-8 text-center">
              <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground mb-4">
                Chưa có CV nào được tải lên
              </p>
              <Button variant="outline">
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
