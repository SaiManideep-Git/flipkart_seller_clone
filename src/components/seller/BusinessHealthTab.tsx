"use client";

import React from "react";

function InfoIcon({ title }: { title: string }) {
  return (
    <span title={title} className="inline-flex shrink-0 text-[#666666]">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="14"
        height="14"
        viewBox="0 -960 960 960"
        fill="currentColor"
        className="h-[14px] w-[14px]"
      >
        <path d="M483.18-280q12.82 0 21.32-8.63 8.5-8.62 8.5-21.37v-180q0-12.75-8.68-21.38-8.67-8.62-21.5-8.62-12.82 0-21.32 8.62-8.5 8.63-8.5 21.38v180q0 12.75 8.68 21.37 8.67 8.63 21.5 8.63Zm-3.2-314q14.02 0 23.52-9.2T513-626q0-14.45-9.48-24.22-9.48-9.78-23.5-9.78t-23.52 9.78Q447-640.45 447-626q0 13.6 9.48 22.8 9.48 9.2 23.5 9.2Zm.29 514q-82.74 0-155.5-31.5Q252-143 197.5-197.5t-86-127.34Q80-397.68 80-480.5t31.5-155.66Q143-709 197.5-763t127.34-85.5Q397.68-880 480.5-880t155.66 31.5Q709-817 763-763t85.5 127Q880-563 880-480.27q0 82.74-31.5 155.5Q817-252 763-197.68q-54 54.31-127 86Q563-80 480.27-80Zm.23-60Q622-140 721-239.5t99-241Q820-622 721.19-721T480-820q-141 0-240.5 98.81T140-480q0 141 99.5 240.5t241 99.5Zm-.5-340Z" />
      </svg>
    </span>
  );
}

function OpenInNewIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="13"
      height="13"
      viewBox="0 -960 960 960"
      fill="currentColor"
      className="h-[13px] w-[13px] shrink-0"
    >
      <path d="M180-120q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h249q12.75 0 21.375 8.675 8.625 8.676 8.625 21.5 0 12.825-8.625 21.325T429-780H180v600h600v-249q0-12.75 8.675-21.375 8.676-8.625 21.5-8.625 12.825 0 21.325 8.625T840-429v249q0 24-18 42t-42 18H180Zm600-617L403-360q-9 9-21 8.5t-21-9.5q-9-9-9-21t9-21l377-377H549q-12.75 0-21.375-8.675-8.625-8.676-8.625-21.5 0-12.825 8.625-21.325T549-840h291v291q0 12.75-8.675 21.375-8.676 8.625-21.5 8.625-12.825 0-21.325-8.625T780-549v-188Z" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 -960 960 960"
      fill="#212121"
      className="h-[24px] w-[24px] shrink-0"
    >
      <path d="M530-481 353-658q-9-9-8.5-21t9.5-21q9-9 21.5-9t21.5 9l198 198q5 5 7 10t2 11q0 6-2 11t-7 10L396-261q-9 9-21 8.5t-21-9.5q-9-9-9-21.5t9-21.5l176-176Z" />
    </svg>
  );
}

interface MetricPillProps {
  icon: string;
  iconSize?: number;
  label: string;
  value: string;
  minWidthClass?: string;
  hasArrow?: boolean;
  tooltip?: string;
}

