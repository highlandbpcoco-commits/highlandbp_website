import Introduction from "@/components/Home/Introduction";
import MainProduct from "@/components/Home/MainProduct";
import CoalProduct from "@/components/Home/CoalProduct";
import Welcome from "@/components/Home/Welcome";
import OtherProduct from "@/components/Home/OtherProduct";
import WhyChooseUs from "@/components/Home/WhyChooseUs";
import Present from "@/components/Home/Present";
import News from "@/components/Home/News";
import { Metadata } from "next";

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180" },
    ],
  },
  manifest: "/site.webmanifest",
};

export default function Home() {
  return (
    <div className="font-mainR">
      <div className="flex flex-col z-0">
        <Welcome />

        <Introduction />

        <MainProduct />

        <CoalProduct />

        <OtherProduct />

        <WhyChooseUs />

        <Present />

        <News />
      </div>
    </div>
  );
}
