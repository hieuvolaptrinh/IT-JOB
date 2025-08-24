import CompanyJobInfo from "@/components/custom/jobs/company.job.info";
import JobDescription from "@/components/custom/jobs/job.description";

type Props = {
  params: Promise<{ id: string }>;
  // SEARCH PARAMS
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};
// fake data
const JobDetail = async ({ params, searchParams }: Props) => {
  const jobId = (await params).id;
  // const job = (await fetch(`https://api.example.com/jobs/${jobId}`)).json();
  return (
    <>
      <div className="container mx-auto mt-20">
        <CompanyJobInfo />
        <JobDescription />
        <h1>{jobId}</h1>
      </div>
    </>
  );
};
export default JobDetail;
