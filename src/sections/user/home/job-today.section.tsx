"use client";
import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import HotJob from "@/sections/user/job/hot-jobs.section";
import SectionTitle from "@/components/ui/customs/section-title";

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
      <SectionTitle 
        title="Công Việc Hôm Nay" 
        subtitle="Cập nhật mới nhất các vị trí tuyển dụng hot trong ngày"
      />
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
                     bg-primary/10 text-primary p-2 rounded-full w-8 h-8 sm:w-10 sm:h-10 
                     flex items-center justify-center hover:scale-110 transition"
        >
          ❮
        </button>
        <button
          ref={nextRef}
          className="absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 z-10 
                     bg-primary/10 text-primary p-2 rounded-full w-8 h-8 sm:w-10 sm:h-10 
                     flex items-center justify-center hover:scale-110 transition"
        >
          ❯
        </button>
      </div>
    </div>
  );
}

export default JobToday;
