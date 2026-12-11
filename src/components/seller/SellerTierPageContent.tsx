"use client";

import React, { useState } from "react";

function MiniShieldIcon() {
  return (
    <svg
      width="17"
      height="21"
      viewBox="0 0 20 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[21px] w-[17px] shrink-0"
    >
      <path
        d="M1.13718 14.9893C1.13718 17.7747 4.05464 20.5431 10.0519 23.1803C16.0491 20.5431 18.9666 17.7747 18.9666 14.9893V2.94503C15.9468 2.10372 12.9321 1.6835 9.92078 1.6835C6.91902 1.6835 3.9919 2.10105 1.13718 2.93637V14.9893ZM0.350586 2.35183C3.45574 1.38136 6.64581 0.896118 9.92078 0.896118C13.1958 0.896118 16.4732 1.38136 19.7532 2.35183V14.9893C19.7532 18.2325 16.5194 21.249 10.0519 24.039C3.58435 21.249 0.350586 18.2325 0.350586 14.9893V2.35183ZM2.61975 4.32424C4.9986 3.58076 7.4425 3.20902 9.95145 3.20902C12.4604 3.20902 14.9713 3.58076 17.484 4.32424C17.484 8.31288 17.484 11.6713 17.484 14.3995C17.484 16.8841 15.0066 19.2825 10.0519 21.5948C5.09713 19.2825 2.61975 16.8841 2.61975 14.3995C2.61975 11.863 2.61975 8.50463 2.61975 4.32424ZM5.85673 13.2491C5.99069 14.3131 6.4018 15.1231 7.09007 15.6789C7.77834 16.2347 8.76454 16.5126 10.0487 16.5126C10.931 16.5126 11.6677 16.3969 12.259 16.1655C12.8503 15.9341 13.3076 15.5805 13.6309 15.1047C13.9543 14.6289 14.1159 14.1185 14.1159 13.5735C14.1159 12.9723 13.9808 12.4673 13.7106 12.0586C13.4404 11.6498 13.0662 11.3276 12.5881 11.0918C12.11 10.8561 11.3721 10.628 10.3744 10.4074C9.37659 10.1868 8.74838 9.97483 8.4897 9.77154C8.28645 9.6115 8.18483 9.41902 8.18483 9.1941C8.18483 8.94756 8.29338 8.75076 8.51049 8.6037C8.84769 8.37445 9.31423 8.25983 9.91012 8.25983C10.4875 8.25983 10.9206 8.36688 11.2093 8.58099C11.498 8.79509 11.6862 9.14652 11.774 9.63529L13.8249 9.55094C13.7926 8.67722 13.4542 7.97869 12.8098 7.45532C12.1655 6.93195 11.2058 6.67027 9.9309 6.67027C9.15025 6.67027 8.48393 6.78056 7.93192 7.00116C7.37992 7.22175 6.95727 7.5429 6.66394 7.96463C6.37062 8.38635 6.22396 8.83942 6.22396 9.32386C6.22396 10.0765 6.53575 10.7145 7.15936 11.2378C7.60281 11.6098 8.37421 11.9234 9.4736 12.1786C10.3282 12.3776 10.8755 12.516 11.1157 12.5938C11.4668 12.7106 11.7128 12.8479 11.8537 13.0058C11.9946 13.1637 12.065 13.3551 12.065 13.58C12.065 13.9303 11.8975 14.2364 11.5627 14.498C11.2278 14.7597 10.73 14.8906 10.0695 14.8906C9.44588 14.8906 8.95047 14.7435 8.58324 14.4494C8.21601 14.1553 7.97234 13.6946 7.85224 13.0674L5.85673 13.2491Z"
        fill="#A5A8AE"
      />
    </svg>
  );
}

function StatusCheckBadge() {
  return (
    <div className="flex h-full w-[28px] shrink-0 items-start justify-center bg-[#0D9450] pt-3 text-white">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 -960 960 960"
        fill="currentColor"
        className="h-[16px] w-[16px]"
      >
        <path d="m424-318 282-282-56-56-226 226-114-114-56 56 170 170ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z" />
      </svg>
    </div>
  );
}

