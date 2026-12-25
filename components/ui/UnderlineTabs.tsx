"use client";

import { motion } from "framer-motion";

export interface TabItem<T extends string = string> {
  id: T;
  label: string;
}

interface UnderlineTabsProps<T extends string> {
  tabs: TabItem<T>[];
  activeTab: T;
  onChange: (id: T) => void;
  ariaLabel?: string;
  layoutId?: string;
}

export default function UnderlineTabs<T extends string>({
  tabs,
  activeTab,
  onChange,
  ariaLabel = "Section tabs",
  layoutId = "underline-active-tab",
}: UnderlineTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="flex flex-wrap items-center gap-6 sm:gap-7 border-b border-[#d8e3ee]"
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`relative cursor-pointer pb-3.5 text-[14.5px] font-bold transition-colors ${
              isActive
                ? "text-[#062035]"
                : "text-[#062035]/55 hover:text-[#062035]"
            }`}
          >
            {tab.label}
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute inset-x-0 -bottom-[1px] h-[2.5px] rounded-full bg-[#062035]"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
