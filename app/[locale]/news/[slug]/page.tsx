import BlogDetail from "@/components/News/BlogDetail/BlogDetail";



const DetailBlog = ({ params }: { params: { slug: string } }) => {
  return (
    <div className=" font-mainB">
      <BlogDetail params={params} /> {/* Pass the params to BlogDetail */}
    </div>
  );
};

export default DetailBlog;
