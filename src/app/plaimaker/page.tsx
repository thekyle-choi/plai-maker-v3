"use client";

import React, { memo } from "react";

import GnbHeader from "@/components/layout/GnbHeader";
import Showcase from "@/features/plaimaker/components/Showcase";

const PlaiMakerPage = memo(() => {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-layout-bg">
      <GnbHeader />
      <div className="flex flex-1 overflow-hidden">
        <Showcase />
      </div>
    </div>
  );
});
PlaiMakerPage.displayName = "PlaiMakerPage";

export default PlaiMakerPage;
