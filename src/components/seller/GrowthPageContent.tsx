"use client";

import React, { useState } from "react";
import { BusinessHealthTab } from "./BusinessHealthTab";

const GROWTH_TABS = [
  { id: "todays-sales", label: "Today's Sales" },
  { id: "business-health", label: "Business Health" },
  { id: "traffic-report", label: "Traffic Report" },
  { id: "earn-more", label: "Earn More" },
  { id: "search-trends", label: "Search Trends" },
  { id: "category-research", label: "Category Research" },
  { id: "customer-segments", label: "Customer Segments" },
  { id: "competition-learning", label: "Competition Learning" },
  { id: "demand-analyser", label: "Demand Analyser", isNew: true },
] as const;

type MetricKey = "sales" | "units" | "fbf";
type ComparisonKey = "yesterday" | "last-week" | "best-day";

const METRIC_CARDS: {
  key: MetricKey;
  label: string;
  value: string;
  yesterday: string;
  icon: string;
}[] = [
  {
    key: "sales",
    label: "Sales",
    value: "₹ 0",
    yesterday: "Yesterday's (Total) : ₹ 0",
    icon: "/images/growth/currency-inr.svg",
  },
  {
    key: "units",
    label: "Units Sold",
    value: "0",
    yesterday: "Yesterday's (Total) : 0",
    icon: "/images/growth/package-icon.svg",
  },
  {
    key: "fbf",
    label: "FBF Units Sold",
    value: "0",
    yesterday: "Yesterday's (Total) : 0",
    icon: "/images/growth/fbf-units-icon.svg",
  },
];

function ScheduleIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 -960 960 960"
      fill="#3D464D"
      className="h-[20px] w-[20px] shrink-0"
    >
      <path d="M513-492v-171q0-13-8.5-21.5T483-693q-13 0-21.5 8.5T453-663v183q0 6 2 11t6 10l144 149q9 10 22.5 9.5T650-310q9-9 9-22t-9-22L513-492ZM480-80q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-82 31.5-155t86-127.5Q252-817 325-848.5T480-880q82 0 155 31.5t127.5 86Q817-708 848.5-635T880-480q0 82-31.5 155t-86 127.5Q708-143 635-111.5T480-80Zm0-400Zm0 340q140 0 240-100t100-240q0-140-100-240T480-820q-140 0-240 100T140-480q0 140 100 240t240 100Z" />
    </svg>
  );
}

function MetricInfoIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[20px] w-[20px] shrink-0"
    >
      <path
        d="M9 13.1667C9.23611 13.1667 9.44098 13.0799 9.61459 12.9063C9.7882 12.7326 9.875 12.5302 9.875 12.2989V9.01357C9.875 8.7823 9.7882 8.58334 9.61459 8.41667C9.44098 8.25001 9.23611 8.16667 9 8.16667C8.76389 8.16667 8.55903 8.25348 8.38542 8.42709C8.21181 8.6007 8.125 8.80314 8.125 9.0344V12.3198C8.125 12.551 8.21181 12.75 8.38542 12.9167C8.55903 13.0833 8.76389 13.1667 9 13.1667ZM9 6.47917C9.23611 6.47917 9.44098 6.39237 9.61459 6.21876C9.7882 6.04514 9.875 5.84028 9.875 5.60417C9.875 5.36806 9.7882 5.1632 9.61459 4.98959C9.44098 4.81598 9.23611 4.72917 9 4.72917C8.76389 4.72917 8.55903 4.81598 8.38542 4.98959C8.21181 5.1632 8.125 5.36806 8.125 5.60417C8.125 5.84028 8.21181 6.04514 8.38542 6.21876C8.55903 6.39237 8.76389 6.47917 9 6.47917ZM9 17.3333C7.84722 17.3333 6.76389 17.1146 5.75 16.6771C4.73611 16.2396 3.85417 15.6458 3.10417 14.8958C2.35417 14.1458 1.76042 13.2639 1.32292 12.25C0.885418 11.2361 0.666668 10.1528 0.666668 9.00001C0.666668 7.84723 0.885418 6.7639 1.32292 5.75001C1.76042 4.73612 2.35417 3.85417 3.10417 3.10417C3.85417 2.35417 4.73611 1.76042 5.75 1.32292C6.76389 0.885422 7.84722 0.666672 9 0.666672C10.1528 0.666672 11.2361 0.885422 12.25 1.32292C13.2639 1.76042 14.1458 2.35417 14.8958 3.10417C15.6458 3.85417 16.2396 4.73612 16.6771 5.75001C17.1146 6.7639 17.3333 7.84723 17.3333 9.00001C17.3333 10.1528 17.1146 11.2361 16.6771 12.25C16.2396 13.2639 15.6458 14.1458 14.8958 14.8958C14.1458 15.6458 13.2639 16.2396 12.25 16.6771C11.2361 17.1146 10.1528 17.3333 9 17.3333ZM8.99504 15.5833C10.8178 15.5833 12.3715 14.9426 13.6563 13.6612C14.941 12.3798 15.5833 10.8277 15.5833 9.00496C15.5833 7.18221 14.9426 5.62848 13.6612 4.34376C12.3798 3.05903 10.8277 2.41667 9.00496 2.41667C7.18221 2.41667 5.62847 3.05738 4.34375 4.3388C3.05903 5.6202 2.41667 7.17228 2.41667 8.99505C2.41667 10.8178 3.05738 12.3715 4.33879 13.6563C5.6202 14.941 7.17228 15.5833 8.99504 15.5833Z"
        fill="#666666"
      />
    </svg>
  );
}

function TableInfoIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 -960 960 960"
      fill="#666666"
      className="h-[16px] w-[16px] shrink-0"
    >
      <path d="M483.18-280q12.82 0 21.32-8.63 8.5-8.62 8.5-21.37v-180q0-12.75-8.68-21.38-8.67-8.62-21.5-8.62-12.82 0-21.32 8.62-8.5 8.63-8.5 21.38v180q0 12.75 8.68 21.37 8.67 8.63 21.5 8.63Zm-3.2-314q14.02 0 23.52-9.2T513-626q0-14.45-9.48-24.22-9.48-9.78-23.5-9.78t-23.52 9.78Q447-640.45 447-626q0 13.6 9.48 22.8 9.48 9.2 23.5 9.2Zm.29 514q-82.74 0-155.5-31.5Q252-143 197.5-197.5t-86-127.34Q80-397.68 80-480.5t31.5-155.66Q143-709 197.5-763t127.34-85.5Q397.68-880 480.5-880t155.66 31.5Q709-817 763-763t85.5 127Q880-563 880-480.27q0 82.74-31.5 155.5Q817-252 763-197.68q-54 54.31-127 86Q563-80 480.27-80Zm.23-60Q622-140 721-239.5t99-241Q820-622 721.19-721T480-820q-141 0-240.5 98.81T140-480q0 141 99.5 240.5t241 99.5Zm-.5-340Z" />
    </svg>
  );
}

function SwapVertIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 -960 960 960"
      fill="#212121"
      className="h-[20px] w-[20px] shrink-0"
    >
      <path d="M352.825-450Q340-450 331.5-458.625T323-480v-286L223-666q-9 9-21.158 9-12.158 0-21-8.609Q172-675 172-687.1t9-20.9l151-151q5-5 10.133-7 5.134-2 11-2Q359-868 364-866q5 2 10 7l151 151q9 9 9 21t-9 21.391Q516-657 504-657t-21-9L383-766v286q0 12.75-8.675 21.375-8.676 8.625-21.5 8.625ZM606.867-92Q601-92 596-94q-5-2-10-7L435-252q-9-9-9-21t9-21.391Q444-303 456-303t21 9l100 100v-286q0-12.75 8.675-21.375 8.676-8.625 21.5-8.625 12.825 0 21.325 8.625T637-480v286l100-100q9-9 21.158-9 12.158 0 21 8.609Q788-285 788-272.9t-9 20.9L628-101q-5 5-10.133 7-5.134 2-11 2Z" />
    </svg>
  );
}

const X_TICKS = [
  { x: 138.3125, label: "1 AM - 2 AM" },
  { x: 236.0625, label: "3 AM - 4 AM" },
  { x: 333.8125, label: "5 AM - 6 AM" },
  { x: 431.5625, label: "7 AM - 8 AM" },
  { x: 529.3125, label: "9 AM - 10 AM" },
  { x: 627.0625, label: "11 AM - 12 PM" },
  { x: 724.8125, label: "1 PM - 2 PM" },
  { x: 822.5625, label: "3 PM - 4 PM" },
  { x: 920.3125, label: "5 PM - 6 PM" },
  { x: 1018.0625, label: "7 PM - 8 PM" },
  { x: 1115.8125, label: "9 PM - 10 PM" },
  { x: 1207.13, label: "11 PM - 12 AM" },
];

const DOT_XS = Array.from({ length: 24 }, (_, i) => 89.4375 + i * 48.875);

