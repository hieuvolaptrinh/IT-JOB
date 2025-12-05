import { Company } from "@/types/company.type";

export const companiesMockData: Company[] = [
  {
    id: "1",
    slug: "fpt-software",
    name: "FPT Software",
    logoUrl: "/logo-company.jpg",
    coverUrl: "/cover.png",
    shortDescription:
      "Công ty phần mềm hàng đầu Việt Nam với hơn 30,000 nhân viên toàn cầu.",
    description: `FPT Software là công ty Công nghệ thông tin toàn cầu hàng đầu, cung cấp các dịch vụ và giải pháp chuyển đổi số, tư vấn công nghệ, và phát triển phần mềm.

Với hơn 30,000 nhân viên tại 30 quốc gia, chúng tôi phục vụ hơn 1,000 khách hàng trên toàn thế giới, bao gồm các tập đoàn Fortune 500 và các doanh nghiệp hàng đầu trong nhiều lĩnh vực.

**Tầm nhìn:** Trở thành công ty dịch vụ công nghệ hàng đầu thế giới.
**Sứ mệnh:** Tạo ra giá trị bền vững cho khách hàng, nhân viên và cộng đồng thông qua đổi mới công nghệ.`,
    type: "Corporation",
    size: "500+",
    foundedAt: "1999",
    website: "https://fptsoftware.com",
    email: "contact@fpt.com.vn",
    phone: "024-7300-8866",
    facebook: "https://facebook.com/fptsoftware",
    linkedin: "https://linkedin.com/company/fpt-software",
    techStack: [
      "Java",
      "Spring Boot",
      ".NET",
      "React",
      "Angular",
      "AWS",
      "Azure",
      "DevOps",
      "Microservices",
      "AI/ML",
    ],
    openJobsCount: 25,
    location: "Hà Nội",
    locations: [
      {
        id: "1",
        address: "Tòa nhà FPT, Duy Tân, Cầu Giấy",
        city: "Hà Nội",
        country: "Vietnam",
        isPrimary: true,
      },
      {
        id: "2",
        address: "Tòa nhà FPT, Quận 9",
        city: "TP.HCM",
        country: "Vietnam",
      },
      {
        id: "3",
        address: "FPT Complex, Ngũ Hành Sơn",
        city: "Đà Nẵng",
        country: "Vietnam",
      },
    ],
    followers: 15420,
    isFollowing: false,
    rating: 4.5,
    reviews: 1250,
    reviewList: [
      {
        id: 1,
        userId: 101,
        userName: "Nguyễn Văn A",
        userAvatar: "https://github.com/shadcn.png",
        companyId: 1,
        rating: 5,
        comment:
          "Môi trường làm việc chuyên nghiệp, cơ hội thăng tiến rõ ràng.",
        createdAt: "2024-01-15T00:00:00",
        updatedAt: "2024-01-15T00:00:00",
      },
      {
        id: 2,
        userId: 102,
        userName: "Trần Thị B",
        userAvatar: "https://github.com/shadcn.png",
        companyId: 1,
        rating: 4,
        comment:
          "Chế độ đãi ngộ tốt, văn phòng đẹp. Tuy nhiên đôi khi phải OT.",
        createdAt: "2024-02-20T00:00:00",
        updatedAt: "2024-02-20T00:00:00",
      },
      {
        id: 5,
        userId: 101,
        userName: "Nguyễn Văn A",
        userAvatar: "https://github.com/shadcn.png",
        companyId: 1,
        rating: 5,
        comment:
          "Môi trường làm việc chuyên nghiệp, cơ hội thăng tiến rõ ràng.",
        createdAt: "2024-01-15T00:00:00",
        updatedAt: "2024-01-15T00:00:00",
      },
      {
        id: 6,
        userId: 102,
        userName: "Trần Thị B",
        userAvatar: "https://github.com/shadcn.png",
        companyId: 1,
        rating: 4,
        comment:
          "Chế độ đãi ngộ tốt, văn phòng đẹp. Tuy nhiên đôi khi phải OT.",
        createdAt: "2024-02-20T00:00:00",
        updatedAt: "2024-02-20T00:00:00",
      },
      {
        id: 3,
        userId: 101,
        userName: "Nguyễn Văn A",
        userAvatar: "https://github.com/shadcn.png",
        companyId: 1,
        rating: 5,
        comment:
          "Môi trường làm việc chuyên nghiệp, cơ hội thăng tiến rõ ràng.",
        createdAt: "2024-01-15T00:00:00",
        updatedAt: "2024-01-15T00:00:00",
      },
      {
        id: 4,
        userId: 102,
        userName: "Trần Thị B",
        userAvatar: "https://github.com/shadcn.png",
        companyId: 1,
        rating: 4,
        comment:
          "Chế độ đãi ngộ tốt, văn phòng đẹp. Tuy nhiên đôi khi phải OT.",
        createdAt: "2024-02-20T00:00:00",
        updatedAt: "2024-02-20T00:00:00",
      },
    ],
    jobs: [
      {
        id: "j1",
        slug: "senior-java-backend-developer",
        title: "Senior Java Backend Developer",
        level: "Senior",
        salary: "25 - 40 triệu VND",
        workType: "Full-time",
        location: "Hà Nội",
        techStack: [
          "Java",
          "Spring Boot",
          "Microservices",
          "PostgreSQL",
          "Redis",
        ],
        createdAt: "2024-12-01",
        applications: 45,
      },
      {
        id: "j2",
        slug: "reactjs-frontend-developer",
        title: "ReactJS Frontend Developer",
        level: "Mid",
        salary: "18 - 30 triệu VND",
        workType: "Hybrid",
        location: "Hà Nội",
        techStack: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
        createdAt: "2024-11-28",
        applications: 32,
      },
      {
        id: "j3",
        slug: "devops-engineer",
        title: "DevOps Engineer",
        level: "Senior",
        salary: "30 - 45 triệu VND",
        workType: "Full-time",
        location: "TP.HCM",
        techStack: ["AWS", "Docker", "Kubernetes", "Terraform", "CI/CD"],
        createdAt: "2024-11-25",
        applications: 28,
      },
    ],
  },
  {
    id: "2",
    slug: "vng-corporation",
    name: "VNG Corporation",
    logoUrl: "/logo-company.jpg",
    coverUrl: "/company-cover.jpg",
    shortDescription:
      "Tập đoàn công nghệ hàng đầu Việt Nam với Zalo, Zing MP3, và nhiều sản phẩm nổi tiếng.",
    description: `VNG Corporation là một trong những tập đoàn công nghệ Internet hàng đầu tại Việt Nam và Đông Nam Á.

Chúng tôi sở hữu và vận hành các nền tảng kỹ thuật số phục vụ hàng triệu người dùng mỗi ngày như Zalo (ứng dụng nhắn tin), Zing MP3 (nền tảng âm nhạc), ZaloPay (ví điện tử), và nhiều sản phẩm game nổi tiếng.

**Giá trị cốt lõi:**
- Đổi mới sáng tạo
- Tinh thần khởi nghiệp
- Làm việc nhóm hiệu quả
- Tôn trọng và phát triển con người`,
    type: "Product",
    size: "500+",
    foundedAt: "2004",
    website: "https://vng.com.vn",
    email: "career@vng.com.vn",
    phone: "028-7300-7979",
    facebook: "https://facebook.com/vngcorp",
    linkedin: "https://linkedin.com/company/vng",
    techStack: [
      "Java",
      "Go",
      "Python",
      "React",
      "Vue.js",
      "Kubernetes",
      "Kafka",
      "MongoDB",
      "Redis",
      "Machine Learning",
    ],
    openJobsCount: 18,
    location: "TP.HCM",
    locations: [
      {
        id: "1",
        address: "Tòa nhà VNG Campus, Tân Bình",
        city: "TP.HCM",
        country: "Vietnam",
        isPrimary: true,
      },
      {
        id: "2",
        address: "VNG Office, Hoàn Kiếm",
        city: "Hà Nội",
        country: "Vietnam",
      },
    ],
    followers: 22150,
    isFollowing: true,
    rating: 4.7,
    reviews: 980,
    jobs: [
      {
        id: "j4",
        slug: "senior-backend-engineer-zalo",
        title: "Senior Backend Engineer (Zalo Team)",
        level: "Senior",
        salary: "35 - 60 triệu VND",
        workType: "Full-time",
        location: "TP.HCM",
        techStack: ["Go", "Java", "Microservices", "Redis", "Kafka"],
        createdAt: "2024-11-30",
        applications: 67,
      },
      {
        id: "j5",
        slug: "mobile-developer-ios",
        title: "iOS Mobile Developer",
        level: "Mid",
        salary: "22 - 35 triệu VND",
        workType: "Full-time",
        location: "TP.HCM",
        techStack: ["Swift", "SwiftUI", "UIKit", "Combine"],
        createdAt: "2024-11-27",
        applications: 41,
      },
    ],
  },
  {
    id: "3",
    slug: "tiki-vn",
    name: "Tiki",
    logoUrl: "/logo-company.jpg",
    coverUrl: "/company-cover.jpg",
    shortDescription:
      "Sàn thương mại điện tử hàng đầu Việt Nam với công nghệ tiên tiến.",
    description: `Tiki.vn là một trong những công ty thương mại điện tử hàng đầu tại Việt Nam, được biết đến với dịch vụ giao hàng nhanh và cam kết về chất lượng sản phẩm.

Chúng tôi không chỉ là một nền tảng mua sắm, mà còn là một công ty công nghệ với đội ngũ kỹ sư tài năng xây dựng các hệ thống phức tạp phục vụ hàng triệu khách hàng.

**Môi trường làm việc:**
- Văn hóa startup năng động
- Cơ hội học hỏi và phát triển
- Benefits cạnh tranh
- Work-life balance`,
    type: "Product",
    size: "201-500",
    foundedAt: "2010",
    website: "https://tiki.vn",
    email: "tech@tiki.vn",
    phone: "1900-6035",
    techStack: [
      "Python",
      "Django",
      "React",
      "React Native",
      "PostgreSQL",
      "Redis",
      "Elasticsearch",
      "AWS",
    ],
    openJobsCount: 12,
    location: "TP.HCM",
    locations: [
      {
        id: "1",
        address: "Tòa nhà Viettel, Quận 10",
        city: "TP.HCM",
        country: "Vietnam",
        isPrimary: true,
      },
    ],
    followers: 8900,
    isFollowing: false,
    rating: 4.3,
    reviews: 567,
    jobs: [
      {
        id: "j6",
        slug: "python-backend-developer",
        title: "Python Backend Developer",
        level: "Mid",
        salary: "20 - 35 triệu VND",
        workType: "Full-time",
        location: "TP.HCM",
        techStack: ["Python", "Django", "PostgreSQL", "Redis"],
        createdAt: "2024-12-02",
        applications: 38,
      },
    ],
  },
  {
    id: "4",
    slug: "shopee-vietnam",
    name: "Shopee Vietnam",
    logoUrl: "/logo-company.jpg",
    coverUrl: "/company-cover.jpg",
    shortDescription:
      "Nền tảng thương mại điện tử và công nghệ hàng đầu khu vực Đông Nam Á.",
    description: `Shopee là nền tảng thương mại điện tử hàng đầu tại Đông Nam Á và Đài Loan, với sứ mệnh mang đến trải nghiệm mua sắm trực tuyến dễ dàng, an toàn và nhanh chóng.

Tại Việt Nam, Shopee đã trở thành một trong những ứng dụng được tải xuống nhiều nhất và sàn thương mại điện tử được yêu thích nhất.

**Tại sao chọn Shopee:**
- Làm việc với công nghệ tiên tiến
- Môi trường đa văn hóa
- Cơ hội phát triển sự nghiệp quốc tế
- Benefits hấp dẫn`,
    type: "Product",
    size: "500+",
    foundedAt: "2015",
    website: "https://shopee.vn",
    email: "careers.vn@shopee.com",
    techStack: [
      "Java",
      "Go",
      "Python",
      "React",
      "Vue.js",
      "Kubernetes",
      "Cassandra",
      "Kafka",
      "Redis",
    ],
    openJobsCount: 30,
    location: "TP.HCM",
    locations: [
      {
        id: "1",
        address: "Tòa nhà Sài Gòn Centre, Quận 1",
        city: "TP.HCM",
        country: "Vietnam",
        isPrimary: true,
      },
      {
        id: "2",
        address: "Shopee Office, Cầu Giấy",
        city: "Hà Nội",
        country: "Vietnam",
      },
    ],
    followers: 18700,
    isFollowing: false,
    rating: 4.6,
    reviews: 1450,
    jobs: [
      {
        id: "j7",
        slug: "senior-software-engineer-backend",
        title: "Senior Software Engineer (Backend)",
        level: "Senior",
        salary: "40 - 70 triệu VND",
        workType: "Full-time",
        location: "TP.HCM",
        techStack: ["Java", "Go", "Microservices", "Kafka", "Redis"],
        createdAt: "2024-11-29",
        applications: 89,
      },
    ],
  },
  {
    id: "5",
    slug: "base-vn",
    name: "Base.vn",
    logoUrl: "/logo-company.jpg",
    coverUrl: "/company-cover.jpg",
    shortDescription:
      "Startup công nghệ về giải pháp quản lý bán hàng và marketing tự động.",
    description: `Base.vn là nền tảng quản lý bán hàng và tự động hóa marketing hàng đầu tại Việt Nam, giúp doanh nghiệp tăng trưởng doanh số một cách bền vững.

Chúng tôi tin rằng công nghệ có thể giúp các doanh nghiệp Việt Nam cạnh tranh trên trường quốc tế.

**Văn hóa Base:**
- Startup mindset
- Ownership & responsibility
- Continuous learning
- Fun & friendship`,
    type: "Startup",
    size: "51-200",
    foundedAt: "2015",
    website: "https://base.vn",
    email: "hr@base.vn",
    phone: "1900-6018",
    techStack: [
      "Ruby on Rails",
      "React",
      "PostgreSQL",
      "Redis",
      "Docker",
      "AWS",
    ],
    openJobsCount: 8,
    location: "Hà Nội",
    locations: [
      {
        id: "1",
        address: "Tòa nhà CMC, Duy Tân, Cầu Giấy",
        city: "Hà Nội",
        country: "Vietnam",
        isPrimary: true,
      },
    ],
    followers: 3200,
    isFollowing: false,
    rating: 4.4,
    reviews: 189,
    jobs: [
      {
        id: "j8",
        slug: "fullstack-ruby-developer",
        title: "Fullstack Ruby Developer",
        level: "Mid",
        salary: "18 - 28 triệu VND",
        workType: "Hybrid",
        location: "Hà Nội",
        techStack: ["Ruby on Rails", "React", "PostgreSQL"],
        createdAt: "2024-12-01",
        applications: 24,
      },
    ],
  },
  {
    id: "6",
    slug: "nashtech-vietnam",
    name: "NashTech Vietnam",
    logoUrl: "/logo-company.jpg",
    coverUrl: "/company-cover.jpg",
    shortDescription:
      "Công ty phát triển phần mềm quốc tế với dịch vụ outsourcing chất lượng cao.",
    description: `NashTech là công ty dịch vụ phát triển phần mềm và chuyển đổi số toàn cầu, với hơn 25 năm kinh nghiệm phục vụ khách hàng trên toàn thế giới.

Tại Việt Nam, chúng tôi có hơn 2,000 kỹ sư tài năng làm việc trên các dự án công nghệ tiên tiến cho các tập đoàn lớn.

**Benefits:**
- Lương thưởng cạnh tranh
- Đào tạo chuyên sâu
- Cơ hội onsite nước ngoài
- Môi trường chuyên nghiệp`,
    type: "Outsourcing",
    size: "500+",
    foundedAt: "1997",
    website: "https://nashtechglobal.com",
    email: "recruitment@nashtechglobal.com",
    techStack: ["Java", ".NET", "React", "Angular", "AWS", "Azure", "DevOps"],
    openJobsCount: 45,
    location: "TP.HCM",
    locations: [
      {
        id: "1",
        address: "Tòa nhà Saigon Trade Center, Quận 1",
        city: "TP.HCM",
        country: "Vietnam",
        isPrimary: true,
      },
      {
        id: "2",
        address: "NashTech Office, Cầu Giấy",
        city: "Hà Nội",
        country: "Vietnam",
      },
      {
        id: "3",
        address: "NashTech Office, Hải Châu",
        city: "Đà Nẵng",
        country: "Vietnam",
      },
    ],
    followers: 6800,
    isFollowing: false,
    rating: 4.2,
    reviews: 845,
    jobs: [
      {
        id: "j9",
        slug: "senior-dotnet-developer",
        title: "Senior .NET Developer",
        level: "Senior",
        salary: "25 - 40 triệu VND",
        workType: "Full-time",
        location: "TP.HCM",
        techStack: [".NET Core", "C#", "Azure", "Microservices"],
        createdAt: "2024-11-26",
        applications: 52,
      },
    ],
  },
  {
    id: "7",
    slug: "momo-vn",
    name: "MoMo",
    logoUrl: "/logo-company.jpg",
    coverUrl: "/company-cover.jpg",
    shortDescription: "Ví điện tử số 1 Việt Nam với hơn 30 triệu người dùng.",
    description: `MoMo là ứng dụng thanh toán di động và ví điện tử hàng đầu tại Việt Nam, với sứ mệnh "Một Việt Nam không tiền mặt".

Chúng tôi đang xây dựng hệ sinh thái tài chính toàn diện với công nghệ tiên tiến, phục vụ hàng chục triệu người dùng mỗi ngày.

**Life at MoMo:**
- Innovative & fast-paced
- Strong technical culture
- Competitive compensation
- Great teammates`,
    type: "Product",
    size: "201-500",
    foundedAt: "2012",
    website: "https://momo.vn",
    email: "career@momo.vn",
    techStack: [
      "Java",
      "Go",
      "React",
      "React Native",
      "Kubernetes",
      "Kafka",
      "MongoDB",
      "Redis",
    ],
    openJobsCount: 22,
    location: "TP.HCM",
    locations: [
      {
        id: "1",
        address: "Tòa nhà Phú Mỹ Hưng, Quận 7",
        city: "TP.HCM",
        country: "Vietnam",
        isPrimary: true,
      },
      {
        id: "2",
        address: "MoMo Office, Cầu Giấy",
        city: "Hà Nội",
        country: "Vietnam",
      },
    ],
    followers: 12400,
    isFollowing: true,
    rating: 4.5,
    reviews: 723,
    jobs: [
      {
        id: "j10",
        slug: "backend-engineer-payment",
        title: "Backend Engineer (Payment Team)",
        level: "Senior",
        salary: "30 - 50 triệu VND",
        workType: "Full-time",
        location: "TP.HCM",
        techStack: ["Java", "Spring Boot", "Microservices", "Kafka"],
        createdAt: "2024-12-03",
        applications: 61,
      },
    ],
  },
  {
    id: "8",
    slug: "being-solutions",
    name: "Being Solutions",
    logoUrl: "/logo-company.jpg",
    coverUrl: "/company-cover.jpg",
    shortDescription:
      "Công ty phát triển sản phẩm công nghệ cho thị trường quốc tế.",
    description: `Being Solutions chuyên phát triển các sản phẩm công nghệ cho khách hàng quốc tế, đặc biệt là thị trường Nhật Bản và Mỹ.

Chúng tôi tự hào về văn hóa kỹ thuật mạnh mẽ và môi trường làm việc thân thiện, nơi mọi người được khuyến khích sáng tạo và đóng góp ý tưởng.`,
    type: "Product",
    size: "51-200",
    foundedAt: "2016",
    website: "https://being.solutions",
    email: "hr@being.solutions",
    techStack: ["React", "Node.js", "Python", "AWS", "Docker"],
    openJobsCount: 10,
    location: "Hà Nội",
    locations: [
      {
        id: "1",
        address: "Tòa nhà VTC Online, Trần Đại Nghĩa",
        city: "Hà Nội",
        country: "Vietnam",
        isPrimary: true,
      },
    ],
    followers: 2100,
    isFollowing: false,
    rating: 4.6,
    reviews: 142,
    jobs: [
      {
        id: "j11",
        slug: "nodejs-backend-developer",
        title: "Node.js Backend Developer",
        level: "Mid",
        salary: "18 - 30 triệu VND",
        workType: "Hybrid",
        location: "Hà Nội",
        techStack: ["Node.js", "Express", "MongoDB", "Redis"],
        createdAt: "2024-11-28",
        applications: 29,
      },
    ],
  },
];
