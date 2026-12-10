"use client";

import dynamic from "next/dynamic";

export const PricingStudio = dynamic(
  () => import("./pricing-studio").then((module) => module.PricingStudio),
  { ssr: true }
);
