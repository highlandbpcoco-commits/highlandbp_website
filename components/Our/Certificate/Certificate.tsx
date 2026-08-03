import { useTranslations } from "next-intl";
import React from "react";
import Image from "next/image";

const Certificate = () => {
  const t = useTranslations("Our-Cer");

  const pdfs = [
    {
      title: "SELHEATING 2026",
      url: "https://cdn.jsdelivr.net/gh/Golden-Cloud-Solutions/pdf-file@main/SELHEATING%202026.pdf",
    },
    {
      title: "TEST REPORT BBQ 2026",
      url: "https://cdn.jsdelivr.net/gh/Golden-Cloud-Solutions/pdf-file@main/TEST%20REPORT%20BBQ%202026.pdf",
    },
    {
      title: "TEST REPORT GAO 2026",
      url: "https://cdn.jsdelivr.net/gh/Golden-Cloud-Solutions/pdf-file@main/TEST%20REPORT%20GAO%202026.pdf",
    },
    {
      title: "TEST REPORT SHISHA 2026",
      url: "https://cdn.jsdelivr.net/gh/Golden-Cloud-Solutions/pdf-file@main/TEST%20REPORT%20SHISHA%202026.pdf",
    },
  ];

  return (
    <div>
      <h1 className="py-2 lg:py-5 text-[14px] md:text-[24px] lg:text-[34px] xl:text-[40px] font-mainB">
        {t("Commit")}
      </h1>

      <div className="text-[12px] md:text-[16px] lg:text-[20px] xl:text-[24px] font-mainR">
        <div className="space-y-2">
          <p>{t("Commit1")}</p>
          <p>{t("Commit2")}</p>
          <p>{t("Commit3")}</p>
          <p>{t("Commit4")}</p>
        </div>
      </div>
      <div className="flex items-center justify-center w-[100%] mt-5 lg:mt-10">
        <Image
          src={`https://drive.google.com/uc?export=view&id=1-nR4PQUh4OZqNFwKiW6yd4lV1nd1FqDv`}
          alt="cer 1"
          width={1000}
          height={1000}
          className="items-center justify-center"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">
        {pdfs.map((pdf) => (
          <div
            key={pdf.title}
            className="rounded-xl border bg-white shadow hover:shadow-lg transition"
          >
            <iframe src={pdf.url} className="w-full h-[450px] rounded-t-xl" />

            <div className="p-4">
              <h3 className="font-semibold text-center">{pdf.title}</h3>

              <a
                href={pdf.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block rounded-lg bg-black py-2 text-center text-white hover:bg-gray-800"
              >
                View Full PDF
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Certificate;
