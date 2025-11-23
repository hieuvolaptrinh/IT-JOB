"use client";
import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import HotJob from "@/sections/user/job/hot-jobs.section";

function JobToday({ jobs }: any) {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef<any>(null);

  useEffect(() => {
    if (swiperRef.current) {
      swiperRef.current.params.navigation.prevEl = prevRef.current;
      swiperRef.current.params.navigation.nextEl = nextRef.current;
      swiperRef.current.navigation.init();
      swiperRef.current.navigation.update();
    }
  }, []);

  return (
    <div className="w-full mt-10">
      <div className="text-center md:text-left mb-5 ">
        <h2 className="text-xl  sm:text-2xl md:text-3xl font-extrabold relative inline-block">
          <span className="bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent">
            Công việc hôm nay
          </span>
          <span className="absolute bottom-0 left-0 w-full h-[2px] sm:h-[3px] md:h-[4px] bg-gradient-to-r from-red-400 to-yellow-400 rounded-full opacity-30"></span>
        </h2>
      </div>
      <div className="relative w-full px-4 sm:px-6 lg:px-8">
        <Swiper
          modules={[Navigation, Autoplay]}
          loop
          spaceBetween={16}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
          breakpoints={{
            0: { slidesPerView: 1 }, // mobile
            640: { slidesPerView: 2 }, // tablet
            1024: { slidesPerView: 3 }, // desktop
            1280: { slidesPerView: 4 }, // desktop lớn
          }}
        >
          {jobs.map((job: any, index: number) => (
            <SwiperSlide key={index}>
              <HotJob props={job} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* custom prev/next */}
        <button
          ref={prevRef}
          className="absolute left-1 sm:left-3 top-1/2 -translate-y-1/2 z-10 
                     bg-red-100 text-red-500 p-2 rounded-full w-8 h-8 sm:w-10 sm:h-10 
                     flex items-center justify-center hover:scale-110 transition"
        >
          ❮
        </button>
        <button
          ref={nextRef}
          className="absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 z-10 
                     bg-red-100 text-red-500 p-2 rounded-full w-8 h-8 sm:w-10 sm:h-10 
                     flex items-center justify-center hover:scale-110 transition"
        >
          ❯
        </button>
      </div>
    </div>
  );
}

export default JobToday;
