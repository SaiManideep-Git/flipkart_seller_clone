"use client";

import React, { useState } from "react";
import Link from "next/link";

const PREVIOUS_DATES = [
  { id: "7-dec", label: "7th Dec (₹0)" },
  { id: "4-dec", label: "4th Dec (₹0)" },
  { id: "2-dec", label: "2nd Dec (₹0)" },
  { id: "27-nov", label: "27th Nov (₹0)" },
];

function ChevronRightIcon({
  size = 20,
  color = "currentColor",
}: {
  size?: number;
  color?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 -960 960 960"
      fill={color}
      className="shrink-0"
      style={{ width: size, height: size }}
    >
      <path d="M530-481 353-658q-9-9-8.5-21t9.5-21q9-9 21.5-9t21.5 9l198 198q5 5 7 10t2 11q0 6-2 11t-7 10L396-261q-9 9-21 8.5t-21-9.5q-9-9-9-21.5t9-21.5l176-176Z" />
    </svg>
  );
}

function InfoCircleIcon({
  size = 16,
  color = "#212121",
}: {
  size?: number;
  color?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 -960 960 960"
      fill={color}
      className="shrink-0"
      style={{ width: size, height: size }}
    >
      <path d="M483.18-280q12.82 0 21.32-8.63 8.5-8.62 8.5-21.37v-180q0-12.75-8.68-21.38-8.67-8.62-21.5-8.62-12.82 0-21.32 8.62-8.5 8.63-8.5 21.38v180q0 12.75 8.68 21.37 8.67 8.63 21.5 8.63Zm-3.2-314q14.02 0 23.52-9.2T513-626q0-14.45-9.48-24.22-9.48-9.78-23.5-9.78t-23.52 9.78Q447-640.45 447-626q0 13.6 9.48 22.8 9.48 9.2 23.5 9.2Zm.29 514q-82.74 0-155.5-31.5Q252-143 197.5-197.5t-86-127.34Q80-397.68 80-480.5t31.5-155.66Q143-709 197.5-763t127.34-85.5Q397.68-880 480.5-880t155.66 31.5Q709-817 763-763t85.5 127Q880-563 880-480.27q0 82.74-31.5 155.5Q817-252 763-197.68q-54 54.31-127 86Q563-80 480.27-80Zm.23-60Q622-140 721-239.5t99-241Q820-622 721.19-721T480-820q-141 0-240.5 98.81T140-480q0 141 99.5 240.5t241 99.5Zm-.5-340Z" />
    </svg>
  );
}

function TableInfoIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[17px] w-[17px] shrink-0"
    >
      <path
        d="M9 13.1667C9.23611 13.1667 9.44098 13.0799 9.61459 12.9063C9.7882 12.7326 9.875 12.5302 9.875 12.2989V9.01357C9.875 8.7823 9.7882 8.58334 9.61459 8.41667C9.44098 8.25001 9.23611 8.16667 9 8.16667C8.76389 8.16667 8.55903 8.25348 8.38542 8.42709C8.21181 8.6007 8.125 8.80314 8.125 9.0344V12.3198C8.125 12.551 8.21181 12.75 8.38542 12.9167C8.55903 13.0833 8.76389 13.1667 9 13.1667ZM9 6.47917C9.23611 6.47917 9.44098 6.39237 9.61459 6.21876C9.7882 6.04514 9.875 5.84028 9.875 5.60417C9.875 5.36806 9.7882 5.1632 9.61459 4.98959C9.44098 4.81598 9.23611 4.72917 9 4.72917C8.76389 4.72917 8.55903 4.81598 8.38542 4.98959C8.21181 5.1632 8.125 5.36806 8.125 5.60417C8.125 5.84028 8.21181 6.04514 8.38542 6.21876C8.55903 6.39237 8.76389 6.47917 9 6.47917ZM9 17.3333C7.84722 17.3333 6.76389 17.1146 5.75 16.6771C4.73611 16.2396 3.85417 15.6458 3.10417 14.8958C2.35417 14.1458 1.76042 13.2639 1.32292 12.25C0.885418 11.2361 0.666668 10.1528 0.666668 9.00001C0.666668 7.84723 0.885418 6.7639 1.32292 5.75001C1.76042 4.73612 2.35417 3.85417 3.10417 3.10417C3.85417 2.35417 4.73611 1.76042 5.75 1.32292C6.76389 0.885422 7.84722 0.666672 9 0.666672C10.1528 0.666672 11.2361 0.885422 12.25 1.32292C13.2639 1.76042 14.1458 2.35417 14.8958 3.10417C15.6458 3.85417 16.2396 4.73612 16.6771 5.75001C17.1146 6.7639 17.3333 7.84723 17.3333 9.00001C17.3333 10.1528 17.1146 11.2361 16.6771 12.25C16.2396 13.2639 15.6458 14.1458 14.8958 14.8958C14.1458 15.6458 13.2639 16.2396 12.25 16.6771C11.2361 17.1146 10.1528 17.3333 9 17.3333ZM8.99504 15.5833C10.8178 15.5833 12.3715 14.9426 13.6563 13.6612C14.941 12.3798 15.5833 10.8277 15.5833 9.00496C15.5833 7.18221 14.9426 5.62848 13.6612 4.34376C12.3798 3.05903 10.8277 2.41667 9.00496 2.41667C7.18221 2.41667 5.62847 3.05738 4.34375 4.3388C3.05903 5.6202 2.41667 7.17228 2.41667 8.99505C2.41667 10.8178 3.05738 12.3715 4.33879 13.6563C5.6202 14.941 7.17228 15.5833 8.99504 15.5833Z"
        fill="#3D464D"
      />
    </svg>
  );
}

function RupeeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 -960 960 960"
      fill="#212121"
      className="shrink-0"
      style={{ width: size, height: size }}
    >
      <path d="M555-129 299.2-393.83Q294-399 292-404.5t-2-12.17v-20q0-14.16 9.49-23.75Q308.98-470 323-470h97q57 0 100-37t50-103H270q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h295q-13-48-53.57-79T420-780H270q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h420q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H566q23 20 39 51t23 59h62q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5h-60q-8 91-67.36 145.5Q503.29-410 420-410h-52l231 240q14 14 5.98 32t-27.87 18q-6.11 0-11.61-2-5.5-2-10.5-7Z" />
    </svg>
  );
}

export function PaymentsPageContent() {
  const [selectedDate, setSelectedDate] = useState("7-dec");

  return (
    <div className="min-h-screen bg-white pb-16 text-[#212121]">
      {/* Breadcrumb + Page Title + Action Buttons (px-[32px] py-[10px]) */}
      <div className="w-full bg-white px-[32px] py-[10px]">
        {/* Breadcrumb */}
        <div className="flex items-center gap-1 text-[11px] font-normal leading-[16px] text-[#212121]">
          <Link href="/" className="flex items-center gap-1.5 hover:text-[#2A55E5]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 -960 960 960"
              fill="currentColor"
              className="h-[16px] w-[16px]"
            >
              <path d="M220-180h150v-220q0-12.75 8.625-21.375T400-430h160q12.75 0 21.375 8.625T590-400v220h150v-390L480-765 220-570v390Zm-60 0v-390q0-14.25 6.375-27T184-618l260-195q15.68-12 35.84-12Q500-825 516-813l260 195q11.25 8.25 17.625 21T800-570v390q0 24.75-17.625 42.375T740-120H560q-12.75 0-21.375-8.625T530-150v-220H430v220q0 12.75-8.625 21.375T400-120H220q-24.75 0-42.375-17.625T160-180Zm320-293Z" />
            </svg>
            <span>Home</span>
          </Link>
          <ChevronRightIcon size={16} color="#666666" />
        </div>

        {/* Title & Right Action Buttons */}
        <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-[19px] font-medium leading-[28px] text-[#333333]">
            Payments Overview
          </h1>

          <div className="flex flex-wrap items-center gap-[8px]">
            <button
              type="button"
              className="flex h-[36px] items-center gap-1.5 rounded-[8px] border-[1.5px] border-[#EEEEEE] bg-white px-[12px] py-[8px] text-[13px] font-semibold leading-[18.57px] text-[#2A55E5] transition hover:bg-[#F8FAFF]"
            >
              <span>Download Invoice / Reports</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 -960 960 960"
                fill="currentColor"
                className="h-[16px] w-[16px]"
              >
                <path d="M180-120q-24 0-42-18t-18-42v-600q0-24 18-42t42-18h249q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H180v600h600v-249q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v249q0 24-18 42t-42 18H180Zm600-617L403-360q-9 9-21 8.5t-21-9.5q-9-9-9-21t9-21l377-377H549q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h261q12.75 0 21.38 8.62Q840-822.75 840-810v261q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-188Z" />
              </svg>
            </button>

            <button
              type="button"
              className="flex h-[36px] items-center gap-1 rounded-[8px] border-[1.5px] border-[#EEEEEE] bg-white px-[12px] py-[8px] text-[13px] font-semibold leading-[18.57px] text-[#2A55E5] transition hover:bg-[#F8FAFF]"
            >
              <span>View Statements</span>
              <ChevronRightIcon size={18} color="#2A55E5" />
            </button>

            <button
              type="button"
              className="flex h-[36px] items-center gap-1 rounded-[8px] border-[1.5px] border-[#2A55E5] bg-[#2A55E5] px-[12px] py-[8px] text-[13px] font-semibold leading-[18.57px] text-white transition hover:bg-[#1E46CC]"
            >
              <span>View Order-wise Settlements</span>
              <ChevronRightIcon size={18} color="#FFFFFF" />
            </button>
          </div>
        </div>
      </div>

      {/* Red Bank Verification Alert Banner */}
      <div className="mt-[4px] w-full px-[32px]">
        <div className="flex min-h-[71px] items-center justify-between gap-[12px] rounded-[12px] border-[1.5px] border-[#F2A29E] bg-[#FBEBED] p-[12px]">
          <div className="flex items-center gap-[12px]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 -960 960 960"
              fill="#DF4535"
              className="h-[24px] w-[24px] shrink-0"
            >
              <path d="M479.982-280q14.018 0 23.518-9.482 9.5-9.483 9.5-23.5 0-14.018-9.482-23.518-9.483-9.5-23.5-9.5-14.018 0-23.518 9.482-9.5 9.483-9.5 23.5 0 14.018 9.482 23.518 9.483 9.5 23.5 9.5Zm3.193-153q12.825 0 21.325-8.625T513-463v-193q0-12.75-8.675-21.375-8.676-8.625-21.5-8.625-12.825 0-21.325 8.625T453-656v193q0 12.75 8.675 21.375 8.676 8.625 21.5 8.625Zm-2.909 353q-82.734 0-155.5-31.5t-127.266-86q-54.5-54.5-86-127.341Q80-397.681 80-480.5q0-82.819 31.5-155.659Q143-709 197.5-763t127.341-85.5Q397.681-880 480.5-880q82.819 0 155.659 31.5Q709-817 763-763t85.5 127Q880-563 880-480.266q0 82.734-31.5 155.5T763-197.684q-54 54.316-127 86Q563-80 480.266-80Z" />
            </svg>
            <p className="text-[13px] font-semibold leading-[20px] text-[#212121]">
              Your payment is blocked as your bank account is not verified.
              Please verify the same to start receiving the payments.
            </p>
          </div>

          <button
            type="button"
            className="shrink-0 px-[12px] py-[8px] text-[13px] font-semibold leading-[18.57px] text-[#2A55E5] hover:underline"
          >
            Verify Now
          </button>
        </div>
      </div>

      {/* Introducing Earnings Summary Promo Banner */}
      <div className="mt-[16px] w-full px-[32px]">
        <div className="relative flex min-h-[149px] items-center gap-[40px] overflow-hidden rounded-[12px] bg-gradient-to-r from-[#E5F6EB] via-[#C6EDD3] to-[#A6E0BA] px-[16px] py-[12px]">
          {/* Left Waterfall Preview Image */}
          <div className="relative z-10 h-[125px] w-[341px] shrink-0 overflow-hidden rounded-[9px] bg-white shadow-[0_1px_4px_rgba(0,0,0,0.05)]">
            <img
              src="/images/payments/earnings-waterfall-preview.png"
              alt="Earnings Summary preview"
              className="h-[125px] w-[341px] object-contain"
            />
          </div>

          {/* Center Text + CTA */}
          <div className="relative z-10 flex flex-col items-start">
            <h2 className="text-[17px] font-semibold leading-[24px] text-[#212121]">
              Introducing Earnings Summary
            </h2>
            <p className="mt-[4px] text-[13px] font-normal leading-[20px] text-[#212121]">
              Check your earnings and expenses for any time period!
            </p>
            <button
              type="button"
              className="mt-[16px] inline-flex h-[36px] items-center gap-[4px] rounded-[8px] border-[1.5px] border-[#EEEEEE] bg-white px-[12px] py-[8px] text-[13px] font-semibold leading-[20px] text-[#2A55E5] transition hover:bg-[#F8FAFF]"
            >
              <span>Earnings Summary</span>
              <ChevronRightIcon size={16} color="#2A55E5" />
            </button>
          </div>

          {/* Right Subtle Watermark Floating Rupee Notes (728x728 at top -290px, right -34px) */}
          <img
            src="/images/payments/floating-rupee-notes.png"
            alt=""
            className="pointer-events-none absolute -top-[290px] right-[-34px] h-[728px] w-[728px] object-contain opacity-[0.14] mix-blend-multiply"
          />
        </div>
      </div>

      {/* Upcoming Payments Section */}
      <div className="mt-[28px] w-full px-[32px]">
        <div className="flex items-baseline gap-4">
          <h2 className="text-[17px] font-medium leading-[24px] text-[#212121]">
            Upcoming Payments
          </h2>
          <span className="text-[11px] font-medium leading-[16px] text-[#666666]">
            Updated at 07:19 PM
          </span>
        </div>

        <p className="mt-[6px] pl-[4px] text-[12px] font-normal leading-[16px] text-[#666666]">
          Click on card to view payment details
        </p>

        {/* 4 Payment Estimate Cards (full width, gap=16px) */}
        <div className="mt-[10px] grid w-full grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: Dec 11 */}
          <div className="flex h-[128px] cursor-pointer flex-col justify-between rounded-[8px] border-[1.5px] border-[#EEEEEE] bg-[#FAFAFA] p-[12px] transition hover:border-[#D5DCE6]">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-normal leading-[16px] text-[#666666]">
                Payment Estimate
              </span>
              <div className="flex items-center gap-1">
                <span className="rounded-[4px] bg-[#FEF7E9] px-[8px] py-[1px] text-[13px] font-normal leading-[16px] text-[#212121]">
                  for Dec 11
                </span>
                <ChevronRightIcon size={20} color="#333333" />
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-[19px] font-medium leading-[28px] tabular-nums text-[#212121]">
                ₹0
              </span>
              <InfoCircleIcon size={16} color="#212121" />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[12px] leading-[16px] text-[#666666]">
                  Prepaid
                </span>
                <span className="mt-0.5 text-[13px] font-normal leading-[20px] tabular-nums text-[#212121]">
                  ₹0
                </span>
              </div>
              <div className="flex min-w-[78px] flex-col text-left">
                <span className="flex items-center gap-1 text-[12px] leading-[16px] text-[#666666]">
                  <span>Postpaid</span>
                  <InfoCircleIcon size={14} color="#212121" />
                </span>
                <span className="mt-0.5 text-[13px] font-semibold leading-[20px] tabular-nums text-[#DF4535]">
                  ₹-4,87,155
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Dec 14 */}
          <div className="flex h-[128px] cursor-pointer flex-col justify-between rounded-[8px] border-[1.5px] border-[#EEEEEE] bg-[#FAFAFA] p-[12px] transition hover:border-[#D5DCE6]">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-normal leading-[16px] text-[#666666]">
                Payment Estimate
              </span>
              <div className="flex items-center gap-1">
                <span className="rounded-[4px] bg-[#FEF7E9] px-[8px] py-[1px] text-[13px] font-normal leading-[16px] text-[#212121]">
                  for Dec 14
                </span>
                <ChevronRightIcon size={20} color="#333333" />
              </div>
            </div>

            <div className="text-[19px] font-medium leading-[28px] tabular-nums text-[#212121]">
              ₹0
            </div>

            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[12px] leading-[16px] text-[#666666]">
                  Prepaid
                </span>
                <span className="mt-0.5 text-[13px] font-normal leading-[20px] tabular-nums text-[#212121]">
                  ₹0
                </span>
              </div>
              <div className="flex min-w-[78px] flex-col text-left">
                <span className="text-[12px] leading-[16px] text-[#666666]">
                  Postpaid
                </span>
                <span className="mt-0.5 text-[13px] font-normal leading-[20px] tabular-nums text-[#212121]">
                  ₹0
                </span>
              </div>
            </div>
          </div>

          {/* Card 3: Dec 16 */}
          <div className="flex h-[128px] cursor-pointer flex-col justify-between rounded-[8px] border-[1.5px] border-[#EEEEEE] bg-[#FAFAFA] p-[12px] transition hover:border-[#D5DCE6]">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-normal leading-[16px] text-[#666666]">
                Payment Estimate
              </span>
              <div className="flex items-center gap-1">
                <span className="rounded-[4px] bg-[#FEF7E9] px-[8px] py-[1px] text-[13px] font-normal leading-[16px] text-[#212121]">
                  for Dec 16
                </span>
                <ChevronRightIcon size={20} color="#333333" />
              </div>
            </div>

            <div className="text-[19px] font-medium leading-[28px] tabular-nums text-[#212121]">
              ₹0
            </div>

            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[12px] leading-[16px] text-[#666666]">
                  Prepaid
                </span>
                <span className="mt-0.5 text-[13px] font-normal leading-[20px] tabular-nums text-[#212121]">
                  ₹0
                </span>
              </div>
              <div className="flex min-w-[78px] flex-col text-left">
                <span className="text-[12px] leading-[16px] text-[#666666]">
                  Postpaid
                </span>
                <span className="mt-0.5 text-[13px] font-normal leading-[20px] tabular-nums text-[#212121]">
                  ₹0
                </span>
              </div>
            </div>
          </div>

          {/* Card 4: Total Outstanding Amount */}
          <div className="flex h-[128px] flex-col rounded-[8px] border-[1.5px] border-[#EEEEEE] bg-[#FAFAFA] p-[12px]">
            <div>
              <div className="text-[11px] font-normal leading-[16px] text-[#666666]">
                Total Outstanding Amount
              </div>
              <div className="mt-1 text-[19px] font-medium leading-[28px] tabular-nums text-[#212121]">
                ₹-4,87,155
              </div>
            </div>

            <p className="mt-2.5 text-[12px] font-normal leading-[16px] text-[#666666]">
              New orders reflect within 2 days post dispatch.
            </p>
          </div>
        </div>
      </div>

      {/* Previous Payments Section (w=845px) */}
      <div className="mt-[36px] w-full px-[32px]">
        <div className="max-w-[845px]">
          <div className="flex items-center gap-2">
            <h2 className="text-[17px] font-medium leading-[24px] text-[#212121]">
              Previous Payments
            </h2>
            <button
              type="button"
              className="inline-flex items-center gap-0.5 text-[13px] font-semibold leading-[18.57px] text-[#2A55E5] hover:underline"
            >
              <span>See All</span>
              <ChevronRightIcon size={18} color="#2A55E5" />
            </button>
          </div>

          {/* 4 Date Pills */}
          <div className="mt-[10px] flex flex-wrap items-center gap-[12px]">
            {PREVIOUS_DATES.map((d) => {
              const active = selectedDate === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedDate(d.id)}
                  className={`flex h-[35px] items-center gap-1.5 rounded-[16px] border-[1.5px] border-[#F5F5F5] px-[12px] py-[4px] text-[13px] font-normal leading-[18.57px] transition ${
                    active
                      ? "bg-[#F0F5FF] text-[#2A55E5]"
                      : "bg-white text-[#333333] hover:bg-[#F9FAFB]"
                  }`}
                >
                  {active && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 -960 960 960"
                      fill="currentColor"
                      className="h-[16px] w-[16px]"
                    >
                      <path d="m378-332 363-363q9.067-9 21.533-9Q775-704 784-694.947q9 9.052 9 21.5Q793-661 784-652L399-267q-9 9-21 9t-21-9L175-449q-9-9.067-8.5-21.533Q167-483 176.053-492q9.052-9 21.5-9Q210-501 219-492l159 160Z" />
                    </svg>
                  )}
                  <span>{d.label}</span>
                </button>
              );
            })}
          </div>

          {/* Status Message */}
          <div className="mt-[14px] text-center text-[13px] font-normal leading-[18.57px] text-[#27AC70]">
            Payment is completed.
          </div>

          {/* Breakdown Table */}
          <div className="mt-[12px] w-full overflow-x-auto">
            <div className="min-w-[680px]">
              {/* Header */}
              <div className="grid grid-cols-[220px_190px_140px_150px_145px] items-center border-b border-[#EEEEEE] pb-[10px] text-[13px] font-normal leading-[18.57px] text-[#666666]">
                <div>Payment Type</div>
                <div>Details</div>
                <div className="pr-[12px] text-right">Prepaid (₹)</div>
                <div className="pr-[12px] text-right">Postpaid (₹)</div>
                <div className="pr-[12px] text-right">Total (₹)</div>
              </div>

              {/* Row 1: Orders */}
              <div className="grid grid-cols-[220px_190px_140px_150px_145px] items-center border-b border-[#EEEEEE] py-[12px] text-[13px] leading-[18.57px] text-[#212121]">
                <div className="flex items-center gap-2">
                  <TableInfoIcon />
                  <span className="font-bold">Orders</span>
                </div>
                <div>Sales and Returns</div>
                <div className="pr-[12px] text-right tabular-nums">0</div>
                <div className="pr-[12px] text-right tabular-nums">0</div>
                <div className="pr-[12px] text-right tabular-nums">0</div>
              </div>

              {/* Row 2: Protection Fund */}
              <div className="grid grid-cols-[220px_190px_140px_150px_145px] items-start border-b border-[#EEEEEE] py-[12px] text-[13px] leading-[18.57px] text-[#212121]">
                <div className="flex items-center gap-2">
                  <TableInfoIcon />
                  <span className="font-bold">Protection Fund</span>
                </div>
                <div className="flex flex-col">
                  <span>Order SPF</span>
                  <span>Non Order SPF</span>
                </div>
                <div className="flex flex-col pr-[12px] text-right tabular-nums">
                  <span>0</span>
                  <span>0</span>
                </div>
                <div className="flex flex-col pr-[12px] text-right tabular-nums">
                  <span>0</span>
                  <span>0</span>
                </div>
                <div className="flex flex-col pr-[12px] text-right tabular-nums">
                  <span>0</span>
                  <span>0</span>
                </div>
              </div>

              {/* Row 3: MP Fee Rebate */}
              <div className="grid grid-cols-[220px_190px_140px_150px_145px] items-start border-b border-[#EEEEEE] py-[12px] text-[13px] leading-[18.57px] text-[#212121]">
                <div className="flex items-center gap-2">
                  <TableInfoIcon />
                  <span className="font-bold">MP Fee Rebate</span>
                </div>
                <div>MP Fee Rebate (Rewards)</div>
                <div className="pr-[12px] text-right tabular-nums">0</div>
                <div className="pr-[12px] text-right tabular-nums">0</div>
                <div className="pr-[12px] text-right tabular-nums">0</div>
              </div>

              {/* Row 4: Services and Fines */}
              <div className="grid grid-cols-[220px_190px_140px_150px_145px] items-center border-b border-[#EEEEEE] py-[12px] text-[13px] leading-[18.57px] text-[#212121]">
                <div className="flex items-center gap-2">
                  <TableInfoIcon />
                  <span className="font-bold">Services and Fines</span>
                </div>
                <div>Services and Fines</div>
                <div className="pr-[12px] text-right tabular-nums">0</div>
                <div className="pr-[12px] text-right tabular-nums">0</div>
                <div className="pr-[12px] text-right tabular-nums">0</div>
              </div>

              {/* Row 5: Tax Settlement */}
              <div className="grid grid-cols-[220px_190px_140px_150px_145px] items-start border-b border-[#EEEEEE] py-[12px] text-[13px] leading-[18.57px] text-[#212121]">
                <div className="flex items-center gap-2">
                  <TableInfoIcon />
                  <span className="font-bold">Tax Settlement</span>
                </div>
                <div className="flex flex-col">
                  <span>TCS Recovery</span>
                  <span>TDS Claims</span>
                </div>
                <div className="flex flex-col pr-[12px] text-right tabular-nums">
                  <span>0</span>
                  <span>0</span>
                </div>
                <div className="flex flex-col pr-[12px] text-right tabular-nums">
                  <span>0</span>
                  <span>0</span>
                </div>
                <div className="flex flex-col pr-[12px] text-right tabular-nums">
                  <span>0</span>
                  <span>0</span>
                </div>
              </div>

              {/* Row 6: Total */}
              <div className="grid grid-cols-[220px_190px_140px_150px_145px] items-center py-[12px] text-[13px] leading-[18.57px] text-[#212121]">
                <div className="pl-[23px]">Total</div>
                <div />
                <div className="pr-[12px] text-right tabular-nums">0</div>
                <div className="pr-[12px] text-right tabular-nums">0</div>
                <div className="pr-[12px] text-right tabular-nums">0</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Helpful Links Section (3 cards x 350px) */}
      <div className="mt-[42px] w-full px-[32px]">
        <h3 className="text-[15px] font-medium leading-[24px] text-[#212121]">
          Helpful Links
        </h3>

        <div className="mt-[8px] grid max-w-[1082px] grid-cols-1 gap-[16px] md:grid-cols-3">
          {/* Card 1: Earnings Summary */}
          <a
            href="#earnings-summary"
            className="flex h-[121px] flex-col justify-between rounded-[8px] border-[1.5px] border-[#EEEEEE] bg-white p-[12px] transition hover:border-[#D5DCE6]"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <RupeeIcon size={16} />
                <span className="text-[13px] font-semibold leading-[20px] text-[#212121]">
                  Earnings Summary
                </span>
                <span className="rounded-[8px] bg-[#D23276] px-[6px] py-[2px] text-[13px] font-semibold leading-[20px] text-white">
                  New
                </span>
              </div>
              <ChevronRightIcon size={20} color="#333333" />
            </div>
            <p className="text-[13px] font-medium leading-[20px] text-[#212121]">
              Check your earnings and expenses for any particular time period.
            </p>
          </a>

          {/* Card 2: Rate Card */}
          <a
            href="#rate-card"
            className="flex h-[121px] flex-col justify-between rounded-[8px] border-[1.5px] border-[#EEEEEE] bg-white p-[12px] transition hover:border-[#D5DCE6]"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 -960 960 960"
                  fill="#212121"
                  className="h-[16px] w-[16px] shrink-0"
                >
                  <path d="M289.9-540q-53.9 0-91.9-38.1-38-38.1-38-92t38.1-91.9q38.1-38 92-38t91.9 38.1q38 38.1 38 92T381.9-578q-38.1 38-92 38Zm-.02-60q29.12 0 49.62-20.38 20.5-20.38 20.5-49.5t-20.38-49.62q-20.38-20.5-49.5-20.5t-49.62 20.38q-20.5 20.38-20.5 49.5t20.38 49.62q20.38 20.5 49.5 20.5ZM669.9-160q-53.9 0-91.9-38.1-38-38.1-38-92t38.1-91.9q38.1-38 92-38t91.9 38.1q38 38.1 38 92T761.9-198q-38.1 38-92 38Zm-.02-60q29.12 0 49.62-20.38 20.5-20.38 20.5-49.5t-20.38-49.62q-20.38-20.5-49.5-20.5t-49.62 20.38q-20.5 20.38-20.5 49.5t20.38 49.62q20.38 20.5 49.5 20.5ZM181-181q-9-9-9-21t9-21l556-556q9-9 21-9t21 9q9 9 9 21t-9 21L223-181q-9 9-21 9t-21-9Z" />
                </svg>
                <span className="text-[13px] font-semibold leading-[20px] text-[#212121]">
                  Rate Card
                </span>
              </div>
              <ChevronRightIcon size={20} color="#333333" />
            </div>
            <p className="text-[13px] font-medium leading-[20px] text-[#212121]">
              Check rate cards to understand the marketplace fee structure.
            </p>
          </a>

          {/* Card 3: Payment Schedule */}
          <a
            href="#payment-schedule"
            className="flex h-[121px] flex-col justify-between rounded-[8px] border-[1.5px] border-[#EEEEEE] bg-white p-[12px] transition hover:border-[#D5DCE6]"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 -960 960 960"
                  fill="#212121"
                  className="h-[16px] w-[16px] shrink-0"
                >
                  <path d="M513-492v-171q0-13-8.5-21.5T483-693q-13 0-21.5 8.5T453-663v183q0 6 2 11t6 10l144 149q9 10 22.5 9.5T650-310q9-9 9-22t-9-22L513-492ZM480-80q-82 0-155-31.5t-127.5-86Q143-252 111.5-325T80-480q0-82 31.5-155t86-127.5Q252-817 325-848.5T480-880q82 0 155 31.5t127.5 86Q817-708 848.5-635T880-480q0 82-31.5 155t-86 127.5Q708-143 635-111.5T480-80Zm0-400Zm0 340q140 0 240-100t100-240q0-140-100-240T480-820q-140 0-240 100T140-480q0 140 100 240t240 100Z" />
                </svg>
                <span className="text-[13px] font-semibold leading-[20px] text-[#212121]">
                  Payment Schedule
                </span>
              </div>
              <ChevronRightIcon size={20} color="#333333" />
            </div>
            <p className="text-[13px] font-medium leading-[20px] text-[#212121]">
              Know more about when to expect payments for different orders.
            </p>
          </a>
        </div>
      </div>

      {/* Grow your Business Section */}
      <div className="mt-[32px] w-full px-[32px]">
        <h3 className="text-[15px] font-medium leading-[24px] text-[#212121]">
          Grow your Business
        </h3>

        <div className="mt-[8px] grid grid-cols-1 gap-[16px] lg:grid-cols-2">
          {/* Card 1: Business Loan */}
          <a
            href="#business-loan"
            className="flex min-h-[110px] flex-col justify-between rounded-[8px] bg-[#F4F7FC] px-[16px] py-[12px] transition hover:bg-[#EAF1FC]"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-medium leading-[24px] text-[#212121]">
                  Business Loan
                </span>
                <ChevronRightIcon size={20} color="#333333" />
              </div>
              <p className="mt-0.5 text-[13px] font-medium leading-[20px] text-[#212121]">
                Apply for a hassle-free business loan with competitive interest
                rates!
              </p>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-6 text-[13px] font-medium leading-[20px] text-[#212121]">
              <span className="flex items-center gap-1.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 -960 960 960"
                  fill="#212121"
                  className="h-[16px] w-[16px]"
                >
                  <path d="M780-300 539-541 414-416q-16.93 17-41.97 17Q347-399 330-416L102-644q-9-9-9-21.5t9-21.5q9-9 21.5-9t21.5 9l226 227 125-125q16.93-17 41.97-17Q563-602 580-585l241 241v-94q0-12.33 9-20.66 9-8.34 21.23-8.34t20.5 8.34Q880-450.33 880-438v168q0 12.75-8.62 21.37Q862.75-240 850-240H683q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h97Z" />
                </svg>
                <span>Lowest interest rates</span>
              </span>
              <span className="flex items-center gap-1.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 -960 960 960"
                  fill="#212121"
                  className="h-[15px] w-[15px]"
                >
                  <path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-60q141 0 240.5-99.5T820-480q0-141-99.5-240.5T480-820q-141 0-240.5 99.5T140-480q0 141 99.5 240.5T480-140Zm122-177 42-42-134-134v-187h-60v212l152 151Z" />
                </svg>
                <span>Instant 2 mins sanction</span>
              </span>
              <span className="flex items-center gap-1.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 -960 960 960"
                  fill="#212121"
                  className="h-[15px] w-[15px]"
                >
                  <path d="M320-240h320v-60H320v60Zm0-160h320v-60H320v60ZM240-80q-24 0-42-18t-18-42v-680q0-24 18-42t42-18h360l180 180v560q0 24-18 42t-42 18H240Zm330-560v-180H240v680h480v-500H570Z" />
                </svg>
                <span>Low documentation</span>
              </span>
            </div>
          </a>

          {/* Card 2: Account Management Service */}
          <a
            href="#account-management"
            className="flex min-h-[110px] flex-col justify-between rounded-[8px] bg-[#F4F7FC] px-[16px] py-[12px] transition hover:bg-[#EAF1FC]"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-medium leading-[24px] text-[#212121]">
                  Account Management Service
                </span>
                <ChevronRightIcon size={20} color="#333333" />
              </div>
              <p className="mt-0.5 text-[13px] font-medium leading-[20px] text-[#212121]">
                Get help from experts in managing and growing your account!
              </p>
            </div>

            <div className="mt-3 flex items-center gap-1.5 text-[13px] font-medium leading-[20px] text-[#212121]">
              <RupeeIcon size={14} />
              <span>Starts at just</span>
              <span className="font-semibold">₹ 1,999/month</span>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