function MetricPill({
  icon,
  iconSize = 20,
  label,
  value,
  minWidthClass = "min-w-[240px]",
  hasArrow = false,
  tooltip,
}: MetricPillProps) {
  return (
    <div
      className={`flex h-[107px] flex-col justify-between rounded-[20px] border-[1.5px] border-[#EEEEEE] bg-white px-[20px] py-[20px] ${minWidthClass} ${
        hasArrow ? "cursor-pointer transition hover:border-[#D5DCE6]" : ""
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-4">
          <img
            src={icon}
            alt=""
            style={{ width: iconSize, height: iconSize }}
            className="shrink-0 object-contain"
          />
          <span className="whitespace-nowrap text-[13px] font-semibold leading-[20px] text-[#212121]">
            {label}
          </span>
        </div>
        <InfoIcon title={tooltip ?? label} />
      </div>

      <div className="flex items-center justify-between">
        <span className="text-[19px] font-medium leading-[28px] tabular-nums text-[#212121]">
          {value}
        </span>
        {hasArrow && <ChevronRightIcon />}
      </div>
    </div>
  );
}

interface HealthSectionCardProps {
  icon: string;
  iconHeight?: number;
  title: string;
  subtitle: string;
  actionLabel?: string;
  children: React.ReactNode;
}

function HealthSectionCard({
  icon,
  iconHeight = 48,
  title,
  subtitle,
  actionLabel,
  children,
}: HealthSectionCardProps) {
  return (
    <div className="flex min-h-[221px] flex-col rounded-[8px] border border-[#EEEEEE] bg-white">
      {/* Card Header */}
      <div className="flex items-start justify-between gap-4 border-b border-[#EEEEEE] p-[16px]">
        <div className="flex items-center gap-4">
          <img
            src={icon}
            alt=""
            style={{ width: 48, height: iconHeight }}
            className="shrink-0 object-contain"
          />
          <div>
            <p className="text-[17px] font-medium leading-[24px] text-[#212121]">
              {title}
            </p>
            <span className="mt-0.5 block text-[11px] font-normal leading-[16px] text-[#212121]">
              {subtitle}
            </span>
          </div>
        </div>

        {actionLabel && (
          <button
            type="button"
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border-b border-dashed border-[#666666] pb-[1px] text-[13px] font-normal leading-[24px] text-[#212121] transition hover:text-[#2A55E5]"
          >
            <span>{actionLabel}</span>
            <OpenInNewIcon />
          </button>
        )}
      </div>

      {/* Card Metrics Row */}
      <div className="flex flex-1 flex-wrap items-center gap-[10px] p-[16px]">
        {children}
      </div>
    </div>
  );
}

export function BusinessHealthTab() {
  return (
    <section className="min-h-[calc(100vh-163px)] w-full bg-[#FAFAFA] px-[20px] pt-[18px] pb-[28px]">
      <span className="block text-[15px] font-medium leading-[24px] text-[#666666]">
        Focus on these growth areas for better business performance:
      </span>

      <div className="mt-[18px] grid grid-cols-1 gap-[16px] xl:grid-cols-2">
        {/* Card 1: Returns & Cancellations */}
        <HealthSectionCard
          icon="/images/business-health/customer-returns.svg"
          title="Returns & Cancellations"
          subtitle="Last 30 days (10 Nov - 09 Dec)"
        >
          <MetricPill
            icon="/images/business-health/buyer-returns.svg"
            label="Buyer Returns"
            value="0%"
            minWidthClass="min-w-[240px]"
            hasArrow
          />
          <MetricPill
            icon="/images/business-health/pre-dispatch-cancellations.svg"
            iconSize={18}
            label="Pre Dispatch Cancellations"
            value="10%"
            minWidthClass="min-w-[268px]"
            hasArrow
          />
          <MetricPill
            icon="/images/business-health/logistics-returns.svg"
            iconSize={17}
            label="Logistics Returns (RTO)"
            value="0%"
            minWidthClass="min-w-[247px]"
            hasArrow
          />
        </HealthSectionCard>

        {/* Card 2: Product Quality */}
        <HealthSectionCard
          icon="/images/business-health/product-quality.svg"
          title="Product Quality"
          subtitle="As of today"
          actionLabel="Go to Quality Insights"
        >
          <MetricPill
            icon="/images/business-health/sentiment-sad.svg"
            label="Listings scored Average or Bad"
            value="0/3860 (0%)"
            minWidthClass="min-w-[294px]"
          />
          <MetricPill
            icon="/images/business-health/flipkart-assured.svg"
            iconSize={24}
            label="Flipkart Assured Units"
            value="100%"
            minWidthClass="min-w-[240px]"
            hasArrow
          />
        </HealthSectionCard>

        {/* Card 3: Selection */}
        <HealthSectionCard
          icon="/images/business-health/selection.svg"
          title="Selection"
          subtitle="Calculated as of today"
          actionLabel="Go to Selection Insights"
        >
          <MetricPill
            icon="/images/business-health/out-of-stock.svg"
            label="Out of Stock Listings"
            value="0/3860 (₹0 loss)"
            minWidthClass="min-w-[240px]"
          />
          <MetricPill
            icon="/images/business-health/low-stock.svg"
            label="Low in Stock Listings"
            value="0/3860 (₹0 at risk)"
            minWidthClass="min-w-[240px]"
          />
        </HealthSectionCard>

        {/* Card 4: Delivery Speed */}
        <HealthSectionCard
          icon="/images/business-health/delivery-speed.svg"
          title="Delivery Speed"
          subtitle="Calculated for last 30 days (10 Nov - 09 Dec)"
          actionLabel="Go to Inventory Health"
        >
          <MetricPill
            icon="/images/growth/fbf-units-icon.svg"
            label="FBF Units Share"
            value="0 (0%)"
            minWidthClass="min-w-[240px]"
          />
          <MetricPill
            icon="/images/business-health/regional-utilization.svg"
            label="Regional Utilization"
            value="100%"
            minWidthClass="min-w-[240px]"
            hasArrow
          />
        </HealthSectionCard>

        {/* Card 5: Service Quality */}
        <HealthSectionCard
          icon="/images/business-health/service-quality.svg"
          title="Service Quality"
          subtitle="Calculated for last 30 days (07 Nov - 06 Dec)"
        >
          <MetricPill
            icon="/images/business-health/seller-cancellations.svg"
            label="Seller Cancellations"
            value="0%"
            minWidthClass="min-w-[240px]"
            hasArrow
          />
          <MetricPill
            icon="/images/business-health/dbd-breach.svg"
            label="DBD Breach"
            value="0%"
            minWidthClass="min-w-[240px]"
            hasArrow
          />
        </HealthSectionCard>

        {/* Card 6: Pricing */}
        <HealthSectionCard
          icon="/images/business-health/pricing-health.png"
          iconHeight={44}
          title="Pricing"
          subtitle="Calculated for last week (Invalid date - Invalid date)"
          actionLabel="Price Health & Recommendations"
        >
          <MetricPill
            icon="/images/business-health/buy-now-share.svg"
            label="Buy Now Share"
            value="0%"
            minWidthClass="min-w-[240px]"
          />
          <MetricPill
            icon="/images/business-health/competitive-flipkart.svg"
            label="Competitive on Flipkart"
            value="0%"
            minWidthClass="min-w-[245px]"
          />
          <MetricPill
            icon="/images/business-health/competitive-ecommerce.svg"
            label="Competitive on E-commerce"
            value="0%"
            minWidthClass="min-w-[278px]"
          />
        </HealthSectionCard>
      </div>
    </section>
  );
}
