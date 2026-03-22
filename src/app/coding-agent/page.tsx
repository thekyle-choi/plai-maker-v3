"use client";

import React, { memo } from "react";

import GnbHeader from "@/components/layout/GnbHeader";
import CodingAgentWorkspace from "@/features/coding-agent/components/CodingAgentWorkspace";

const CodingAgentPage = memo(() => {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-layout-bg">
      <GnbHeader />
      <div className="flex flex-1 overflow-hidden">
        <CodingAgentWorkspace />
      </div>
    </div>
  );
});
CodingAgentPage.displayName = "CodingAgentPage";

export default CodingAgentPage;
