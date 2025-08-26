"use client";
import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import HotJob from "@/components/custom/jobs/hot.jobs";

function JobToday({ jobs, slidesPerView = 3 }: any) {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  useEffect(() => {
    if (swiperRef.current) {
      swiperRef.current.params.navigation.prevEl = prevRef.current;
      swiperRef.current.params.navigation.nextEl = nextRef.current;
      swiperRef.current.navigation.init();
      swiperRef.current.navigation.update();
    }
  }, []);
  return (
    <div>
      <div className="relative w-full px-8 mt-10">
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={18}
          loop
          autoplay={{
            delay: 2000,
            disableOnInteraction: false, // vẫn chạy sau khi user kéo
          }}
          slidesPerView={slidesPerView}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
        >
          {jobs.map((job, index) => (
            <SwiperSlide key={index}>
              <HotJob props={job} />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* custom prev/next */}
        <button
          ref={prevRef}
          className=" absolute left-3 z-10 top-1/2 -translate-y-1/2 bg-red-100 text-red-500 p-2 rounded-full hover:scale-110 transition w-10 h-10 cursor-pointer"
        >
          ❮
        </button>
        <button
          ref={nextRef}
          className=" absolute right-3 z-10 top-1/2 -translate-y-1/2 bg-red-100 text-red-500 p-2 rounded-full hover:scale-110 transition w-10 h-10 cursor-pointer"
        >
          ❯
        </button>
      </div>
    </div>
  );
}

export default JobToday;
