"use client";
import { useEffect, useState } from "react";
import parse from "html-react-parser";
import PathLink from "@/components/Path/PathLink";
import BlogOther from "../BlogOther";
import { NewsData } from "@/lib/NewsData";
import "../../../app/[locale]/news/[slug]/news.css";

interface Blog {
  id: number;
  title: string;
  content: string;
  time: string;
  slug: string;
}

const BlogDetail = ({ params }: { params: { slug: string } }) => {
  const [blog, setBlog] = useState<Blog | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundBlog = NewsData.find((item) => item.slug === params.slug);

    if (foundBlog) {
      setBlog(foundBlog);
    }

    setLoading(false);
  }, [params.slug]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-bold">Bài viết không tồn tại</h2>
      </div>
    );
  }

  return (
    <div className="blog-page">
      <div className="blog-container px-5">
        <p className="py-10 text-[15px]">
          <PathLink />
        </p>

        <h1 className="text-[20px] md:text-[30px] md:px-20 font-bold text-center">
          {blog.title}
        </h1>

        <p className="blog-date text-gray-500 text-center">{blog.time}</p>

        <div className="blog-content pb-10">{parse(blog.content)}</div>
      </div>

      <BlogOther />
    </div>
  );
};

export default BlogDetail;
