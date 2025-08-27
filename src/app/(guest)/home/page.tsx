import BlogSection from "@/components/custom/layout/guest/home/blogSection";
import FeatureCards from "@/components/custom/layout/guest/home/featureCards";
import FeaturedCompanies from "@/components/custom/layout/guest/home/featureCompany";
import FeatureHr from "@/components/custom/layout/guest/home/featureHr";
import JobToday from "@/components/custom/layout/guest/home/jobToday";
import NewestJob from "@/components/custom/layout/guest/home/newestJob";
import PopularCompanies from "@/components/custom/layout/guest/home/popularCompany";
import QuickSearchSection from "@/components/custom/layout/guest/home/quickSearch";
import SearchBar from "@/components/custom/layout/guest/home/searchBar";
import VantaGlobe from "@/components/custom/layout/guest/home/techBackground";
import TextRotator from "@/components/custom/layout/guest/home/textRotater";
import { jobToday, popularCompany } from "@/type/fake.data";
import React from "react";

function Page() {
  return (
    <div className="">
      <div className="relative w-full h-[600px]">
        <VantaGlobe />
        <div className=" max-w-[1200px] mx-auto mb-50 -mt-130">
          <div className="mt-24 text-center md:text-left md:ml-2 lg:ml-0">
            <TextRotator />
          </div>
          <div className="mt-8">
            <SearchBar />
          </div>
        </div>
      </div>

      <div className="bg-input min-h-screen w-full rounded-tl-[50px] rounded-tr-[50px] -mt-10">
        <div className="max-w-[1200px] mx-auto">
          <div className="z-10 -translate-y-30">
            <FeatureCards />
          </div>
          <div className="-mt-25">
            <FeaturedCompanies />
          </div>
          <div>
            <FeatureHr />
          </div>
          <div className="mt-20">
            <JobToday jobs={jobToday} slidesPerView={3} />
          </div>
          <div className="mt-20">
            <PopularCompanies popularCompany={popularCompany} />
          </div>
          <div className="mt-20">
            <NewestJob />
          </div>
          <div className="mt-20">
            <BlogSection />
          </div>
          <div className="mt-20">
            <QuickSearchSection />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;
