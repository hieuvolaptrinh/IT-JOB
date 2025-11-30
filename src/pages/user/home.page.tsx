import QASection from "@/sections/user/home/QA.section";
import FeatureCards from "@/sections/user/home/feature-cards.section";
import FeaturedCompanies from "@/sections/user/home/feature-company.section";
import FeatureHr from "@/sections/user/home/feature-hr.section";
import JobToday from "@/sections/user/home/job-today.section";
import NewestJob from "@/sections/user/home/newest-job.section";
import PopularCompanies from "@/sections/user/home/popular-company.section";
import QuickSearchSection from "@/sections/user/home/quick-search.section";
import SearchBar from "@/components/ui/customs/search-bar";
import VantaGlobe from "@/components/ui/customs/tech-background";
import TextRotator from "@/components/ui/customs/text-rotater";
import { jobToday, popularCompany } from "@/types/fake.data";
import React from "react";

function HomePage() {
  return (
    <div className="">
      <div className="relative w-full h-[500px]">
        <VantaGlobe />
        <div className="absolute w-full top-14 left-1/2 translate-x-[-50%] max-w-[1200px] mx-auto mb-50">
          <div className="mt-24 text-center md:text-left md:ml-2 lg:ml-0">
            <TextRotator />
          </div>
          <div className="mt-8">
            <SearchBar />
          </div>
        </div>
      </div>

      <div className="bg-background  w-full rounded-t-3xl border-t border-border/50 -mt-20 relative z-10 shadow-2xl shadow-black/5">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="z-10 -translate-y-20">
            <FeatureCards />
          </div>
          <div className="-mt-10">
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
            <QASection />
          </div>
          <div className="mt-20">
            <QuickSearchSection />
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
