"use client";

import React from "react";
import PathLink from "@/components/Path/PathLink";
import BlogOther from "@/components/News/BlogOther";
import "../../../app/[locale]/news/[slug]/news.css";
import { VideoData } from "@/lib/VideoData";
import parse from "html-react-parser";

const VideoDetail = ({ params }: { params: { slug: string } }) => {
  const video = VideoData.find((item) => item.slug === params.slug);

  if (!video) {
    return <p className="text-center py-10">Không tìm thấy video</p>;
  }

  return (
    <div className="container mx-auto p-4">
      <div className="blog-page">
        <div className="blog-container px-5">
          <p className="py-10 text-[15px]">
            <PathLink />
          </p>

          <div>
            <h1 className="text-[20px] md:text-[30px] md:px-20 font-bold">
              {video.title}
            </h1>

            <p className="blog-date text-gray-500 text-center">{video.time}</p>
          </div>

          {/* VIDEO CONTENT */}
          <div className="blog-content pb-10 flex justify-center">
            {parse(video.content)}
          </div>
        </div>

        <BlogOther />
      </div>
    </div>
  );
};

export default VideoDetail;
