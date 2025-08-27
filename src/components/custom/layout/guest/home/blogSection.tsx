"use client";
import Image from "next/image";
import React from "react";

const blogs = [
  {
    title: "7 kinh nghiệm hữu ích khi làm việc với GIT trong dự án",
    desc: "Bài viết được sự cho phép của tác giả Sơn Dương Git là một công cụ không thể thiếu...",
    image:
      "https://salt-2.topdev.vn/JohoPgp8csRxm526Oo0oJ4eB5S61LjJs8n6eCeMXXh0/rs:fit/w:600/h:282/el:1/g:ce/ext:webp/aHR0cHM6Ly90b3BkZXYudm4vYmxvZy93cC1jb250ZW50L3VwbG9hZHMvMjAyNC8xMC9raW5oLW5naGllbS1zdS1kdW5nLWdpdC10cm9uZy1kdS1hbi5wbmc",
    link: "#",
    featured: true,
  },
  {
    title: "Bài tập Python từ cơ bản đến nâng cao (có lời giải)",
    desc: "Python là một ngôn ngữ lập trình bậc cao, mã nguồn mở được sử dụng rộng rãi...",
    image:
      "https://salt-2.topdev.vn/DxZEF2Q3mJ9NI5a2-VLlT_379bvDMXQnp9-VTNKEDZ0/rs:fit/w:208/h:128/el:1/g:ce/ext:webp/aHR0cHM6Ly90b3BkZXYudm4vYmxvZy93cC1jb250ZW50L3VwbG9hZHMvMjAyNC8xMC9iYWktdGFwLXB5dGhvbi10dS1jby1iYW4tZGVuLW5hbmctY2FvLWNvLWxvaS1naWFpLWNvbXByZXNzZWQuanBn",
    link: "#",
  },
  {
    title: "Những thực phẩm lập trình viên nên và không nên ăn",
    desc: "Dinh dưỡng đóng vai trò rất quan trọng đối với sức khỏe và hiệu suất làm việc...",
    image:
      "https://salt-2.topdev.vn/TlEiQpye_0jxDh-Zdd2dzns4xVObGlx3XvtwB8ZYW34/rs:fit/w:208/h:128/el:1/g:ce/ext:webp/aHR0cHM6Ly90b3BkZXYudm4vYmxvZy93cC1jb250ZW50L3VwbG9hZHMvMjAyNC8xMC9uaHVuZy10aHVjLXBoYW0tbGFwLXRyaW5oLXZpZW4tbmVuLXZhLWtob25nLW5lbi1hbi5qcGc",
    link: "#",
  },
  {
    title:
      "KICC HCMC x TOPDEV - Bước đệm nâng tầm sự nghiệp cho nhân tài IT Việt Nam",
    desc: "Năm 2024, chương trình hợp tác giữa KICC HCMC x TOPDEV sẽ quay trở lại...",
    image:
      "https://salt-2.topdev.vn/fh7YP_lzV0VXIQFz8kLmNmBDc_mea4Gf2skJ28UunLM/rs:fit/w:208/h:128/el:1/g:ce/ext:webp/aHR0cHM6Ly90b3BkZXYudm4vYmxvZy93cC1jb250ZW50L3VwbG9hZHMvMjAyNC8xMC9raWNjeHRvcGRldi5wbmc",
    link: "#",
  },
  {
    title:
      "KICC HCMC x TOPDEV - Bước đệm nâng tầm sự nghiệp cho nhân tài IT Việt Nam",
    desc: "Năm 2024, chương trình hợp tác giữa KICC HCMC x TOPDEV sẽ quay trở lại...",
    image:
      "https://salt-2.topdev.vn/fh7YP_lzV0VXIQFz8kLmNmBDc_mea4Gf2skJ28UunLM/rs:fit/w:208/h:128/el:1/g:ce/ext:webp/aHR0cHM6Ly90b3BkZXYudm4vYmxvZy93cC1jb250ZW50L3VwbG9hZHMvMjAyNC8xMC9raWNjeHRvcGRldi5wbmc",
    link: "#",
  },
  {
    title:
      "KICC HCMC x TOPDEV - Bước đệm nâng tầm sự nghiệp cho nhân tài IT Việt Nam",
    desc: "Năm 2024, chương trình hợp tác giữa KICC HCMC x TOPDEV sẽ quay trở lại...",
    image:
      "https://salt-2.topdev.vn/fh7YP_lzV0VXIQFz8kLmNmBDc_mea4Gf2skJ28UunLM/rs:fit/w:208/h:128/el:1/g:ce/ext:webp/aHR0cHM6Ly90b3BkZXYudm4vYmxvZy93cC1jb250ZW50L3VwbG9hZHMvMjAyNC8xMC9raWNjeHRvcGRldi5wbmc",
    link: "#",
  },
  {
    title: "7 kinh nghiệm hữu ích khi làm việc với GIT trong dự án",
    desc: "Bài viết được sự cho phép của tác giả Sơn Dương Git là một công cụ không thể thiếu...",
    image:
      "https://salt-2.topdev.vn/JohoPgp8csRxm526Oo0oJ4eB5S61LjJs8n6eCeMXXh0/rs:fit/w:600/h:282/el:1/g:ce/ext:webp/aHR0cHM6Ly90b3BkZXYudm4vYmxvZy93cC1jb250ZW50L3VwbG9hZHMvMjAyNC8xMC9raW5oLW5naGllbS1zdS1kdW5nLWdpdC10cm9uZy1kdS1hbi5wbmc",
    link: "#",
    featured: true,
  },
  {
    title: "Bài tập Python từ cơ bản đến nâng cao (có lời giải)",
    desc: "Python là một ngôn ngữ lập trình bậc cao, mã nguồn mở được sử dụng rộng rãi...",
    image:
      "https://salt-2.topdev.vn/DxZEF2Q3mJ9NI5a2-VLlT_379bvDMXQnp9-VTNKEDZ0/rs:fit/w:208/h:128/el:1/g:ce/ext:webp/aHR0cHM6Ly90b3BkZXYudm4vYmxvZy93cC1jb250ZW50L3VwbG9hZHMvMjAyNC8xMC9iYWktdGFwLXB5dGhvbi10dS1jby1iYW4tZGVuLW5hbmctY2FvLWNvLWxvaS1naWFpLWNvbXByZXNzZWQuanBn",
    link: "#",
  },
  {
    title: "Những thực phẩm lập trình viên nên và không nên ăn",
    desc: "Dinh dưỡng đóng vai trò rất quan trọng đối với sức khỏe và hiệu suất làm việc...",
    image:
      "https://salt-2.topdev.vn/TlEiQpye_0jxDh-Zdd2dzns4xVObGlx3XvtwB8ZYW34/rs:fit/w:208/h:128/el:1/g:ce/ext:webp/aHR0cHM6Ly90b3BkZXYudm4vYmxvZy93cC1jb250ZW50L3VwbG9hZHMvMjAyNC8xMC9uaHVuZy10aHVjLXBoYW0tbGFwLXRyaW5oLXZpZW4tbmVuLXZhLWtob25nLW5lbi1hbi5qcGc",
    link: "#",
  },
];

