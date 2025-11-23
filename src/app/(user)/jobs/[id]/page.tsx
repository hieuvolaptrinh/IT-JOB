import JobDetailPage from "@/pages/user/job-detail.page";

type Props = {
  params: {
    id: string;
  };
};

export default function Page({ params }: Props) {
  return <JobDetailPage jobId={params.id} />;
}
