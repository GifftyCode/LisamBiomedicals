import type { Metadata } from "next";
import { ShopPage } from "@/components/shop/ShopPage";

export const metadata: Metadata = {
  title: "Shop IVF Consumables, Media and Equipment",
  description:
    "Buy embryo culture media, IVF consumables, micromanipulation tools, cryopreservation supplies and laboratory equipment online, or request a quote.",
  alternates: { canonical: "/shop/" },
};

export default function Page() {
  return <ShopPage />;
}