function HourlyChartSvg() {
  const yRows = [
    { y: 195, label: "0" },
    { y: 157, label: "1" },
    { y: 119, label: "2" },
    { y: 81, label: "3" },
    { y: 43, label: "4" },
    { y: 5, label: "5" },
  ];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1243 250"
      className="h-[250px] w-full"
      preserveAspectRatio="none"
    >
      {/* Horizontal dashed grid */}
      {yRows.map((row) => (
        <line
          key={row.label}
          strokeDasharray="3 3"
          stroke="#DCDCDC"
          x1="65"
          y1={row.y}
          x2="1238"
          y2={row.y}
        />
      ))}

      {/* Vertical dashed grid */}
      <line strokeDasharray="3 3" stroke="#DCDCDC" x1="65" y1="5" x2="65" y2="195" />
      {X_TICKS.map((t, i) => (
        <line
          key={t.label}
          strokeDasharray="3 3"
          stroke="#DCDCDC"
          x1={i === X_TICKS.length - 1 ? 1213.5625 : t.x}
          y1="5"
          x2={i === X_TICKS.length - 1 ? 1213.5625 : t.x}
          y2="195"
        />
      ))}
      <line strokeDasharray="3 3" stroke="#DCDCDC" x1="1238" y1="5" x2="1238" y2="195" />

      {/* Y Axis */}
      <line stroke="#666666" x1="65" y1="5" x2="65" y2="195" />
      {yRows.map((row) => (
        <g key={`y-${row.label}`}>
          <line stroke="#666666" x1="59" y1={row.y} x2="65" y2={row.y} />
          <text
            x="51"
            y={row.y === 5 ? 9.5 : row.y}
            textAnchor="end"
            fill="#666666"
            fontSize="11"
            dominantBaseline="middle"
          >
            {row.label}
          </text>
        </g>
      ))}

      {/* X Axis */}
      <line stroke="#666666" x1="65" y1="195" x2="1238" y2="195" />
      {X_TICKS.map((t, i) => {
        const tickX = i === X_TICKS.length - 1 ? 1213.5625 : t.x;
        return (
          <g key={`x-${t.label}`}>
            <line stroke="#666666" x1={tickX} y1="201" x2={tickX} y2="195" />
            <text
              x={t.x}
              y="224"
              textAnchor="middle"
              fill="#666666"
              fontSize="11"
              transform={`rotate(-15, ${t.x}, 224)`}
            >
              {t.label}
            </text>
          </g>
        );
      })}

      {/* Flat baseline line + hollow dots matching zero-sales day */}
      <line
        stroke="#9E9E9E"
        strokeWidth="2"
        x1={DOT_XS[0]}
        y1="195"
        x2={DOT_XS[DOT_XS.length - 1]}
        y2="195"
      />
      {DOT_XS.map((cx) => (
        <circle
          key={cx}
          cx={cx}
          cy="195"
          r="3"
          stroke="#9E9E9E"
          strokeWidth="2"
          fill="#FFFFFF"
        />
      ))}
    </svg>
  );
}

