"use client";

import { useTranslations } from "next-intl";
import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import Germany from "../../assets/image/home/flag/germany.png";
import Belgium from "../../assets/image/home/flag/belgium.png";
import France from "../../assets/image/home/flag/france.png";
import Israel from "../../assets/image/home/flag/israel.png";
import Japan from "../../assets/image/home/flag/japan.png";
import Jordan from "../../assets/image/home/flag/jordan.png";
import Kuwait from "../../assets/image/home/flag/kuwait.png";
import Palestine from "../../assets/image/home/flag/palestine.png";
import Russia from "../../assets/image/home/flag/russia.png";
import SaudiArabia from "../../assets/image/home/flag/SaudiArabia.png";
import SouthAfrica from "../../assets/image/home/flag/south-africa.png";
import SouthKorea from "../../assets/image/home/flag/south-korea.png";
import Turkey from "../../assets/image/home/flag/turkey.png";
import RepublicofChina from "../../assets/image/home/flag/taiwan.png";
import UK from "../../assets/image/home/flag/united-kingdom.png";
import US from "../../assets/image/home/flag/united-states.png";

import Australia from "../../assets/image/home/flag/Australia.png";
import Lebanon from "../../assets/image/home/flag/Lebanon.png";
import UaE from "../../assets/image/home/flag/united-arab-emirates.png";
import Nigeria from "../../assets/image/home/flag/nigeria.png";
import Netherland from "../../assets/image/home/flag/netherlands.png";
import Iran from "../../assets/image/home/flag/Iran.png";
import Iraqz from "../../assets/image/home/flag/Icam.png";
import Lybia from "../../assets/image/home/flag/libya-flag-icon.png";
import Mali from "../../assets/image/home/flag/Mali.png";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation"; // Import CSS cho nút điều hướng

const Present = () => {
  const t = useTranslations("Home");
  const tFlag = useTranslations("Flag");

  const data = [
    { imageId: "1wLU_TG_9BWN8QogP2lYsopJm-nQp5-73", title: tFlag("US") },
    { imageId: "1j5SMeXj0YVpGc0dsd1t_QqP_i4-tGegA", title: tFlag("Germany") },
    { imageId: "1kbARj_eaV2LAtXi2P49Ra-eCNb3YHTuv", title: tFlag("Belgium") },
    {
      imageId: "10mCz6sV4F4uKpZ1gTTT3jjhTfWo2SLHy",
      title: tFlag("Netherlands"),
    },
    { imageId: "1yhslUWGVhJptopRjW8_Chxup7G26gzTV", title: tFlag("Turkey") },
    { imageId: "1jxydIn-adwVgmJ9tSIgfJ7yR2maydjMW", title: tFlag("Palestine") },
    { imageId: "1ZzgWWcv-_soklNEvm4oyVOwX6vmJOSAk", title: tFlag("Jordan") },
    { imageId: "1x_GfRID6kXCDT8c5Cod1iV4NtOK5SQaz", title: tFlag("Israel") },
    { imageId: "1JS2KUhdGFjV081m_lSVx2lqkQD4ZgTQh", title: tFlag("Kuwait") },
    { imageId: "1OwB_oJ1onSP5LamAOj9NWhXeGkOMEPDI", title: tFlag("UAE") },
    {
      imageId: "1QlWY4h8i2XbgI0FKua7Saku8QRKC7VAj",
      title: tFlag("Saudi Arabia"),
    },
    { imageId: "12nFtbitgum6dGK3snwLGFCRISo4kdzq3", title: tFlag("Lebanon") },
    { imageId: "1bzrksErVr5ah20yqWeXyEhDbWnWGnA9o", title: tFlag("Lybia") },
    { imageId: "1PpKLxhA-hJrUdCqYee3FdDeZqXxAKPBl", title: tFlag("Nigeria") },
    {
      imageId: "1isHD5tw8Ix9WD0nEY91sVVglc1RZrWHP",
      title: tFlag("South Africa"),
    },
    { imageId: "1sEwRDPyl1c3MotZpjTez9aLtGetXbPjE", title: tFlag("Mali") },
    { imageId: "1EwQqAzltcTeOQgV27IufAplpXVre5Whu", title: tFlag("Russia") },
    { imageId: "11IC1u2VM_-GVTHZL1Tskv6DRjEVkKUKh", title: tFlag("UK") },
    { imageId: "1W3wdtNC9UCk4U5qomCJ69MOnG-fmlFCm", title: tFlag("France") },
    { imageId: "1V2E2uA0BT-IV_KKS9b55llD8n4ObaPk3", title: tFlag("Brazil") },
    { imageId: "1UOXHZruEA5SwB37iY1vcL0ODjj1RE2D2", title: tFlag("Japan") },
    { imageId: "1eRgTQ3SPlYEUkawDdYYzumfblMRuNUq4", title: tFlag("Taiwan") },
    { imageId: "1x_GfRID6kXCDT8c5Cod1iV4NtOK5SQaz", title: tFlag("Iraq") },
    { imageId: "1Eoant3lQ_nGdPLuaEGo-ISudWytG7AIQ", title: tFlag("Iran") },
    { imageId: "1VGY1eBX4FeaIz8xGUsOLWatTZmHVO209", title: tFlag("Australia") },
    {
      imageId: "1mLuXgh0sv6unT3h0xOHWp5vV-wQ-LWza",
      title: tFlag("South Korea"),
    },
  ];

  return (
    <div className=" w-full py-10 lg:py-20 space-y-4 text-[12px] font-mainR">
      <p className="text-center  text-[16px] md:text-[24px] lg:text-[34px] xl:text-[40px] font-mainB py-3">
        {t("Present")}
      </p>

      <div className="bg-[#EEEEEE] px-5 md:px-10 lg:px-20  py-5 xl:py-10 ">
        <div className="">
          <Swiper
            spaceBetween={30}
            loop={true}
            modules={[Autoplay, Navigation]}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            navigation
            breakpoints={{
              // Dưới 640px
              1: {
                slidesPerView: 2,
              },
              // Từ 640px đến 768px
              768: {
                slidesPerView: 2,
              },
              // Từ 768px đến 1024px
              1024: {
                slidesPerView: 3,
              },
              // Từ 1024px trở lên
              1280: {
                slidesPerView: 5,
              },
            }}
          >
            {data.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="flex justify-center ">
                  <Image
                    src={`https://drive.google.com/uc?export=view&id=${item.imageId}`}
                    alt={item.title}
                    width={1000}
                    height={1000}
                    className="h-[120px] md:h-[200px] w-[300px] object-cover hover:shadow-2xl"
                  />
                </div>
                <h3 className="text-[12px] font-mainB text-center md:text-[18px] lg:text-[20px] xl:text-[22px] py-3">
                  {item.title}
                </h3>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      <div className="text-center text-[12px] md:text-[16px] lg:text-[20px] xl:text-[24px] px-10 md:px-24 lg:px-40 xl:px-60">
        {t("PrideMobile")}
      </div>
    </div>
  );
};

export default Present;
