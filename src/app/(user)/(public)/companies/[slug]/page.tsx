import CompanyDetailPage from "@/pages/company/company-detail.page";
import { companiesMockData } from "@/types/company.mock";
import { notFound } from "next/navigation";

interface PageProps {
  params: {
    slug: string;
  };
}

export default function Page({ params }: PageProps) {
  const company = companiesMockData.find((c) => c.slug === params.slug);

  if (!company) {
    notFound();
  }

  return <CompanyDetailPage company={company} />;
}

// Generate static params for all companies
export async function generateStaticParams() {
  return companiesMockData.map((company) => ({
    slug: company.slug,
  }));
}
