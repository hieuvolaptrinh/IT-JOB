"use client";

import React from "react";
import { Badge } from "@/components/ui/shadcn/badge";
import { Button } from "@/components/ui/shadcn/button";
import { Separator } from "@/components/ui/shadcn/separator";
import { Calendar, User, Clock, ArrowLeft, Share2, Bookmark } from "lucide-react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";

// Mock data - thay thế bằng API call thực tế
const blogPostsData: Record<string, any> = {
  "1": {
    id: 1,
    title: "Kinh nghiệm phỏng vấn vị trí Frontend Developer",
    author: "Nguyễn Văn A",
    date: "2024-12-01",
    category: "Phỏng vấn",
    readTime: "5 phút đọc",
    image: "/cover.png",
    content: `
## Giới thiệu

Phỏng vấn vị trí Frontend Developer là một quá trình đầy thách thức nhưng cũng rất thú vị. Trong bài viết này, tôi sẽ chia sẻ những kinh nghiệm của mình sau nhiều lần phỏng vấn tại các công ty công nghệ.

## Chuẩn bị trước phỏng vấn

### 1. Kiến thức nền tảng

Đảm bảo bạn nắm vững các kiến thức cơ bản:
- HTML5 semantic tags và accessibility
- CSS3, Flexbox, Grid Layout
- JavaScript ES6+ (Promise, async/await, destructuring, spread operator)
- DOM manipulation và Event handling

### 2. Framework và thư viện

Với React.js (framework phổ biến nhất):
- Component lifecycle và hooks (useState, useEffect, useContext, useMemo, useCallback)
- State management (Redux, Zustand, hoặc Context API)
- React Router cho navigation
- Performance optimization techniques

### 3. Công cụ và môi trường

- Git và GitHub/GitLab
- Package managers (npm, yarn, pnpm)
- Build tools (Webpack, Vite)
- Testing frameworks (Jest, React Testing Library)

## Các câu hỏi thường gặp

### Câu hỏi kỹ thuật

**1. Sự khác biệt giữa var, let và const?**

\`\`\`javascript
// var: function-scoped, có hoisting
var x = 1;

// let: block-scoped, không hoisting
let y = 2;

// const: block-scoped, không thể reassign
const z = 3;
\`\`\`

**2. Giải thích về closure trong JavaScript**

Closure là một function có thể truy cập vào biến của outer function ngay cả khi outer function đã return.

\`\`\`javascript
function outer() {
  const message = "Hello";
  
  function inner() {
    console.log(message); // Truy cập được biến message
  }
  
  return inner;
}

const myFunc = outer();
myFunc(); // "Hello"
\`\`\`

**3. Virtual DOM là gì và tại sao React sử dụng nó?**

Virtual DOM là một representation của DOM thật trong memory. React sử dụng nó để:
- So sánh (diffing) giữa virtual DOM cũ và mới
- Chỉ update những phần thay đổi trên DOM thật
- Tăng performance đáng kể

### Câu hỏi về dự án

Chuẩn bị kỹ về các dự án bạn đã làm:
- Mô tả tổng quan về dự án
- Vai trò và trách nhiệm của bạn
- Công nghệ sử dụng và lý do chọn chúng
- Challenges và cách bạn giải quyết
- Kết quả đạt được

## Tips quan trọng

### 1. Coding test

- Đọc kỹ đề bài trước khi code
- Hỏi clarifying questions nếu không rõ
- Giải thích approach trước khi implement
- Viết code clean, có comments
- Test với các edge cases

### 2. Soft skills

- Giao tiếp rõ ràng, tự tin
- Thể hiện sự nhiệt tình với công việc
- Hỏi câu hỏi thông minh về công ty/team
- Thành thật về những gì bạn chưa biết

### 3. Sau phỏng vấn

- Gửi thank you email trong vòng 24h
- Follow up nếu không nhận được phản hồi sau 1 tuần
- Học hỏi từ những câu hỏi bạn chưa trả lời được

## Kết luận

Phỏng vấn Frontend Developer đòi hỏi sự chuẩn bị kỹ lưỡng về cả kiến thức kỹ thuật lẫn soft skills. Đừng quá lo lắng nếu không pass, mỗi lần phỏng vấn là một cơ hội học hỏi quý giá.

Chúc các bạn thành công!
    `
  },
  "2": {
    id: 2,
    title: "Lộ trình học React.js từ cơ bản đến nâng cao",
    author: "Trần Thị B",
    date: "2024-11-28",
    category: "Học tập",
    readTime: "8 phút đọc",
    image: "/cover.png",
    content: `
## Giới thiệu về React.js

React.js là một thư viện JavaScript mạnh mẽ để xây dựng user interfaces. Được phát triển bởi Facebook, React đã trở thành một trong những công nghệ phổ biến nhất trong phát triển web hiện đại.

## Giai đoạn 1: Nền tảng (2-3 tuần)

### JavaScript cơ bản

Trước khi học React, bạn cần nắm vững:
- Variables, data types, operators
- Functions và arrow functions
- Arrays và array methods (map, filter, reduce)
- Objects và destructuring
- ES6+ features
- Promises và async/await

### HTML & CSS

- HTML5 semantic elements
- CSS Flexbox và Grid
- Responsive design
- CSS preprocessors (Sass/SCSS - optional)

## Giai đoạn 2: React cơ bản (3-4 tuần)

### Khái niệm cốt lõi

**1. Components**

\`\`\`jsx
// Function Component
function Welcome({ name }) {
  return <h1>Hello, {name}!</h1>;
}

// Sử dụng
<Welcome name="John" />
\`\`\`

**2. JSX**

JSX là syntax extension cho JavaScript, cho phép viết HTML-like code trong JavaScript.

**3. Props**

Props là cách truyền data từ parent component xuống child component.

**4. State**

\`\`\`jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
\`\`\`

### React Hooks cơ bản

- **useState**: Quản lý state trong functional components
- **useEffect**: Side effects (API calls, subscriptions, etc.)
- **useContext**: Truy cập Context API

## Giai đoạn 3: React nâng cao (4-6 tuần)

### Advanced Hooks

**1. useMemo**

Memoize expensive calculations:

\`\`\`jsx
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(a, b);
}, [a, b]);
\`\`\`

**2. useCallback**

Memoize functions:

\`\`\`jsx
const handleClick = useCallback(() => {
  doSomething(a, b);
}, [a, b]);
\`\`\`

**3. useRef**

Access DOM elements hoặc persist values:

\`\`\`jsx
const inputRef = useRef(null);

const focusInput = () => {
  inputRef.current.focus();
};
\`\`\`

### State Management

**Context API**

\`\`\`jsx
const ThemeContext = createContext('light');

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Toolbar />
    </ThemeContext.Provider>
  );
}
\`\`\`

**Redux hoặc Zustand**

Cho ứng dụng lớn với state phức tạp.

### React Router

\`\`\`jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}
\`\`\`

## Giai đoạn 4: Ecosystem & Tools (3-4 tuần)

### Build Tools

- **Vite**: Fast build tool
- **Create React App**: Official starter
- **Next.js**: React framework với SSR

### Testing

\`\`\`jsx
import { render, screen } from '@testing-library/react';

test('renders welcome message', () => {
  render(<Welcome name="John" />);
  expect(screen.getByText('Hello, John!')).toBeInTheDocument();
});
\`\`\`

### Performance Optimization

- Code splitting với React.lazy
- Memoization với React.memo
- Virtualization cho long lists
- Image optimization

## Giai đoạn 5: Thực hành (Liên tục)

### Dự án thực tế

1. **Todo App**: CRUD operations, local storage
2. **Weather App**: API integration, async operations
3. **E-commerce**: Complex state, routing, authentication
4. **Social Media Clone**: Real-time updates, file uploads

### Best Practices

- Component composition
- Custom hooks
- Error boundaries
- Accessibility (a11y)
- TypeScript integration

## Resources học tập

### Documentation

- React Official Docs (react.dev)
- MDN Web Docs

### Courses

- FreeCodeCamp
- Scrimba React Course
- Udemy courses

### Practice

- Frontend Mentor
- CodePen
- GitHub projects

## Kết luận

Học React.js là một hành trình dài nhưng đáng giá. Hãy kiên nhẫn, thực hành nhiều và đừng ngại thử nghiệm. Mỗi dự án bạn làm sẽ giúp bạn hiểu sâu hơn về React.

Happy coding! 🚀
    `
  },
  "3": {
    id: 3,
    title: "Cách viết CV thu hút nhà tuyển dụng IT",
    author: "Lê Văn C",
    date: "2024-11-25",
    category: "Tìm việc",
    readTime: "6 phút đọc",
    image: "/cover.png",
    content: `
## Tại sao CV quan trọng?

CV là ấn tượng đầu tiên của bạn với nhà tuyển dụng. Một CV tốt có thể giúp bạn vượt qua vòng screening và được mời phỏng vấn.

## Cấu trúc CV chuẩn

### 1. Thông tin cá nhân

- Họ tên đầy đủ
- Số điện thoại
- Email (professional)
- LinkedIn profile
- GitHub profile (quan trọng!)
- Portfolio website (nếu có)

**Lưu ý**: Không cần thêm ảnh, địa chỉ chi tiết, tình trạng hôn nhân.

### 2. Summary/Objective (2-3 dòng)

Ví dụ tốt:
> "Frontend Developer với 3 năm kinh nghiệm xây dựng web applications sử dụng React.js và TypeScript. Đam mê tạo ra user experiences mượt mà và accessible. Tìm kiếm cơ hội đóng góp vào team phát triển sản phẩm innovative."

Ví dụ không tốt:
> "Tôi là một developer chăm chỉ, có khả năng học hỏi nhanh và làm việc nhóm tốt."

### 3. Technical Skills

Chia thành categories rõ ràng:

**Languages**: JavaScript, TypeScript, Python, Java

**Frontend**: React.js, Next.js, Vue.js, HTML5, CSS3, Tailwind CSS

**Backend**: Node.js, Express, NestJS, RESTful APIs

**Database**: MongoDB, PostgreSQL, MySQL, Redis

**Tools**: Git, Docker, AWS, CI/CD, Jest, Webpack

**Lưu ý**: Chỉ list những skills bạn thực sự biết và sẵn sàng bị hỏi.

### 4. Work Experience

Format chuẩn:

**Position Title** | Company Name | Duration
- Achievement 1 với metrics cụ thể
- Achievement 2 với impact
- Technologies used: React, Node.js, MongoDB

Ví dụ:

**Senior Frontend Developer** | ABC Tech | 01/2022 - Present
- Phát triển và maintain 5+ web applications phục vụ 100K+ users
- Cải thiện page load time 40% thông qua code splitting và lazy loading
- Mentor 3 junior developers và conduct code reviews
- Tech stack: React, TypeScript, Next.js, Tailwind CSS, GraphQL

**Tips**:
- Bắt đầu với action verbs (Developed, Implemented, Optimized)
- Quantify achievements (số liệu cụ thể)
- Focus vào impact, không chỉ responsibilities
- Sắp xếp theo thứ tự thời gian ngược (mới nhất trước)

### 5. Projects

Nếu bạn là fresher hoặc có ít kinh nghiệm:

**E-commerce Platform** | [GitHub](link) | [Live Demo](link)
- Full-stack web app với React, Node.js, MongoDB
- Features: Authentication, shopping cart, payment integration, admin dashboard
- Implemented responsive design và optimized for mobile
- 500+ lines of test coverage với Jest

**Lưu ý**: 
- Luôn có link GitHub và live demo
- Mô tả features và technologies
- Highlight challenges và solutions

### 6. Education

**Bachelor of Computer Science** | University Name | 2018 - 2022
- GPA: 3.5/4.0 (optional, chỉ ghi nếu tốt)
- Relevant coursework: Data Structures, Algorithms, Web Development

### 7. Certifications (Optional)

- AWS Certified Developer - Associate
- Meta Frontend Developer Professional Certificate
- freeCodeCamp Responsive Web Design

## Những điều NÊN làm

✅ Customize CV cho từng vị trí apply
✅ Sử dụng keywords từ job description
✅ Keep it concise (1-2 pages)
✅ Use clean, professional format
✅ Proofread kỹ (no typos!)
✅ Save as PDF
✅ File name: FirstName_LastName_Position.pdf

## Những điều KHÔNG NÊN làm

❌ Dùng template quá fancy, nhiều màu sắc
❌ Viết quá dài dòng
❌ Copy-paste job description
❌ Nói dối về skills/experience
❌ Sử dụng email không professional (vd: cutegirl123@...)
❌ Quên update thông tin liên lạc

## ATS-Friendly CV

Nhiều công ty dùng ATS (Applicant Tracking System) để scan CV:

- Sử dụng standard section headings
- Tránh tables, columns, headers/footers phức tạp
- Dùng standard fonts (Arial, Calibri, Times New Roman)
- Include keywords từ job description
- Save as .docx hoặc .pdf

## Tools hữu ích

- **Canva**: Templates đẹp, dễ customize
- **Overleaf**: LaTeX templates (professional)
- **Resume.io**: ATS-friendly templates
- **Grammarly**: Check grammar và spelling

## Checklist trước khi gửi

- [ ] Thông tin liên lạc chính xác
- [ ] Không có lỗi chính tả
- [ ] Format nhất quán
- [ ] Links hoạt động (GitHub, LinkedIn, portfolio)
- [ ] Tailored cho vị trí apply
- [ ] File PDF, tên file professional
- [ ] Đã review bởi người khác

## Kết luận

Một CV tốt là chìa khóa mở cửa cho cơ hội phỏng vấn. Đầu tư thời gian để tạo một CV professional, clear và impressive sẽ tăng đáng kể cơ hội được nhà tuyển dụng chú ý.

Good luck! 💼
    `
  }
};