function StatusBlockedBadge() {
  return (
    <div className="flex h-full w-[28px] shrink-0 items-start justify-center bg-[#DF4535] pt-3 text-white">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 -960 960 960"
        fill="currentColor"
        className="h-[16px] w-[16px]"
      >
        <path d="M480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q54 0 104-17.5t92-50.5L228-676q-33 42-50.5 92T160-480q0 134 93 227t227 93Zm252-124q33-42 50.5-92T800-480q0-134-93-227t-227-93q-54 0-104 17.5T284-732l448 448Z" />
      </svg>
    </div>
  );
}

function SmallGoldBadge() {
  return (
    <img
      src="/images/tier/gold.png"
      alt="Gold tier"
      className="inline-block h-[14px] w-[12px] shrink-0 object-contain"
    />
  );
}

export function SellerTierPageContent() {
  const [showSilverBanner, setShowSilverBanner] = useState(true);
  const [showDbdBanner, setShowDbdBanner] = useState(true);

  return (
    <div className="min-h-screen bg-white px-[32px] pt-[18px] pb-16 text-[#212121]">
      {/* Page Title Row */}
      <div className="flex flex-wrap items-center gap-4">
        <h1 className="text-[19px] font-medium leading-[26px] text-[#212121]">
          Seller Tier
        </h1>

        <div className="flex items-center gap-1.5 text-[13px] font-normal leading-[20px] text-[#666666]">
          <MiniShieldIcon />
          <span>Current Tier</span>
        </div>

        <button
          type="button"
          className="inline-flex h-[34px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-[#E5E9F2] bg-white px-3 text-[13px] font-semibold leading-[18.57px] text-[#2A55E5] transition hover:bg-[#F5F8FF]"
        >
          <span>Check Current Tier Score</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 -960 960 960"
            fill="currentColor"
            className="h-[16px] w-[16px]"
          >
            <path d="M530-481 353-658q-9-9-8.5-21t9.5-21q9-9 21.5-9t21.5 9l198 198q5 5 7 10t2 11q0 6-2 11t-7 10L396-261q-9 9-21 8.5t-21-9.5q-9-9-9-21.5t9-21.5l176-176Z" />
          </svg>
        </button>
      </div>

      {/* Evaluation Timeline & 4-Tier Stepper */}
      <div className="mt-5 flex flex-wrap items-start justify-between gap-8">
        {/* Left Evaluation Dates */}
        <div className="min-w-[300px]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center rounded-[4px] bg-[#F0F5FF] px-3 py-1 text-[13px] font-semibold leading-[18px] text-[#212121]">
              66 days
            </span>
            <span className="text-[12px] font-normal leading-[18px] text-[#666666]">
              left for evaluation
            </span>

            <div className="ml-2 flex items-center gap-1 text-[12px] leading-[18px] text-[#666666]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 -960 960 960"
                fill="#666666"
                className="h-[14px] w-[14px]"
              >
                <path d="M480-160q-134 0-227-93t-93-227q0-134 93-227t227-93q69 0 132 28.5T720-690v-110h80v280H520v-80h168q-32-56-87.5-88T480-720q-100 0-170 70t-70 170q0 100 70 170t170 70q77 0 139-44t87-116h84q-28 106-114 173t-196 67Z" />
              </svg>
              <span>Last refresh: 9 Dec &apos;26</span>
            </div>
          </div>

          <div className="mt-3.5 flex items-center gap-2 text-[11.5px] leading-[16px]">
            <span className="font-medium text-[#212121]">16 Nov &apos;26</span>
            <span className="h-[1px] w-[90px] bg-[#DCE2EC]" />
            <span className="h-[8px] w-[8px] rounded-full border border-[#8C99A5] bg-white" />
            <span className="h-[1px] w-[16px] bg-[#DCE2EC]" />
            <span className="font-medium text-[#212121]">15 Feb &apos;27</span>
            <span className="h-[1px] w-[18px] bg-[#DCE2EC]" />
            <span className="flex items-center gap-1 text-[#666666]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="13"
                height="13"
                viewBox="0 -960 960 960"
                fill="#666666"
                className="h-[13px] w-[13px]"
              >
                <path d="M480-280q17 0 28.5-11.5T520-320v-160q0-17-11.5-28.5T480-520q-17 0-28.5 11.5T440-480v160q0 17 11.5 28.5T480-280Zm0-320q17 0 28.5-11.5T520-640q0-17-11.5-28.5T480-680q-17 0-28.5 11.5T440-640q0 17 11.5 28.5T480-600Zm0 520q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z" />
              </svg>
              <span>1 Mar &apos;27</span>
              <span className="text-[#8C99A5]">(Tiering as performance)</span>
            </span>
          </div>
        </div>

        {/* Right 4-Tier Progress Track */}
        <div className="w-full max-w-[660px] flex-1">
          <div className="grid grid-cols-4 items-end">
            {/* Bronze */}
            <div className="flex flex-col items-center">
              <div className="mb-2 flex items-center gap-1.5">
                <img
                  src="/images/tier/bronze.png"
                  alt="Bronze Tier"
                  className="h-[22px] w-[18px] object-contain opacity-85"
                />
                <span className="text-[12px] font-normal text-[#666666]">
                  Bronze
                </span>
              </div>
              <div className="relative flex w-full items-center justify-center">
                <div className="h-[1px] w-full bg-transparent" />
                <span className="z-10 h-[10px] w-[10px] shrink-0 rounded-full border-[1.5px] border-[#C4CBD6] bg-white" />
                <div className="h-[1px] w-full bg-[#DCE2EC]" />
              </div>
            </div>

            {/* Silver (Active Trending Tier) */}
            <div className="flex flex-col items-center">
              <div className="mb-1.5 flex items-center gap-2">
                <img
                  src="/images/tier/silver.png"
                  alt="Silver Tier"
                  className="h-[34px] w-[28px] object-contain"
                />
                <div className="leading-tight">
                  <div className="text-[15px] font-semibold text-[#666666]">
                    Silver
                  </div>
                  <div className="text-[11px] font-normal text-[#666666]">
                    Trending Tier
                  </div>
                </div>
              </div>
              <div className="relative flex w-full items-center justify-center">
                <div className="h-[1px] w-full bg-[#DCE2EC]" />
                <span className="z-10 h-[10px] w-[10px] shrink-0 rounded-full border-[1.5px] border-[#9AA4B2] bg-white" />
                <div className="h-[1px] w-full bg-[#DCE2EC]" />
              </div>
              <div
                aria-hidden="true"
                className="mt-1.5 h-0 w-0 border-x-[6px] border-b-[7px] border-x-transparent border-b-[#EAECEF]"
              />
            </div>

            {/* Gold */}
            <div className="flex flex-col items-center">
              <div className="mb-2 flex items-center gap-1.5">
                <img
                  src="/images/tier/gold.png"
                  alt="Gold Tier"
                  className="h-[22px] w-[18px] object-contain"
                />
                <span className="text-[12px] font-normal text-[#666666]">
                  Gold
                </span>
              </div>
              <div className="relative flex w-full items-center justify-center">
                <div className="h-[1px] w-full bg-[#DCE2EC]" />
                <span className="z-10 h-[10px] w-[10px] shrink-0 rounded-full border-[1.5px] border-[#C4CBD6] bg-white" />
                <div className="h-[1px] w-full bg-[#DCE2EC]" />
              </div>
            </div>

            {/* Diamond */}
            <div className="flex flex-col items-center">
              <div className="mb-2 flex items-center gap-1.5">
                <img
                  src="/images/tier/diamond.png"
                  alt="Diamond Tier"
                  className="h-[22px] w-[18px] object-contain"
                />
                <span className="text-[12px] font-normal text-[#666666]">
                  Diamond
                </span>
              </div>
              <div className="relative flex w-full items-center justify-center">
                <div className="h-[1px] w-full bg-[#DCE2EC]" />
                <span className="z-10 h-[10px] w-[10px] shrink-0 rounded-full border-[1.5px] border-[#C4CBD6] bg-white" />
                <div className="h-[1px] w-full bg-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Info Banner 1: Shine Bright with Silver! */}
      {showSilverBanner && (
        <div className="mt-5 flex items-center justify-between gap-4 rounded-[12px] border border-[#EAECEF] bg-white px-4 py-3">
          <div className="flex items-center gap-2.5 text-[13px] leading-[20px]">
            <img
              src="/images/launch-icon.svg"
              alt=""
              className="h-[20px] w-[20px] shrink-0"
            />
            <p className="text-[#666666]">
              <span className="font-semibold text-[#212121]">
                Shine Bright with Silver!
              </span>{" "}
              As a new seller, enjoy the New Silver Tier benefits till{" "}
              <span className="font-semibold text-[#212121]">1st March.</span>{" "}
              After that, your actual tier and benefits will depend on
              performance
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowSilverBanner(false)}
            aria-label="Dismiss silver banner"
            className="shrink-0 cursor-pointer text-[#666666] hover:text-[#212121]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 -960 960 960"
              fill="currentColor"
            >
              <path d="M480-438 321-279q-9 9-21 9t-21-9q-9-9-9-21t9-21l159-159-159-158q-9-9-9-21t9-21q9-9 21-9t21 9l159 159 158-159q8-9 20.5-9t21.5 9q9 9 9 21t-9 21L521-480l159 159q9 9 9 21t-9 21q-9 9-21 9t-21-9L480-438Z" />
            </svg>
          </button>
        </div>
      )}

      {/* Benefits of Reaching Gold Tier Bar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#EAECEF] bg-white px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-[13px] font-normal text-[#3D464D]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 -960 960 960"
              fill="#666666"
              className="h-[18px] w-[18px] shrink-0"
            >
              <path d="M280-120v-80h160v-124q-49-11-87.5-41.5T296-442q-75-9-125.5-65.5T120-640v-40q0-33 23.5-56.5T200-760h80v-80h400v80h80q33 0 56.5 23.5T840-680v40q0 76-50.5 132.5T664-442q-18 46-56.5 76.5T520-324v124h160v80H280Zm0-408v-152h-80v40q0 38 22 68.5t58 43.5Zm200 128q50 0 85-35t35-85v-240H360v240q0 50 35 85t85 35Zm200-128q36-13 58-43.5t22-68.5v-40h-80v152Zm-200-52Z" />
            </svg>
            <span>Benefits of reaching Gold Tier:</span>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-[#EAECEF] px-3 py-1 text-[12px] text-[#3D464D]">
            <span className="font-semibold text-[#212121]">Fixed Fee:</span>
            <span className="text-[#666666]">Base Rate</span>
            <span className="text-[#8C99A5]">&rarr;</span>
            <SmallGoldBadge />
            <span className="font-medium text-[#212121]">Base Rate</span>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-[#EAECEF] px-3 py-1 text-[12px] text-[#3D464D]">
            <span className="font-semibold text-[#212121]">Payment Days:</span>
            <span className="text-[#666666]">10 days</span>
            <span className="text-[#8C99A5]">&rarr;</span>
            <SmallGoldBadge />
            <span className="font-medium text-[#212121]">3 days</span>
          </div>

          <div className="flex items-center gap-1.5 rounded-full border border-[#EAECEF] px-3 py-1 text-[12px] text-[#3D464D]">
            <span className="font-semibold text-[#212121]">
              Assured KAM Service:
            </span>
            <span className="text-[#666666]">No</span>
            <span className="text-[#8C99A5]">&rarr;</span>
            <SmallGoldBadge />
            <span className="font-medium text-[#212121]">Yes</span>
          </div>
        </div>

        <button
          type="button"
          className="h-[34px] cursor-pointer rounded-[8px] border border-[#EAECEF] bg-white px-3 text-[12.5px] font-semibold text-[#2A55E5] transition hover:bg-[#F5F8FF]"
        >
          See All Tier Criteria and Benefits
        </button>
      </div>

      {/* Info Banner 2: DBD breach notice */}
      {showDbdBanner && (
        <div className="mt-4 flex items-center justify-between gap-4 rounded-[12px] border border-[#EAECEF] bg-white px-4 py-2.5">
          <div className="flex items-center gap-2.5 text-[13px] leading-[20px]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 -960 960 960"
              fill="#2A55E5"
              className="h-[20px] w-[20px] shrink-0"
            >
              <path d="M480-280q17 0 28.5-11.5T520-320v-160q0-17-11.5-28.5T480-520q-17 0-28.5 11.5T440-480v160q0 17 11.5 28.5T480-280Zm0-320q17 0 28.5-11.5T520-640q0-17-11.5-28.5T480-680q-17 0-28.5 11.5T440-640q0 17 11.5 28.5T480-600Zm0 520q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z" />
            </svg>
            <p className="font-medium text-[#212121]">
              DBD breach % now counts breached shipments from this cycle
              onward. You&apos;ll be able to view it soon.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowDbdBanner(false)}
            aria-label="Dismiss DBD notice"
            className="shrink-0 cursor-pointer text-[#666666] hover:text-[#212121]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 -960 960 960"
              fill="currentColor"
            >
              <path d="M480-438 321-279q-9 9-21 9t-21-9q-9-9-9-21t9-21l159-159-159-158q-9-9-9-21t9-21q9-9 21-9t21 9l159 159 158-159q8-9 20.5-9t21.5 9q9 9 9 21t-9 21L521-480l159 159q9 9 9 21t-9 21q-9 9-21 9t-21-9L480-438Z" />
            </svg>
          </button>
        </div>
      )}

      {/* Three Performance Pillar Columns */}
      <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Column 1: Customer Experience */}
        <div>
          <div className="mb-3 flex items-center justify-center gap-2 text-[14px] font-medium text-[#3D464D]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 -960 960 960"
              fill="#666666"
              className="h-[18px] w-[18px]"
            >
              <path d="m354-287 126-76 126 77-33-144 111-96-146-13-58-136-58 135-146 13 111 97-33 143ZM233-120l65-281L80-590l288-25 112-265 112 265 288 25-218 189 65 281-247-149-247 149Zm247-350Z" />
            </svg>
            <span>Customer Experience</span>
          </div>

          {/* Product Quality Card */}
          <div className="flex overflow-hidden rounded-[12px] border border-[#EEEEEE] bg-white">
            <StatusBlockedBadge />

            <div className="flex-1 p-4">
              <div className="text-[13px] font-semibold leading-[18px] text-[#212121]">
                Product Quality
              </div>

              <div className="mt-3">
                <div className="mb-1.5 flex items-center">
                  <span className="rounded-[4px] bg-[#E8ECF2] px-2 py-0.5 text-[11px] font-semibold tabular-nums text-[#212121]">
                    0%
                  </span>
                </div>

                {/* Progress Track */}
                <div className="relative h-[4px] w-full rounded-full bg-[#EAECEF]">
                  <div className="h-full w-[4px] rounded-full bg-[#2A55E5]" />
                  <span
                    aria-hidden="true"
                    className="absolute left-[70%] top-1/2 h-[8px] w-[1.5px] -translate-y-1/2 bg-[#9AA4B2]"
                  />
                </div>

                <div className="relative mt-1 flex items-center justify-between text-[11px] text-[#666666]">
                  <span>0</span>
                  <span className="absolute left-[66%] flex items-center gap-0.5">
                    <span>70%</span>
                    <SmallGoldBadge />
                  </span>
                  <span>100</span>
                </div>
              </div>

              <button
                type="button"
                className="mt-6 h-[34px] cursor-pointer rounded-[8px] border border-[#E5E9F2] bg-white px-3.5 text-[12.5px] font-semibold text-[#2A55E5] transition hover:bg-[#F5F8FF]"
              >
                Check Product Quality
              </button>
            </div>
          </div>

          {/* Selection OR Speed RU Card */}
          <div className="mt-3 flex overflow-hidden rounded-[12px] border border-[#EEEEEE] bg-white">
            <StatusCheckBadge />

            <div className="flex flex-1 flex-wrap items-center justify-between gap-2 px-4 py-3 text-[13px]">
              <div className="flex items-center gap-2">
                <span className="text-[#666666]">Selection</span>
                <span className="rounded-[4px] bg-[#E3F1EA] px-2 py-0.5 text-[12px] font-semibold tabular-nums text-[#212121]">
                  0%
                </span>
              </div>

              <span className="text-[12px] font-medium text-[#666666]">OR</span>

              <div className="flex items-center gap-2">
                <span className="text-[#666666]">Speed RU</span>
                <span className="rounded-[4px] bg-[#E3F1EA] px-2 py-0.5 text-[12px] font-semibold tabular-nums text-[#212121]">
                  89%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Column 2: Service */}
        <div>
          <div className="mb-3 flex items-center justify-center gap-2 text-[14px] font-medium text-[#3D464D]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 -960 960 960"
              fill="#666666"
              className="h-[18px] w-[18px]"
            >
              <path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h168q13-36 43.5-58t68.5-22q38 0 68.5 22t43.5 58h168q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm0-80h560v-560H200v560Zm80-80h280v-80H280v80Zm0-160h400v-80H280v80Zm0-160h400v-80H280v80Zm200-190q13 0 21.5-8.5T510-820q0-13-8.5-21.5T480-850q-13 0-21.5 8.5T450-820q0 13 8.5 21.5T480-790Z" />
            </svg>
            <span>Service</span>
          </div>

          <div className="flex flex-col gap-2">
            {/* DBD Breaches */}
            <div className="flex h-[48px] overflow-hidden rounded-[12px] border border-[#EEEEEE] bg-white">
              <StatusCheckBadge />
              <div className="flex flex-1 items-center gap-2 px-4 text-[13px]">
                <span className="text-[#3D464D]">
                  DBD Breaches [Shipments]
                </span>
                <span className="rounded-[4px] bg-[#E3F1EA] px-2 py-0.5 text-[12px] font-semibold tabular-nums text-[#212121]">
                  0%
                </span>
              </div>
            </div>

            {/* Seller Cancellations */}
            <div className="flex h-[48px] overflow-hidden rounded-[12px] border border-[#EEEEEE] bg-white">
              <StatusCheckBadge />
              <div className="flex flex-1 items-center gap-2 px-4 text-[13px]">
                <span className="text-[#3D464D]">Seller Cancellations</span>
                <span className="rounded-[4px] bg-[#E3F1EA] px-2 py-0.5 text-[12px] font-semibold tabular-nums text-[#212121]">
                  0%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Column 3: Sales */}
        <div>
          <div className="mb-3 flex items-center justify-center gap-2 text-[14px] font-medium text-[#3D464D]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 -960 960 960"
              fill="#666666"
              className="h-[18px] w-[18px]"
            >
              <path d="M560-440q-50 0-85-35t-35-85q0-50 35-85t85-35q50 0 85 35t35 85q0 50-35 85t-85 35ZM280-320q-33 0-56.5-23.5T200-400v-320q0-33 23.5-56.5T280-800h560q33 0 56.5 23.5T920-720v320q0 33-23.5 56.5T840-320H280Zm80-80h400q0-33 23.5-56.5T840-480v-160q-33 0-56.5-23.5T760-720H360q0 33-23.5 56.5T280-640v160q33 0 56.5 23.5T360-400Zm440 240H120q-33 0-56.5-23.5T40-240v-440h80v440h680v80Z" />
            </svg>
            <span>Sales</span>
          </div>

          <div className="relative flex overflow-hidden rounded-[12px] border border-[#EEEEEE] bg-white">
            <StatusBlockedBadge />

            <div className="relative grid flex-1 grid-cols-2 divide-x divide-[#EEEEEE] p-4">
              <span className="absolute left-1/2 top-3 -translate-x-1/2 bg-white px-1 text-[12px] font-medium text-[#666666]">
                OR
              </span>

              {/* Units */}
              <div className="pr-4">
                <div className="text-[13px] font-semibold leading-[18px] text-[#212121]">
                  Units
                </div>

                <div className="mt-3">
                  <div className="mb-1.5 flex items-center">
                    <span className="rounded-[4px] bg-[#E8ECF2] px-2 py-0.5 text-[11px] font-semibold tabular-nums text-[#212121]">
                      9
                    </span>
                  </div>
                  <div className="relative h-[4px] w-full rounded-full bg-[#EAECEF]">
                    <div className="h-full w-[12%] rounded-full bg-[#2A55E5]" />
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[11px] text-[#666666]">
                    <span>0</span>
                    <span className="flex items-center gap-0.5">
                      <span>100</span>
                      <SmallGoldBadge />
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className="mt-6 h-[34px] cursor-pointer rounded-[8px] border border-[#E5E9F2] bg-white px-3.5 text-[12.5px] font-semibold text-[#2A55E5] transition hover:bg-[#F5F8FF]"
                >
                  Check Units
                </button>
              </div>

              {/* GMV */}
              <div className="pl-4">
                <div className="text-[13px] font-semibold leading-[18px] text-[#212121]">
                  GMV
                </div>

                <div className="mt-3">
                  <div className="mb-1.5 flex items-center">
                    <span className="rounded-[4px] bg-[#E8ECF2] px-2 py-0.5 text-[11px] font-semibold tabular-nums text-[#212121]">
                      ₹28.2K
                    </span>
                  </div>
                  <div className="relative h-[4px] w-full rounded-full bg-[#EAECEF]">
                    <div className="h-full w-[6%] rounded-full bg-[#2A55E5]" />
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[11px] text-[#666666]">
                    <span>0</span>
                    <span className="flex items-center gap-0.5">
                      <span>₹2Cr</span>
                      <SmallGoldBadge />
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className="mt-6 h-[34px] cursor-pointer rounded-[8px] border border-[#E5E9F2] bg-white px-3.5 text-[12.5px] font-semibold text-[#2A55E5] transition hover:bg-[#F5F8FF]"
                >
                  Check GMV
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
