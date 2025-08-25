"use client";
import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const jobtoday = [
  {
    company: "SUPERCENT VIETNAM",
    logo: "https://salt-2.topdev.vn/OWJqrk-PC_p6Bdjrm80orWhLwa432_hPbIwt2gcSj5o/rs:fit/w:100/h:70/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDI1LzA4LzE0L1RvcERldi1Mb2dvLUpPWUJJVEA4eC0xNzU1MTYwNzgzLnBuZw",
    position: "Video Editor (Game)",
    skills: ["Unity", "Game"],
  },
  {
    company: "ZEDER VIỆT NAM",
    logo: "https://salt-2.topdev.vn/rbOgLV9dRG3rtX3X31Z03Oxu_M6su9TJ5HXl9fEsHYo/rs:fit/w:100/h:70/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDI1LzA4LzA1L1RvcERldi0xMzk0YjhjNmZjYTdmM2I1MTRiZGRhYTRkZGRiYzViOC0xNzU0MzY1NDQyLnBuZw",
    position: "Automation & AI System Lead",
    skills: ["JavaScript", "Python", "AI"],
  },
  {
    company: "BIN CORPORATION GROUP VIỆT NAM",
    logo: "https://salt-2.topdev.vn/RW_2-Xvdb3lgpxi6ItXb0q2ctD89UOkURuvL_M5NrGg/rs:fit/w:100/h:70/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDI1LzA3LzA4L1RvcERldi1SMEVVSXlHRUNGSGF4SUVDLTE3NTE5NjEwOTIucG5n",
    position: "Software Project Manager",
    skills: ["Project Manager", "Software", "AI"],
  },
  {
    company: "SUPERCENT VIETNAM",
    logo: "https://salt-2.topdev.vn/OWJqrk-PC_p6Bdjrm80orWhLwa432_hPbIwt2gcSj5o/rs:fit/w:100/h:70/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDI1LzA4LzE0L1RvcERldi1Mb2dvLUpPWUJJVEA4eC0xNzU1MTYwNzgzLnBuZw",
    position: "Video Editor (Game)",
    skills: ["Unity", "Game"],
  },
  {
    company: "ZEDER VIỆT NAM",
    logo: "https://salt-2.topdev.vn/rbOgLV9dRG3rtX3X31Z03Oxu_M6su9TJ5HXl9fEsHYo/rs:fit/w:100/h:70/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDI1LzA4LzA1L1RvcERldi0xMzk0YjhjNmZjYTdmM2I1MTRiZGRhYTRkZGRiYzViOC0xNzU0MzY1NDQyLnBuZw",
    position: "Automation & AI System Lead",
    skills: ["JavaScript", "Python", "AI"],
  },
  {
    company: "BIN CORPORATION GROUP VIỆT NAM",
    logo: "https://salt-2.topdev.vn/RW_2-Xvdb3lgpxi6ItXb0q2ctD89UOkURuvL_M5NrGg/rs:fit/w:100/h:70/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDI1LzA3LzA4L1RvcERldi1SMEVVSXlHRUNGSGF4SUVDLTE3NTE5NjEwOTIucG5n",
    position: "Software Project Manager",
    skills: ["Project Manager", "Software", "AI"],
  },
];

function JobToday() {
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
      <div>
        <h2 className="text-3xl font-extrabold relative inline-block">
          <span className="bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent">
            Công việc hôm nay
          </span>
          <span className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-red-400 to-yellow-400 rounded-full opacity-30"></span>
        </h2>
      </div>
      <div className="relative w-full px-8 mt-10">
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={18}
          loop
          autoplay={{
            delay: 2000,
            disableOnInteraction: false, // vẫn chạy sau khi user kéo
          }}
          slidesPerView={3}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
        >
          {jobtoday.map((job, index) => (
            <SwiperSlide key={index}>
              <div className="border rounded-xl shadow-md p-4 flex flex-col items-center bg-card">
                <img src={job.logo} alt={job.company} className="mb-3 h-14" />
                <h3 className="font-semibold text-center">{job.position}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {job.company}
                </p>
                <div className="flex gap-2 mt-2 flex-wrap">
                  {job.skills.map((s, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-200"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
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