interface BlogDetailSectionProps {
  id: string;
}

function BlogDetailSection({ id }: BlogDetailSectionProps) {
  const post = blogPostsData[id];

  if (!post) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold mb-4">Không tìm thấy bài viết</h2>
        <Link href="/blog">
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Quay lại danh sách
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <article>
      {/* Back Button */}
      <Link href="/blog">
        <Button variant="ghost" className="mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Quay lại
        </Button>
      </Link>

      {/* Header */}
      <div className="mb-8">
        <Badge className="mb-4">{post.category}</Badge>
        <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
        
        <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-6">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4" />
            <span>{post.author}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{new Date(post.date).toLocaleDateString("vi-VN")}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>{post.readTime}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Share2 className="mr-2 h-4 w-4" />
            Chia sẻ
          </Button>
          <Button variant="outline" size="sm">
            <Bookmark className="mr-2 h-4 w-4" />
            Lưu bài viết
          </Button>
        </div>
      </div>

      <Separator className="mb-8" />

      {/* Featured Image */}
      <div className="relative w-full h-[400px] mb-8 rounded-lg overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="object-cover w-full h-full"
        />
      </div>

      {/* Content */}
      <div className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-3 prose-p:text-base prose-p:leading-7 prose-p:mb-4 prose-ul:my-4 prose-li:my-2 prose-strong:font-semibold prose-strong:text-foreground prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm prose-code:before:content-none prose-code:after:content-none prose-pre:bg-muted prose-pre:border prose-pre:border-border prose-pre:rounded-lg prose-pre:p-4 prose-pre:overflow-x-auto prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:pl-4 prose-blockquote:italic prose-blockquote:text-muted-foreground">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeHighlight, rehypeRaw]}
          components={{
            h2: ({ node, ...props }) => (
              <h2 className="text-2xl font-bold mt-8 mb-4 text-foreground" {...props} />
            ),
            h3: ({ node, ...props }) => (
              <h3 className="text-xl font-bold mt-6 mb-3 text-foreground" {...props} />
            ),
            p: ({ node, ...props }) => (
              <p className="text-base leading-7 mb-4 text-foreground/90" {...props} />
            ),
            ul: ({ node, ...props }) => (
              <ul className="list-disc list-inside my-4 space-y-2" {...props} />
            ),
            ol: ({ node, ...props }) => (
              <ol className="list-decimal list-inside my-4 space-y-2" {...props} />
            ),
            li: ({ node, ...props }) => (
              <li className="text-base leading-7 text-foreground/90" {...props} />
            ),
            code: ({ node, inline, className, children, ...props }: any) => {
              const match = /language-(\w+)/.exec(className || "");
              return !inline ? (
                <code className={className} {...props}>
                  {children}
                </code>
              ) : (
                <code
                  className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono text-primary"
                  {...props}
                >
                  {children}
                </code>
              );
            },
            pre: ({ node, ...props }) => (
              <pre className="bg-muted border border-border rounded-lg p-4 overflow-x-auto my-4" {...props} />
            ),
            blockquote: ({ node, ...props }) => (
              <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground my-4" {...props} />
            ),
            strong: ({ node, ...props }) => (
              <strong className="font-semibold text-foreground" {...props} />
            ),
            a: ({ node, ...props }) => (
              <a className="text-primary hover:underline font-medium" {...props} />
            ),
          }}
        >
          {post.content}
        </ReactMarkdown>
      </div>

      {/* Footer */}
      <Separator className="my-8" />
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="h-6 w-6" />
          </div>
          <div>
            <p className="font-semibold">{post.author}</p>
            <p className="text-sm text-muted-foreground">Tác giả</p>
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Share2 className="mr-2 h-4 w-4" />
            Chia sẻ
          </Button>
        </div>
      </div>
    </article>
  );
}

export default BlogDetailSection;
