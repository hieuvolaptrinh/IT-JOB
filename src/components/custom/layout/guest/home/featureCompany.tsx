"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Bookmark, MoveLeft, MoveRight } from "lucide-react";

const companies = [
  {
    name: "MARKETING METAS GROUP COMPANY LIMITED",
    logo: "https://salt-2.topdev.vn/GXVal927h_0sjUfxS7Gk4ML-4cUPBXIy_5iCc6W8T7M/rs:fit/w:160/h:112/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDIyLzA3LzI1L1RvcERldi1TY3JlZW5zaG90MjAyMi0wNy0yNTE0MTY0NS0xNjU4NzMzNDM3LnBuZw",
    cover:
      "https://salt-2.topdev.vn/IUww93csP7WuEVcS77tODWOoLF7RlosbwReb8sWNkiE/rs:fill/w:832/h:250/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDI1LzA4LzExL1RvcERldi0xNWQ4NWNkNmMzYzllZjZhNDk5YmM3NzZiNDU4MjRiOS0xNzU0OTAzNjE1LnBuZw",
    desc: "CÔNG TY TNHH MARKETING METAS GROUP tiền thân là Công ty TNHH METAF GROUP...",
    jobs: 6,
  },
  {
    name: "HI MINH CITY BRANCH",
    logo: "https://salt-2.topdev.vn/j0HuU2TTgpmqiCsy2CE_8riYX33HLrYumXJRa5uT-gc/rs:fit/w:160/h:112/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDIzLzEwLzA2L1RvcERldi1NQi1Mb2dvLW1haW4tMDEtMTY5NjU2MTU2MS5wbmc",
    cover:
      "https://salt-2.topdev.vn/8uVMYW29OiKY-E9CsPeO0W_Gm5w2DmGQ12H_Hj76TrY/rs:fill/w:832/h:250/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDI0LzAyLzAyL1RvcERldi1GOU9SanBxZDM2aDVFOEtaLTE3MDY4NzgzNTUucG5n",
    desc: "Fully owned subsidiary of Cathay, one of Taiwan's largest financial holding...",
    jobs: 1,
  },
  {
    name: "Sacombank",
    logo: "https://salt-2.topdev.vn/LQ3L-ToXE0GVFDPmrDVO6nQnYNa6CV7wqnUoVPkubaA/rs:fit/w:160/h:112/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDI1LzA3LzI4L1RvcERldi1lYTZkOTU5MWEwNDA1ZTcxZmM1NzVjNjkwODVhNTVlYy0xNzUzNjc0NTYyLnBuZw",
    cover:
      "https://salt-2.topdev.vn/DsSgxdluGSaklJzew5K0euNrY2i6gXGzJS3o012BU44/rs:fill/w:832/h:250/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDI1LzA4LzIxL1RvcERldi1hODNkZTQyMmU2MTkyY2E1NmY1YmEyZDczNWQ4ZGVkYS0xNzU1NzUxNDI1LmpwZw",
    desc: "Ngân hàng đồng hành cùng bạn...",
    jobs: 12,
  },
  {
    name: "MARKETING METAS GROUP COMPANY LIMITED",
    logo: "https://salt-2.topdev.vn/GXVal927h_0sjUfxS7Gk4ML-4cUPBXIy_5iCc6W8T7M/rs:fit/w:160/h:112/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDIyLzA3LzI1L1RvcERldi1TY3JlZW5zaG90MjAyMi0wNy0yNTE0MTY0NS0xNjU4NzMzNDM3LnBuZw",
    cover:
      "https://salt-2.topdev.vn/IUww93csP7WuEVcS77tODWOoLF7RlosbwReb8sWNkiE/rs:fill/w:832/h:250/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDI1LzA4LzExL1RvcERldi0xNWQ4NWNkNmMzYzllZjZhNDk5YmM3NzZiNDU4MjRiOS0xNzU0OTAzNjE1LnBuZw",
    desc: "CÔNG TY TNHH MARKETING METAS GROUP tiền thân là Công ty TNHH METAF GROUP...",
    jobs: 6,
  },
  {
    name: "HI MINH CITY BRANCH",
    logo: "https://salt-2.topdev.vn/j0HuU2TTgpmqiCsy2CE_8riYX33HLrYumXJRa5uT-gc/rs:fit/w:160/h:112/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDIzLzEwLzA2L1RvcERldi1NQi1Mb2dvLW1haW4tMDEtMTY5NjU2MTU2MS5wbmc",
    cover:
      "https://salt-2.topdev.vn/8uVMYW29OiKY-E9CsPeO0W_Gm5w2DmGQ12H_Hj76TrY/rs:fill/w:832/h:250/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDI0LzAyLzAyL1RvcERldi1GOU9SanBxZDM2aDVFOEtaLTE3MDY4NzgzNTUucG5n",
    desc: "Fully owned subsidiary of Cathay, one of Taiwan's largest financial holding...",
    jobs: 1,
  },
  {
    name: "Sacombank",
    logo: "https://salt-2.topdev.vn/LQ3L-ToXE0GVFDPmrDVO6nQnYNa6CV7wqnUoVPkubaA/rs:fit/w:160/h:112/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDI1LzA3LzI4L1RvcERldi1lYTZkOTU5MWEwNDA1ZTcxZmM1NzVjNjkwODVhNTVlYy0xNzUzNjc0NTYyLnBuZw",
    cover:
      "https://salt-2.topdev.vn/DsSgxdluGSaklJzew5K0euNrY2i6gXGzJS3o012BU44/rs:fill/w:832/h:250/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDI1LzA4LzIxL1RvcERldi1hODNkZTQyMmU2MTkyY2E1NmY1YmEyZDczNWQ4ZGVkYS0xNzU1NzUxNDI1LmpwZw",
    desc: "Ngân hàng đồng hành cùng bạn...",
    jobs: 12,
  },
];

