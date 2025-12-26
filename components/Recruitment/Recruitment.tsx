"use client";
import React from "react";
import parse from "html-react-parser"; // Make sure this is installed
import "../../app/[locale]/news/[slug]/news.css";
import { RecruitmentData } from "@/lib/RecruitmentData";

const Recruitment = () => {
  return (
    <div className="blog-page ">
      <div className="blog-container px-5 ">
        <div>
          <h1 className="text-[20px] md:text-[30px] md:px-20 font-bold py-10">
            Thông tin tuyển dụng
          </h1>
        </div>
        <div className="blog-content pb-10 ">
          {parse(RecruitmentData.content)}
        </div>
      </div>
    </div>
  );
};

export default Recruitment;
