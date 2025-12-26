"use client";
import Image from "next/image";
import React from "react";
import image from "../../../../assets/image/our/legalteam/Duy.jpg";
import { useTranslations } from "next-intl";

const LegalTeam = () => {
  const t = useTranslations("TeamLegal");

  return (
    <div className="flex flex-col w-full px-10 py-10">
      <div className="flex justify-center pb-5">
        <Image
          src={image}
          alt=""
          width={1000}
          height={1000}
          className="h-[300px] w-[300px] "
        />
      </div>
      <div className="text-[12px] lg:text-[20px] font-mainR">
        <p className="pb-5">{t("Title1")}</p>
        <p>{t("Title2")}</p>
      </div>
    </div>
  );
};

export default LegalTeam;
