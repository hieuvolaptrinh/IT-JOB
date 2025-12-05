import BlogDetailPage from "@/pages/user/blog-detail.page";

function page({ params }: { params: { id: string } }) {
  return (
    <>
      <BlogDetailPage id={params.id} />
    </>
  );
}

export default page;
