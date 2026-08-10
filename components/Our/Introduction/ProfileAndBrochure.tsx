"use client";

import { useTranslations, useLocale } from "next-intl";
import React from "react";

const ProfileAndBrochure = () => {
  const t = useTranslations("Profile");
  const locale = useLocale();

  const isVN = locale === "vn";

  const profileFile = isVN
    ? "1lunn5yNqlL0-O1-injWWabMyZIKtyCpI"
    : "1Cigi6KmbpwfFAmZWEW8IBN5gtY_6au6I";

  const brochureFile = "191fc5sj5OWn2RLSGfxPC3JDe0g1TFEyD";

  const portfolioFile = "1OB7z3uwXF60Zn-4KeJCWLgDUCWa9KHcm";

  const profileViewerUrl = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(
    `https://drive.google.com/uc?export=download&id=${profileFile}`,
  )}`;

  const brochureViewerUrl = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(
    `https://drive.google.com/uc?export=download&id=${brochureFile}`,
  )}`;

  const portfolioViewerUrl = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(
    `https://drive.google.com/uc?export=download&id=${portfolioFile}`,
  )}`;

  return (
    <>
      {/* Brochure */}
      <div>
        <h2 className="py-2 mt-10 lg:py-5 text-[14px] md:text-[24px] lg:text-[34px] xl:text-[40px] font-mainB">
          {t("DetailBROCHURE")}
        </h2>

        <iframe
          src={brochureViewerUrl}
          className="w-full h-[600px] lg:h-[900px] border rounded-md"
          loading="lazy"
        />
      </div>

      {/* Portfolio */}
      <div>
        <h2 className="py-2 mt-10 lg:py-5 text-[14px] md:text-[24px] lg:text-[34px] xl:text-[40px] font-mainB">
          {t("DetailPORTFOLIO")}
        </h2>

        <iframe
          src={portfolioViewerUrl}
          className="w-full h-[600px] lg:h-[900px] border rounded-md"
          loading="lazy"
        />
      </div>

      {/* Profile */}
      <div>
        <h2 className="py-2 mt-10 lg:py-5 text-[14px] md:text-[24px] lg:text-[34px] xl:text-[40px] font-mainB">
          {t("DetailPROFILE")}
        </h2>

        <iframe
          src={profileViewerUrl}
          className="w-full h-[600px] lg:h-[900px] border rounded-md"
          loading="lazy"
        />
      </div>
    </>
  );
};

export default ProfileAndBrochure;