export function GrowthPageContent() {
  const [activeTab, setActiveTab] = useState<string>("todays-sales");
  const [channel, setChannel] = useState<"All" | "Flipkart" | "Shopsy">("All");
  const [channelOpen, setChannelOpen] = useState(false);
  const [activeMetric, setActiveMetric] = useState<MetricKey>("sales");
  const [comparison, setComparison] = useState<ComparisonKey>("yesterday");

  const activeMetricTitle =
    activeMetric === "sales"
      ? "Sales: Hourly Performance Trend"
      : activeMetric === "units"
      ? "Units Sold: Hourly Performance Trend"
      : "FBF Units Sold: Hourly Performance Trend";

  const yAxisLabel =
    activeMetric === "sales"
      ? "Sales"
      : activeMetric === "units"
      ? "Units"
      : "FBF Units";

  const caretLeftPx =
    activeMetric === "sales" ? 98 : activeMetric === "units" ? 323 : 548;

  return (
    <div className="min-h-screen bg-white pb-14 text-[#212121]">
      {/* Subheader: NXT Insights Brand + Channel Selector (58px height) */}
      <div className="flex h-[58px] w-full items-center bg-white px-[24px]">
        <div className="flex items-center">
          <img
            src="/images/growth/nxt-insights-brand.svg"
            alt="Nxt_Insights"
            className="h-[20px] w-[119px] object-contain"
          />

          {/* Channel Selector */}
          <div className="relative ml-2">
            <button
              type="button"
              onClick={() => setChannelOpen((o) => !o)}
              className="flex h-[39px] items-center gap-2 rounded-[8px] px-[20px] text-[13px] font-normal leading-[20px] text-[#212121] transition hover:bg-[#F5F7FA]"
            >
              <img
                src="/images/growth/check-icon.svg"
                alt=""
                className="h-[12px] w-[12px]"
              />
              <span>{channel}</span>
              <img
                src="/images/growth/flipkart-icon.png"
                alt=""
                className="h-[20px] w-[20px] object-contain"
              />
              <img
                src="/images/growth/shopsy-icon.png"
                alt=""
                className="h-[20px] w-[20px] object-contain"
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 -960 960 960"
                fill="#212121"
                className="h-[18px] w-[18px]"
              >
                <path d="M480-357q-6 0-11-2t-10-7L261-564q-9-9-9-21t9-21q9-9 21.5-9t21.5 9l176 176 176-176q9-9 21-9t21 9q9 9 9 21.5t-9 21.5L501-366q-5 5-10 7t-11 2Z" />
              </svg>
            </button>

            {channelOpen && (
              <div className="absolute left-4 top-full z-30 mt-1 w-40 rounded-[8px] border border-[#EEEEEE] bg-white py-1 shadow-md">
                {(["All", "Flipkart", "Shopsy"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setChannel(opt);
                      setChannelOpen(false);
                    }}
                    className={`block w-full px-3.5 py-2 text-left text-[13px] hover:bg-[#F0F5FF] ${
                      channel === opt
                        ? "font-semibold text-[#2A55E5]"
                        : "text-[#212121]"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Horizontal Sub-Navigation Tabs (49px height) */}
      <div className="w-full overflow-x-auto border-b border-[#EEEEEE] bg-white px-[10px]">
        <div className="flex h-[48px] items-center">
          {GROWTH_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex h-[48px] shrink-0 items-center gap-[6px] px-[12px] pt-[16px] pb-[12px] text-[13px] font-normal leading-[20px] whitespace-nowrap transition ${
                  isActive
                    ? "text-[#2A55E5]"
                    : "text-[#212121] hover:text-[#2A55E5]"
                }`}
              >
                <span>{tab.label}</span>
                {"isNew" in tab && tab.isNew && (
                  <span className="rounded-[4px] bg-[#C70055] px-2 py-[1px] text-[12px] font-medium leading-[18px] text-white">
                    New
                  </span>
                )}
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-[#2A55E5]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === "business-health" ? (
        <BusinessHealthTab />
      ) : (
        <>
          {/* Traffic Report Banner (pt-[12px] px-[32px], inner #F0F5FF rounded-[16px] h-[58px]) */}
          <div className="w-full px-[32px] pt-[12px]">
        <div className="relative flex min-h-[58px] items-center justify-between overflow-visible rounded-[16px] bg-[#F0F5FF] py-[8px] pl-[108px] pr-[10px]">
          <div className="pointer-events-none absolute -left-[18px] -top-[15px] h-[73px] w-[128px] overflow-hidden">
            <img
              src="/images/growth/traffic-report-3d.png"
              alt=""
              className="h-[128px] w-[128px] object-cover object-top"
            />
          </div>

          <div className="min-w-0 flex-1 pr-4">
            <p className="text-[13px] font-semibold leading-[20px] text-[#212121]">
              Top sellers check Traffic Report every week
            </p>
            <p className="mt-[2px] text-[13px] font-normal leading-[20px] text-[#666666]">
              See how many buyers saw your listings, how many converted, and fix
              what&apos;s holding your sales back.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setActiveTab("traffic-report")}
            className="flex h-[36px] shrink-0 items-center gap-[4px] rounded-[8px] border border-[#EEEEEE] bg-white px-[12px] py-[8px] text-[13px] font-semibold leading-[20px] text-[#2A55E5] transition hover:bg-[#F8FAFF]"
          >
            <span>Open Traffic Report</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 -960 960 960"
              fill="#2A55E5"
              className="h-[20px] w-[20px]"
            >
              <path d="M530-481 353-658q-9-9-8.5-21t9.5-21q9-9 21.5-9t21.5 9l198 198q5 5 7 10t2 11q0 6-2 11t-7 10L396-261q-9 9-21 8.5t-21-9.5q-9-9-9-21.5t9-21.5l176-176Z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Date Badge + Countdown + Real-time Note */}
      <div className="mt-[16px] w-full px-[32px]">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex h-[28px] items-center rounded-[4px] bg-[#27AC70] px-[8px] py-[4px] text-[13px] font-normal leading-[20px] text-white">
            Today, 09 Dec
          </span>

          <div className="flex items-center gap-1.5 text-[13px] leading-[20px]">
            <ScheduleIcon />
            <span className="text-[#666666]">Updating in:</span>
            <span className="font-semibold text-[#3D464D]">41 sec</span>
          </div>
        </div>

        <p className="mt-2 text-[12px] leading-[18px] text-[#666666]">
          Note: Real-time metrics are approximate and updated automatically as
          orders are placed.
        </p>
      </div>

      {/* 3 Metric Selector Cards (w=213px, h=91px, gap=12px) */}
      <div className="mt-[16px] flex flex-wrap gap-[12px] px-[32px]">
        {METRIC_CARDS.map((card) => {
          const isSelected = activeMetric === card.key;
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => setActiveMetric(card.key)}
              className={`relative flex h-[91px] w-[213px] flex-col justify-between rounded-[12px] border-[1.5px] border-[#EEEEEE] px-[16px] py-[8px] text-left transition ${
                isSelected ? "bg-[#EBF3FF]" : "bg-white hover:bg-[#FAFBFD]"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <img
                  src={card.icon}
                  alt=""
                  className="h-[17px] w-[17px] shrink-0 object-contain"
                />
                <span
                  className={`text-[13px] font-normal leading-[20px] ${
                    isSelected ? "text-[#2A55E5]" : "text-[#3D464D]"
                  }`}
                >
                  {card.label}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div
                  className={`text-[19px] font-medium leading-[28px] tabular-nums ${
                    isSelected ? "text-[#2A55E5]" : "text-[#212121]"
                  }`}
                >
                  {card.value}
                </div>
                <MetricInfoIcon />
              </div>

              <div className="text-[11px] font-normal leading-[16px] text-[#666666]">
                {card.yesterday}
              </div>
            </button>
          );
        })}
      </div>

      {/* Hourly Performance Trend Chart Card */}
      <div className="mt-[16px] w-full px-[32px]">
        <div className="relative min-h-[343px] w-full rounded-[12px] border border-[#0066CC] bg-white p-[16px]">
          {/* Active KPI Caret Pointer */}
          <span
            className="pointer-events-none absolute -top-[7px] h-[12px] w-[12px] rotate-45 border-l border-t border-[#0066CC] bg-white transition-all duration-150"
            style={{ left: `${caretLeftPx}px` }}
          />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-8">
              <p className="text-[17px] font-normal leading-[24px] text-[#212121]">
                {activeMetricTitle}
              </p>

              {/* Radio Comparison Options */}
              <div className="flex flex-wrap items-center gap-6">
                {[
                  { id: "yesterday", label: "Yesterday (08 Dec)" },
                  { id: "last-week", label: "Same day of last week (02 Dec)" },
                  { id: "best-day", label: "Best performed day (26 Nov)" },
                ].map((opt) => {
                  const checked = comparison === opt.id;
                  return (
                    <label
                      key={opt.id}
                      onClick={() => setComparison(opt.id as ComparisonKey)}
                      className="flex cursor-pointer items-center gap-2.5 text-[14px] font-normal leading-[20px] text-[#212121]"
                    >
                      <span
                        className={`flex h-[16px] w-[16px] items-center justify-center rounded-full border ${
                          checked ? "border-[#2A55E5]" : "border-[#666666]"
                        }`}
                      >
                        {checked && (
                          <span className="h-[8px] w-[8px] rounded-full bg-[#2A55E5]" />
                        )}
                      </span>
                      <span>{opt.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <img
                src="/images/growth/graph-legend.svg"
                alt="Legend"
                className="h-[20px] w-[20px]"
              />
            </div>
          </div>

          {/* Chart Body */}
          <div className="mt-2 flex items-center">
            <div className="flex w-[22px] shrink-0 items-center justify-center pb-[42px]">
              <span className="-rotate-90 whitespace-nowrap text-[13px] font-semibold leading-[20px] text-[#607080]">
                {yAxisLabel}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <HourlyChartSvg />
            </div>
          </div>

          <div className="mt-1 pl-[65px] text-center text-[13px] font-semibold leading-[20px] text-[#607080]">
            Hours
          </div>
        </div>
      </div>

      {/* Today's Top Products Section */}
      <div className="mt-[40px] w-full px-[32px]">
        <div className="flex items-center justify-between">
          <p className="text-[17px] font-medium leading-[24px] text-[#333333]">
            Today&rsquo;s Top Products
          </p>

          <button
            type="button"
            className="flex h-[36px] w-[142px] items-center justify-center rounded-[8px] border border-[#EEEEEE] bg-white px-[12px] py-[8px] text-[13px] font-semibold leading-[20px] text-[#2A55E5] transition hover:bg-[#F8FAFF]"
          >
            Download Listings
          </button>
        </div>

        <div className="mt-[16px] flex items-center gap-1.5 text-[13px] leading-[20px]">
          <ScheduleIcon />
          <span className="text-[#666666]">Updating in:</span>
          <span className="font-semibold text-[#3D464D]">43 sec</span>
        </div>

        {/* Table Header + Empty State */}
        <div className="mt-[16px] w-full overflow-x-auto">
          <div className="min-w-[900px]">
            <div className="grid h-[41px] grid-cols-[627fr_173fr_210fr_265fr] items-center border-b border-[#EEEEEE]">
              <div className="px-[8px] text-[13px] font-bold leading-[20px] text-[#666666]">
                Product
              </div>

              <div className="flex items-center gap-1.5 px-[8px] text-[13px] font-bold leading-[20px] text-[#666666]">
                <span>Sales</span>
                <TableInfoIcon />
                <SwapVertIcon />
              </div>

              <div className="flex items-center gap-1.5 px-[8px] text-[13px] font-bold leading-[20px] text-[#666666]">
                <span>Unit Sold</span>
                <TableInfoIcon />
                <SwapVertIcon />
              </div>

              <div className="flex items-center gap-1.5 px-[8px] text-[13px] font-bold leading-[20px] text-[#666666]">
                <span>FBF Units Sold</span>
                <TableInfoIcon />
                <SwapVertIcon />
              </div>
            </div>

            {/* No Data Empty State (h=200px) */}
            <div className="flex h-[200px] w-full flex-col items-center justify-center bg-white">
              <img
                src="/images/growth/no-data-illustration.svg"
                alt="No Data"
                className="h-[180px] w-[229px] object-contain"
              />
              <span className="-mt-3 text-[13px] font-semibold leading-[20px] text-[#212121]">
                No Data
              </span>
            </div>
          </div>
        </div>

        {/* Pagination Footer */}
        <div className="mt-[8px] flex h-[48px] items-center justify-between px-[24px]">
          <div className="flex items-center">
            <button
              type="button"
              aria-label="Previous page"
              className="flex h-[48px] w-[43px] items-center justify-center text-[#9E9E9E]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 -960 960 960"
                fill="currentColor"
                className="h-[24px] w-[24px]"
              >
                <path d="m406-481 177 177q9 9 8.5 21t-9.5 21q-9 9-21.5 9t-21.5-9L341-460q-5-5-7-10t-2-11q0-6 2-11t7-10l199-199q9-9 21.5-9t21.5 9q9 9 9 21.5t-9 21.5L406-481Z" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next page"
              className="flex h-[48px] w-[43px] items-center justify-center text-[#2A55E5]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 -960 960 960"
                fill="currentColor"
                className="h-[24px] w-[24px]"
              >
                <path d="M530-481 353-658q-9-9-8.5-21t9.5-21q9-9 21.5-9t21.5 9l198 198q5 5 7 10t2 11q0 6-2 11t-7 10L396-261q-9 9-21 8.5t-21-9.5q-9-9-9-21.5t9-21.5l176-176Z" />
              </svg>
            </button>
          </div>

          <button
            type="button"
            className="flex h-[43px] w-[157px] items-center justify-between rounded-[8px] border border-[#EEEEEE] bg-white px-[12px] py-[8px]"
          >
            <span className="text-[13px] font-normal leading-[20px] text-[#212121]">
              Items / page
            </span>
            <span className="rounded-[100px] bg-[#EEEEEE] px-[4px] text-[11px] font-medium leading-[16px] text-[#666666]">
              20
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 -960 960 960"
              fill="#212121"
              className="h-[24px] w-[24px]"
            >
              <path d="M480-357q-6 0-11-2t-10-7L261-564q-9-9-9-21t9-21q9-9 21.5-9t21.5 9l176 176 176-176q9-9 21-9t21 9q9 9 9 21.5t-9 21.5L501-366q-5 5-10 7t-11 2Z" />
            </svg>
          </button>
        </div>
      </div>
        </>
      )}
    </div>
  );
}