function FeaturedCompanies() {
  return (
    <div className="w-full max-w-6xl mx-auto py-10 relative md:block hidden">
      {/* Title */}
      <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <span className="text-2xl">🌞</span>
        <span>
          Công Ty{" "}
          <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
            Nổi Bật
          </span>
        </span>
      </h2>

      {/* Swiper */}
      <Swiper
        modules={[Navigation, Pagination, EffectCoverflow]}
        effect="coverflow"
        centeredSlides
        grabCursor
        loop
        slidesPerView="auto"
        spaceBetween={20}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        pagination={{
          el: ".custom-pagination",
          clickable: true,
        }}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 100,
          modifier: 2,
          slideShadows: false,
        }}
      >
        {companies.map((c, i) => (
          <SwiperSlide key={i} className="!w-[800px] !h-[350px]">
            <div className="shadow-lg bg-card transition-all duration-300 hover:scale-105 w-full mb-12 relative ">
              {/* Cover */}
              <img
                src={c.cover}
                alt={c.name}
                className="h-full w-full object-contain cursor-target"
              />

              {/* Info card */}
              <div className="p-4 absolute rounded-2xl -bottom-15 left-1/2 transform -translate-x-1/2 bg-card w-[720px] shadow cursor-target">
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={c.logo}
                    alt={c.name}
                    className="w-12 h-12 rounded-full border object-contain"
                  />
                  <h3 className="font-bold text-base line-clamp-2 flex-1">
                    {c.name}
                  </h3>
                  <button className="text-gray-500 hover:text-red-500">
                    <Bookmark size={18} />
                  </button>
                </div>

                <p className="text-sm text-gray-600 line-clamp-2">{c.desc}</p>
                <a
                  href="#"
                  className="mt-3 inline-block text-red-600 font-semibold hover:underline"
                >
                  {c.jobs} vị trí tuyển dụng →
                </a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation + Pagination */}
      <div className="flex items-center justify-center gap-4 mt-2 w-fit mx-auto">
        <button className="custom-prev bg-card  shadow p-2 rounded-full hover:scale-105 cursor-pointer">
          <MoveLeft className="w-6 h-6" />
        </button>

        {/* Pagination dots sẽ render vào đây */}
        <div className="custom-pagination flex gap-2" />

        <button className="custom-next bg-card  shadow p-2 rounded-full hover:scale-105 cursor-pointer">
          <MoveRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
}

export default FeaturedCompanies;
