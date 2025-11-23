import Stack from "../../components/ui/react.bits/stacks";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/shadcn/avatar";
import { Button } from "@/components/ui/shadcn/button";
import { Badge } from "@/components/ui/shadcn/badge";
import {
  Facebook,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Globe,
  Heart,
  ArrowRight,
} from "lucide-react";

const images = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?q=80&w=500&auto=format",
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1449844908441-8829872d2607?q=80&w=500&auto=format",
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1452626212852-811d58933cae?q=80&w=500&auto=format",
  },
  {
    id: 4,
    img: "https://images.unsplash.com/photo-1572120360610-d971b9d7767c?q=80&w=500&auto=format",
  },
];
const UserFooter = () => {
  return (
    <footer className="mt-10 py-12 mx-auto px-4 backdrop-blur-sm bg-primary/5 border-t border-border/50">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 px-20">
        {/* Logo và Social Links */}
        <div className="md:col-span-4 lg:col-span-3">
          <div className="flex items-center space-x-3 mb-6">
            <Avatar className="cursor-target h-12 w-12 ring-2 ring-primary/20">
              <AvatarImage src="https://github.com/shadcn.png" alt="IT Job" />
              <AvatarFallback className="bg-gradient-to-br from-sky-400 to-purple-600 text-white font-semibold">
                IJ
              </AvatarFallback>
            </Avatar>
            <h1 className="text-3xl font-bold">
              <span className="bg-gradient-to-r from-sky-500 to-purple-600 bg-clip-text text-transparent">
                IT
              </span>
              <span className="text-muted-foreground">-</span>
              <span className="bg-gradient-to-r from-purple-600 to-fuchsia-500 bg-clip-text text-transparent">
                Job
              </span>
            </h1>
          </div>

          <p className="text-muted-foreground mb-6 leading-relaxed">
            Nền tảng kết nối nhân tài IT hàng đầu Việt Nam. Tạo cầu nối giữa các
            chuyên gia công nghệ và cơ hội nghề nghiệp tuyệt vời.
          </p>

          <div className="flex space-x-3">
            <Button
              variant="outline"
              size="icon"
              className="cursor-target hover:bg-primary  transition-colors"
            >
              <Github className="cursor-target h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="cursor-target hover:bg-primary  transition-colors"
            >
              <Linkedin className="cursor-target h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="cursor-target hover:bg-primary  transition-colors"
            >
              <Facebook className="cursor-target h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* About Us Section */}
        <div className="md:col-span-2">
          <h3 className="font-semibold text-foreground mb-4">Về chúng tôi</h3>
          <ul className="space-y-3">
            <li>
              <a
                href="#"
                className="cursor-target text-muted-foreground hover:text-primary transition-colors flex items-center group"
              >
                Giới thiệu
                <ArrowRight className="cursor-target h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </li>
            <li>
              <a
                href="#"
                className="cursor-target text-muted-foreground hover:text-primary transition-colors flex items-center group"
              >
                Tầm nhìn
                <ArrowRight className="cursor-target h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </li>
            <li>
              <a
                href="#"
                className="cursor-target text-muted-foreground hover:text-primary transition-colors flex items-center group"
              >
                Sứ mệnh
                <ArrowRight className="cursor-target h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </li>
            <li>
              <a
                href="#"
                className="cursor-target text-muted-foreground hover:text-primary transition-colors flex items-center group"
              >
                Đội ngũ
                <ArrowRight className="cursor-target h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </li>
            <li>
              <a
                href="#"
                className="cursor-target text-muted-foreground hover:text-primary transition-colors flex items-center group"
              >
                Tuyển dụng
                <ArrowRight className="cursor-target h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </li>
          </ul>
        </div>

        {/* Services Section */}
        <div className="md:col-span-2">
          <h3 className="font-semibold text-foreground mb-4">Dịch vụ</h3>
          <ul className="space-y-3">
            <li>
              <a
                href="#"
                className="cursor-target text-muted-foreground hover:text-primary transition-colors flex items-center group"
              >
                Tìm việc làm
                <ArrowRight className="cursor-target h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </li>
            <li>
              <a
                href="#"
                className="cursor-target text-muted-foreground hover:text-primary transition-colors flex items-center group"
              >
                Đăng tin tuyển dụng
                <ArrowRight className="cursor-target h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </li>
            <li>
              <a
                href="#"
                className="cursor-target text-muted-foreground hover:text-primary transition-colors flex items-center group"
              >
                Tư vấn nghề nghiệp
                <ArrowRight className="cursor-target h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </li>
            <li>
              <a
                href="#"
                className="cursor-target text-muted-foreground hover:text-primary transition-colors flex items-center group"
              >
                Đánh giá kỹ năng
                <ArrowRight className="cursor-target h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </li>
            <li>
              <a
                href="#"
                className="cursor-target text-muted-foreground hover:text-primary transition-colors flex items-center group"
              >
                Khóa học
                <ArrowRight className="cursor-target h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="md:col-span-2">
          <h3 className="font-semibold text-foreground mb-4">Liên hệ</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3 text-muted-foreground">
              <Mail className="cursor-target h-4 w-4 text-primary" />
              <span className="text-sm">contact@itjob.vn</span>
            </div>
            <div className="flex items-center space-x-3 text-muted-foreground">
              <Phone className="cursor-target h-4 w-4 text-primary" />
              <span className="text-sm">+84 123 456 789</span>
            </div>
            <div className="flex items-center space-x-3 text-muted-foreground">
              <MapPin className="cursor-target h-4 w-4 text-primary" />
              <span className="text-sm">Tp. Hồ Chí Minh, Việt Nam</span>
            </div>
            <div className="flex items-center space-x-3 text-muted-foreground">
              <Globe className="cursor-target h-4 w-4 text-primary" />
              <span className="text-sm">www.itjob.vn</span>
            </div>
          </div>

          <div className="mt-4">
            <Badge
              variant="secondary"
              className="cursor-target bg-gradient-to-r from-sky-100 to-purple-100 text-sky-800 dark:from-purple-900/20 dark:to-sky-900/20 dark:text-purple-300"
            >
              🔥 Mới ra mắt
            </Badge>
          </div>
        </div>

        {/* Interactive Stack */}
        <div className="md:col-span-2  ">
          <h3 className="font-semibold text-foreground mb-4">
            Hình ảnh tiêu biểu
          </h3>

          <Stack
            // randomRotation={true}
            sensitivity={150}
            sendToBackOnClick={true}
            cardDimensions={{ width: 200, height: 200 }}
            cardsData={images}
            animationConfig={{ stiffness: 200, damping: 25 }}
          />

          <Badge
            variant="outline"
            className="cursor-target text-xs bg-card/80 backdrop-blur-sm mt-5"
          >
            Kéo thả để tương tác
          </Badge>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-12 pt-8 border-t border-border/50">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2 text-muted-foreground">
            <span className="text-sm">© 2024 IT-Job Platform.</span>
            <span className="text-sm">Được phát triển với</span>
            <Heart className="cursor-target h-4 w-4 text-red-500 fill-current animate-pulse" />
            <span className="text-sm">tại Việt Nam</span>
          </div>

          <div className="flex space-x-6 text-sm">
            <a
              href="#"
              className="cursor-target text-muted-foreground hover:text-primary transition-colors"
            >
              Điều khoản sử dụng
            </a>
            <a
              href="#"
              className="cursor-target text-muted-foreground hover:text-primary transition-colors"
            >
              Chính sách bảo mật
            </a>
            <a
              href="#"
              className="cursor-target text-muted-foreground hover:text-primary transition-colors"
            >
              Cookie
            </a>
            <a
              href="#"
              className="cursor-target text-muted-foreground hover:text-primary transition-colors"
            >
              Trợ giúp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default UserFooter;
