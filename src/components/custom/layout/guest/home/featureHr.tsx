import LogoLoop from "@/components/custom/react.bits/logo.loop";
import React from "react";

const hrLogo = [
  {
    src: "https://salt-2.topdev.vn/sowxThw8PWGrTrA5KvMAQwZsX171M_H41_eREGohHZk/rs:fit/w:160/h:112/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDI1LzA2LzAzL1RvcERldi10YWkteHVvbmctKDQ0KS0xNzQ4OTM5MjAxLnBuZw",
    alt: "Viettel Security",
    href: "https://viettel.com.vn",
    title: "Viettel Security",
  },
  {
    src: "https://salt-2.topdev.vn/mHwc5Br7aYN295fe7Ed9Juk4CKet6cPVpwTL6xDi-KE/rs:fit/w:160/h:112/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDI1LzA4LzIyL1RvcERldi05YjA1NTM2NzY1ZTY1NjJkNmE0ZmI1ZjI5NmIzMmQwYy0xNzU1ODI4NzY1LnBuZw",
    alt: "Company 2",
    href: "https://example.com",
    title: "Company 2",
  },
  {
    src: "https://salt-2.topdev.vn/2bbKFhhtxvW3DYEYvkvxGtCM4LOXQRhcD8GH3NIfChw/rs:fit/w:160/h:112/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDIyLzAzLzI1L1RvcERldi1TY3JlZW5zaG90MS1UaG9OaFYtMTY0ODE3MTU2NC5wbmc",
    alt: "Company 3",
    href: "https://example.com",
    title: "Company 3",
  },
  {
    src: "https://salt-2.topdev.vn/PgX1rok1XEyaix4C-KahQIWhirBYctgRY9465_tdBdk/rs:fit/w:160/h:112/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDI1LzA4LzExL1RvcERldi16Njg5NTc4MTA2MTUyNl83ZmJkMWRmNDdiOWY4MTBiZjQxYTZhZWMwZTliNjIxYy0xNzU0ODk5MTkyLmpwZw",
    alt: "Company 4",
    href: "https://example.com",
    title: "Company 4",
  },
  {
    src: "https://salt-2.topdev.vn/eozF8SOZKCqWHHGvxlFJIQxlYWRM6jGNK_XkdznMkvs/rs:fit/w:160/h:112/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDI1LzA3LzMxL1RvcERldi16Njg1OTI2NTI3OTA4OF81ZjNjMGRiYTlkODI5MzNhNmEwZjJjZDhlMjM3Yzk4ZS0xNzUzOTQ1NjQ4LmpwZw",
    alt: "Company 5",
    href: "https://example.com",
    title: "Company 5",
  },
  {
    src: "https://salt-2.topdev.vn/GOJ9JjsmRShkVuJucvbIrh4otKv6fToI4xI4RGZgkx4/rs:fit/w:160/h:112/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDI0LzEwLzE1L1RvcERldi1MT0dPLS0tUHJpbWUtVGVjaC1IUi1BZG1pbi0xNzI4OTgwNzkzLmpwZw",
    alt: "Company 6",
    href: "https://example.com",
    title: "Company 6",
  },
  {
    src: "https://salt-2.topdev.vn/RW_2-Xvdb3lgpxi6ItXb0q2ctD89UOkURuvL_M5NrGg/rs:fit/w:100/h:70/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDI1LzA3LzA4L1RvcERldi1SMEVVSXlHRUNGSGF4SUVDLTE3NTE5NjEwOTIucG5n",
    alt: "Company 7",
    href: "https://example.com",
    title: "Company 7",
  },
  {
    src: "https://salt-2.topdev.vn/rbOgLV9dRG3rtX3X31Z03Oxu_M6su9TJ5HXl9fEsHYo/rs:fit/w:100/h:70/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDI1LzA4LzA1L1RvcERldi0xMzk0YjhjNmZjYTdmM2I1MTRiZGRhYTRkZGRiYzViOC0xNzU0MzY1NDQyLnBuZw",
    alt: "Company 8",
    href: "https://example.com",
    title: "Company 8",
  },
  {
    src: "https://salt-2.topdev.vn/OWJqrk-PC_p6Bdjrm80orWhLwa432_hPbIwt2gcSj5o/rs:fit/w:100/h:70/el:1/g:ce/ext:webp/aHR0cHM6Ly9hc3NldHMudG9wZGV2LnZuL2ltYWdlcy8yMDI1LzA4LzE0L1RvcERldi1Mb2dvLUpPWUJJVEA4eC0xNzU1MTYwNzgzLnBuZw",
    alt: "Company 9",
    href: "https://example.com",
    title: "Company 9",
  },
];
function FeatureHr() {
  return (
    <div>
      <div className="text-center md:text-left">
        <h2 className="text-xl  sm:text-2xl md:text-3xl font-extrabold relative inline-block">
          <span className="bg-gradient-to-r from-red-400 to-yellow-400 bg-clip-text text-transparent">
            Nhà tuyển dụng hàng đầu
          </span>
          <span className="absolute bottom-0 left-0 w-full h-[2px] sm:h-[3px] md:h-[4px] bg-gradient-to-r from-red-400 to-yellow-400 rounded-full opacity-30"></span>
        </h2>
      </div>
      <div className="mt-10">
        <LogoLoop
          logos={hrLogo}
          speed={120}
          direction="left"
          logoHeight={60}
          gap={40}
          pauseOnHover
          scaleOnHover
          ariaLabel="Technology partners"
        />
      </div>
    </div>
  );
}

export default FeatureHr;
