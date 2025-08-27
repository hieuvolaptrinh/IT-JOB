"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { MoveLeft, MoveRight, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

// chia mảng jobs thành từng nhóm 9
const chunkArray = (arr: any[], size: number) => {
  const res = [];
  for (let i = 0; i < arr.length; i += size) {
    res.push(arr.slice(i, i + size));
  }
  return res;
};

export default function PopularCompanies({ popularCompany }: any) {
  const jobChunks = chunkArray(popularCompany, 9);
  const [showBanner, setShowBanner] = useState(true);

  return (
    <div>
      <div className="mb-5 text-center md:text-left">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold relative inline-block">
          <span className="bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent">
            Các công ty phổ biến
          </span>
          <span className="absolute bottom-0 left-0 w-full h-[2px] sm:h-[3px] md:h-[4px] bg-gradient-to-r from-red-400 to-yellow-400 rounded-full opacity-30"></span>
        </h2>
      </div>

      <Swiper
        modules={[Navigation, Pagination]}
        slidesPerView={1}
        navigation={{
          nextEl: ".custom-next-1",
          prevEl: ".custom-prev-1",
        }}
        pagination={{
          el: ".custom-pagination-1",
          clickable: true,
        }}
      >
        {jobChunks.map((chunk, i) => (
          <SwiperSlide key={i}>
            {/* Responsive grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-6">
              {chunk.map((job, j) => (
                <div
                  key={j}
                  className="p-4 border rounded-xl bg-card cursor-pointer 
                             shadow-sm hover:shadow-xl hover:shadow-red-400/30 
                             transition-all duration-300 ease-in-out"
                >
                  <img
                    src={job.icon}
                    alt={job.company}
                    className="w-16 h-16 sm:w-18 sm:h-18 object-contain"
                  />
                  <h3 className="font-bold mt-2">{job.title}</h3>
                  <p>{job.company}</p>
                  <p className="text-sm text-gray-500">{job.location}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {job.tags.map((tag: any, t: any) => (
                      <span
                        key={t}
                        className="text-xs px-2 py-1 bg-red-100 text-red-600 
                                   dark:bg-red-900 dark:text-red-200 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation + Pagination */}
      <div className="flex items-center justify-center gap-4 mt-2 w-fit mx-auto">
        <button className="custom-prev-1 bg-card shadow p-2 rounded-full hover:scale-105 cursor-pointer">
          <MoveLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
        <div className="custom-pagination-1 flex gap-2" />
        <button className="custom-next-1 bg-card shadow p-2 rounded-full hover:scale-105 cursor-pointer">
          <MoveRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>

      {/* Banner */}
      <div
        className={`${
          showBanner ? "" : "hidden"
        } relative w-full flex justify-center my-4`}
      >
        <a
          href="https://link-den-trang-quang-cao.com"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full max-w-6xl"
        >
          <Image
            src="/promoteBanner.png"
            alt="Quảng cáo"
            width={1200}
            height={200}
            className="shadow w-full h-auto rounded-lg"
          />
        </a>
        <button
          onClick={() => setShowBanner(false)}
          className="absolute top-2 right-4 bg-white/80 hover:bg-red-500 hover:text-white 
                     rounded-full p-1 shadow transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