function BlogSection() {
  const featured = blogs.find((b) => b.featured);
  const others = blogs.filter((b) => !b.featured);

  return (
    <div className="w-full px-2 lg:mx-0">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-extrabold relative inline-block">
          <span className="bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent">
            Blog IT
          </span>
          <span className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-red-400 to-yellow-400 rounded-full opacity-30"></span>
        </h2>
        <a href="#" className="text-red-500 font-medium hover:underline">
          Xem tất cả
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Featured Blog */}
        {featured && (
          <div className="md:col-span-7">
            <a href={featured.link} className="block group">
              <div className="w-full h-[220px] md:h-[350px] relative overflow-hidden shadow rounded-xl">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="object-cover group-hover:scale-105 transition w-full h-full"
                />
              </div>
              <h3 className="mt-3 font-bold text-lg md:text-xl group-hover:text-red-500 transition">
                {featured.title}
              </h3>
              <p className="text-sm text-gray-600 mt-1 line-clamp-2 md:line-clamp-3">
                {featured.desc}
              </p>
              <span className="text-red-500 text-sm mt-1 inline-block hover:underline">
                Đọc thêm
              </span>
            </a>
          </div>
        )}

        {/* Other Blogs */}
        <div className="md:col-span-5 flex flex-col gap-4 md:max-h-[450px] md:overflow-auto">
          {others.map((b, i) => (
            <a
              key={i}
              href={b.link}
              className="flex gap-3 group border-b pb-3 last:border-none"
            >
              <div className="w-[120px] md:w-[150px] h-[80px] relative overflow-hidden flex-shrink-0 rounded-lg">
                <img
                  src={b.image}
                  alt={b.title}
                  className="object-cover group-hover:scale-105 transition w-full h-full"
                />
              </div>
              <div>
                <h4 className="font-semibold text-sm md:text-base group-hover:text-red-500 transition line-clamp-2">
                  {b.title}
                </h4>
                <p className="text-xs md:text-sm text-gray-600 mt-1 line-clamp-2">
                  {b.desc}
                </p>
                <span className="text-red-500 text-xs mt-1 inline-block hover:underline">
                  Đọc thêm
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BlogSection;
