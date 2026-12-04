"use client";

import { useSearchParams } from "next/navigation";
import { ProductView } from "./ProductView";

export function ItemView() {
  return <ProductView slug={useSearchParams().get("slug") ?? ""} setTitle />;
}
