"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

const SEARCH_TERMS = [
  "FSN",
  "LID",
  "New Customer",
  "Profit and Loss Report",
];

const WHATS_NEW_SLIDES = [
  {
    subtitle: "Your own online store, absolutely free.",
    cta: "Set Up Now",
    image: "/images/my-store-banner.png",
  },
  {
    subtitle: "Grow faster with automated Smart Pricing.",
    cta: "Try Now",
    image: "/images/my-store-banner.png",
  },
  {
    subtitle: "Track festive demand spikes in real time.",
    cta: "View Insights",
    image: "/images/my-store-banner.png",
  },
];

const PROMO_BANNERS = [
  {
    src: "/images/banner-seller-benefits.png",
    alt: "Flipkart Seller Benefits",
  },
  {
    src: "/images/banner-zobrx.png",
    alt: "Zobrx Back-office on Autopilot",
  },
  {
    src: "/images/banner-slide-3.jpg",
    alt: "Flipkart Business Loan",
  },
];

function SearchIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      className="mr-2.5 h-[18px] w-[18px] shrink-0"
    >
      <circle
        cx="10.5"
        cy="10.5"
        r="6.25"
        stroke="#2A54E4"
        strokeWidth="1.9"
      />
      <path
        d="M15.2 15.2L20 20"
        stroke="#2A54E4"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TrendingUpIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 -960 960 960"
      fill="#212121"
      className="h-[20px] w-[20px]"
    >
      <path d="M102-252q-9-9-9-21.5t9-21.5l228-227q16.934-17 41.967-17Q397-539 414-522l125 125 241-241h-97q-12.75 0-21.375-8.675-8.625-8.676-8.625-21.5 0-12.825 8.625-21.325T683-698h167q12.75 0 21.375 8.625T880-668v167q0 12-8.272 21t-20.5 9Q839-471 830-480q-9-9-9-21v-93L580-354q-16.934 17-41.967 17Q513-337 496-354L371-478 145-252q-9 9-21.5 9t-21.5-9Z" />
    </svg>
  );
}

function ChevronRightBlueIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 -960 960 960"
      fill="#2A55E5"
      className="h-[18px] w-[18px]"
    >
      <path d="M530-481 353-658q-9-9-8.5-21t9.5-21q9-9 21.5-9t21.5 9l198 198q5 5 7 10t2 11q0 6-2 11t-7 10L396-261q-9 9-21 8.5t-21-9.5q-9-9-9-21.5t9-21.5l176-176Z" />
    </svg>
  );
}

function SelectionInsightsBanner() {
  return (
    <div className="relative mt-3 flex-1 w-full overflow-hidden rounded-[8px] border-b-[4px] border-[#93000A] bg-gradient-to-br from-[#0A47A9] via-[#0B57D0] to-[#083B8E] px-3.5 py-3 text-white">
      <svg
        viewBox="0 0 260 32"
        className="pointer-events-none absolute left-0 top-0 w-full"
        fill="none"
      >
        <path d="M0 4Q65 18 130 4Q195 18 260 4" stroke="#FFE500" strokeWidth="1" opacity="0.55" />
        <circle cx="42" cy="14" r="3" fill="#F97316" />
        <circle cx="94" cy="18" r="3.5" fill="#FFE500" />
        <circle cx="166" cy="18" r="3" fill="#F97316" />
        <circle cx="220" cy="13" r="3.5" fill="#FFE500" />
        <circle cx="65" cy="9" r="1.2" fill="#FFE500" opacity="0.8" />
        <circle cx="195" cy="10" r="1.2" fill="#FFE500" opacity="0.8" />
      </svg>

      <div className="relative z-10 flex h-full items-center gap-3 pt-2">
        <div className="flex w-[84px] shrink-0 flex-col items-center justify-center rounded-[8px] bg-[#072B6B]/60 px-1.5 py-2 text-center shadow-inner">
          <span className="text-[11px] font-extrabold leading-none tracking-tight text-[#FFE500]">
            BIG
          </span>
          <span className="text-[12.5px] font-black leading-none tracking-tight text-white">
            BANG
          </span>
          <span className="mt-0.5 rounded-[4px] bg-[#DC2626] px-1.5 py-0.5 text-[9.5px] font-extrabold tracking-wide text-[#FFE500]">
            DIWALI
          </span>
        </div>

        <div className="flex flex-1 flex-col items-start">
          <div className="text-[14px] font-bold leading-[1.15] text-[#FFE500]">
            Diwali searches
            <br />
            are rising
          </div>
          <p className="mt-1 text-[10.5px] leading-[1.3] text-white/95">
            Find what&apos;s trending.
            <br />
            List it before the rush
          </p>
          <button
            type="button"
            className="mt-2 inline-flex h-[28px] items-center gap-1 rounded-[10px] bg-[#FFD000] px-[12px] py-[4px] text-[13px] font-semibold leading-[20px] text-[#1A1A1A] shadow-sm transition hover:bg-[#FFE500]"
          >
            <span>Explore Trends</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.3} />
          </button>
        </div>
      </div>
    </div>
  );
}

export function HomePageContent() {
  const [searchValue, setSearchValue] = useState("");
  const [carouselPage, setCarouselPage] = useState<0 | 1>(0);
  const [carouselOffset, setCarouselOffset] = useState(0);
  const [whatsNewIndex, setWhatsNewIndex] = useState(0);
  const [promoSlide, setPromoSlide] = useState(0);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setPromoSlide((prev) => (prev + 1) % PROMO_BANNERS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const updateOffset = () => {
      if (carouselPage === 0) {
        setCarouselOffset(0);
        return;
      }
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;
      const maxShift = Math.max(0, track.scrollWidth - viewport.clientWidth);
      setCarouselOffset(maxShift);
    };

    updateOffset();
    window.addEventListener("resize", updateOffset);
    return () => window.removeEventListener("resize", updateOffset);
  }, [carouselPage]);

  const currentWhatsNew = WHATS_NEW_SLIDES[whatsNewIndex];

  return (
    <div className="relative pb-10">
      {/* Top Hero Band (gradient wash ending midway behind KPI cards) */}
      <div className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[170px] bg-gradient-to-b from-[#EAEFFC] to-[#EFF4FD]" />

        <div className="relative z-10 mx-auto flex w-full flex-col items-center px-8 pt-[26px]">
          <h2 className="text-[19px] font-medium leading-[20.9px] text-[#212121]">
            Search Anything
          </h2>

          {/* Search Bar (width: min(640px, 60vw), height: 48px, border-radius: 16px) */}
          <div className="relative mt-[18px] flex h-[48px] w-[min(640px,60vw)] max-w-full items-center rounded-[16px] border border-[#E2E8F0] bg-white px-4 shadow-[0_2px_8px_rgba(0,0,0,0.04)] focus-within:border-[#2A55E5]">
            <SearchIcon />

            <div className="relative flex h-full flex-1 items-center overflow-hidden">
              {searchValue === "" && (
                <div className="pointer-events-none absolute inset-0 flex items-center text-[13px] font-normal leading-[18.57px] text-[#666666]">
                  <span className="mr-1.5">Search</span>
                  <div className="h-[19px] overflow-hidden">
                    <div className="animate-search-ticker flex flex-col">
                      {SEARCH_TERMS.map((term) => (
                        <span key={term} className="h-[19px] leading-[19px] text-[#666666]">
                          {term}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <input
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                aria-label="Search Anything"
                className="relative z-10 h-full w-full bg-transparent text-[13px] font-normal leading-[18.57px] text-[#333333] outline-none"
              />
            </div>
          </div>

          {/* 3 KPI Summary Cards (860px wide, 402/278/149 proportion, 16px gap) */}
          <div className="mt-[18px] grid w-full max-w-[860px] grid-cols-1 gap-4 md:grid-cols-[402fr_278fr_149fr]">
            {/* KPI Card 1 */}
            <div className="grid min-h-[96px] grid-cols-3 gap-4 rounded-[12px] border border-[#E5E9F2] bg-white px-5 py-3.5 shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
              <div className="min-w-0 flex flex-col justify-between">
                <div>
                  <div className="whitespace-nowrap text-[11px] font-normal leading-[16px] text-[#666666]">
                    Impressions: 08 Dec
                  </div>
                  <div className="mt-1.5 text-[20px] font-semibold leading-tight tabular-nums text-[#212121]">
                    7.3K
                  </div>
                </div>
                <div className="mt-2 whitespace-nowrap text-[11px] font-normal leading-[16px]">
                  <span className="text-[#666666]">07 Dec: </span>
                  <span className="text-[#212121]">7.5K</span>
                </div>
              </div>

              <div className="min-w-0 flex flex-col justify-between">
                <div>
                  <div className="whitespace-nowrap text-[11px] font-normal leading-[16px] text-[#666666]">
                    Today&apos;s Units
                  </div>
                  <div className="mt-1.5 text-[20px] font-semibold leading-tight tabular-nums text-[#212121]">
                    0
                  </div>
                </div>
                <div className="mt-2 whitespace-nowrap text-[11px] font-normal leading-[16px]">
                  <span className="text-[#666666]">Yesterday&apos;s total: </span>
                  <span className="text-[#212121]">0</span>
                </div>
              </div>

              <div className="min-w-0 flex flex-col justify-between">
                <div>
                  <div className="whitespace-nowrap text-[11px] font-normal leading-[16px] text-[#666666]">
                    Today&apos;s Sales
                  </div>
                  <div className="mt-1.5 text-[20px] font-semibold leading-tight tabular-nums text-[#212121]">
                    ₹0
                  </div>
                </div>
                <div className="mt-2 whitespace-nowrap text-[11px] font-normal leading-[16px]">
                  <span className="text-[#666666]">Yesterday&apos;s total: </span>
                  <span className="text-[#212121]">₹0</span>
                </div>
              </div>
            </div>

            {/* KPI Card 2 */}
            <div className="grid min-h-[96px] grid-cols-2 gap-4 rounded-[12px] border border-[#E5E9F2] bg-white px-5 py-3.5 shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
              <div className="min-w-0 flex flex-col justify-between">
                <div>
                  <div className="whitespace-nowrap text-[11px] font-normal leading-[16px] text-[#666666]">
                    New Orders
                  </div>
                  <div className="mt-1.5 text-[20px] font-semibold leading-tight tabular-nums text-[#212121]">
                    0
                  </div>
                </div>
                <div className="mt-2 whitespace-nowrap text-[11px] font-normal leading-[16px]">
                  <span className="text-[#666666]">Pending RTD: </span>
                  <span className="text-[#212121]">1</span>
                </div>
              </div>

              <div className="min-w-0 flex flex-col justify-between">
                <div>
                  <div className="whitespace-nowrap text-[11px] font-normal leading-[16px] text-[#666666]">
                    Today&apos;s Returns
                  </div>
                  <div className="mt-1.5 text-[20px] font-semibold leading-tight tabular-nums text-[#212121]">
                    0
                  </div>
                </div>
                <div className="mt-2 whitespace-nowrap text-[11px] font-normal leading-[16px]">
                  <span className="text-[#666666]">Handed over: </span>
                  <span className="text-[#212121]">0</span>
                </div>
              </div>
            </div>

            {/* KPI Card 3 */}
            <div className="min-w-0 flex min-h-[96px] flex-col justify-between rounded-[12px] border border-[#E5E9F2] bg-white px-5 py-3.5 shadow-[0_1px_4px_rgba(0,0,0,0.03)]">
              <div>
                <div className="whitespace-nowrap text-[11px] font-normal leading-[16px] text-[#666666]">
                  Upcoming Payment
                </div>
                <div className="mt-1.5 text-[20px] font-semibold leading-tight tabular-nums text-[#212121]">
                  ₹0
                </div>
              </div>
              <div className="mt-2 whitespace-nowrap text-[11px] font-normal leading-[16px]">
                <span className="text-[#666666]">Due </span>
                <span className="relative inline-block text-[#212121] underline decoration-[#212121] underline-offset-2">
                  Today
                  <span className="absolute -right-2 -top-0.5 h-[6px] w-[6px] rounded-full bg-[#C70055]" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Feature Cards Carousel Container (32px outer margin, 308x238 equal cards, 16px gap) */}
      <section className="mt-[28px] w-full px-8">
        <div className="relative rounded-[16px] bg-[#F0F4FC] px-4 pt-4 pb-3.5">
          <div ref={viewportRef} className="overflow-hidden">
            <div
              ref={trackRef}
              className="flex gap-4 transition-transform duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)]"
              style={{
                transform: `translateX(-${carouselOffset}px)`,
              }}
            >
              {/* Card 1: What's New */}
              <div className="flex h-[238px] w-[332px] shrink-0 flex-col rounded-[12px] border border-[#E5E9F2] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src="/images/launch-icon.svg"
                      alt=""
                      className="h-[24px] w-[24px] shrink-0"
                    />
                    <h3 className="text-[14px] font-semibold text-[#212121]">
                      What&apos;s New
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5 text-[12px] text-[#212121]">
                    <button
                      type="button"
                      onClick={() =>
                        setWhatsNewIndex((i) =>
                          i === 0 ? WHATS_NEW_SLIDES.length - 1 : i - 1
                        )
                      }
                      aria-label="Previous What's New"
                      className="flex h-5 w-5 items-center justify-center rounded-full text-[#9CA3AF] hover:bg-[#F3F4F6] hover:text-[#212121]"
                    >
                      <svg width="5" height="10" viewBox="0 0 5 10" fill="none">
                        <path d="M4.5 1.25L0.75 5L4.5 8.75" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <span className="tabular-nums font-medium">
                      {whatsNewIndex + 1} / {WHATS_NEW_SLIDES.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setWhatsNewIndex((i) => (i + 1) % WHATS_NEW_SLIDES.length)
                      }
                      aria-label="Next What's New"
                      className="flex h-5 w-5 items-center justify-center rounded-full bg-[#EBF2FF] text-[#0066CC] hover:bg-[#DBEAFE]"
                    >
                      <svg width="5" height="10" viewBox="0 0 5 10" fill="none">
                        <path d="M0.5 1.25L4.25 5L0.5 8.75" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                </div>

                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <p className="text-[13px] font-normal leading-[18px] text-[#333333]">
                    {currentWhatsNew.subtitle}
                  </p>
                  <button
                    type="button"
                    className="h-[36px] shrink-0 rounded-[8px] border border-[#E0E0E0] bg-white px-[16px] py-[8px] text-[13px] font-semibold leading-[20px] text-[#0066CC] transition hover:bg-[#F8FAFC]"
                  >
                    {currentWhatsNew.cta}
                  </button>
                </div>

                <img
                  src={currentWhatsNew.image}
                  alt={currentWhatsNew.subtitle}
                  className="mt-3 h-[112px] w-full rounded-[8px] object-fill"
                />
              </div>

              {/* Card 2: Traffic Report */}
              <div className="flex h-[238px] w-[342px] shrink-0 flex-col rounded-[12px] border border-[#E5E9F2] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
                <div className="flex items-center gap-2">
                  <TrendingUpIcon />
                  <h3 className="text-[14px] font-semibold text-[#212121]">
                    Traffic Report
                  </h3>
                </div>

                <div className="mt-3 flex flex-1 gap-3 overflow-hidden">
                  {/* Left NXT Insights + exact 3D seller image */}
                  <div className="flex h-full w-[127px] shrink-0 flex-col items-center justify-between overflow-hidden rounded-[8px] bg-gradient-to-b from-[#EEF4FF] to-[#DFEAFF] pt-2.5">
                    <img
                      src="/images/nxt-insights-logo.svg"
                      alt="NXT Insights logo"
                      className="h-[20px] w-[99px] object-contain"
                    />
                    <img
                      src="/images/traffic-report-person.png"
                      alt="Traffic Report"
                      className="h-[136px] w-[127px] object-contain object-bottom"
                    />
                  </div>

                  {/* Right copy + Explore Now */}
                  <div className="flex flex-1 flex-col justify-between py-0.5">
                    <div>
                      <p className="text-[13px] font-semibold leading-[20px] text-[#212121]">
                        Top sellers check Traffic Report every week
                      </p>
                      <p className="mt-1 text-[13px] font-normal leading-[20px] text-[#666666]">
                        See what&apos;s working, catch drops early, and know
                        exactly which listings to fix.
                      </p>
                    </div>

                    <button
                      type="button"
                      className="inline-flex h-[36px] w-fit items-center gap-1 rounded-[8px] border border-[#E0E0E0] bg-white px-[12px] py-[8px] text-[13px] font-semibold leading-[18.57px] text-[#2A55E5] transition hover:bg-[#F8FAFC]"
                    >
                      <span>Explore Now</span>
                      <ChevronRightBlueIcon />
                    </button>
                  </div>
                </div>
              </div>

              {/* Card 3: Critical Account Actions */}
              <div className="flex h-[238px] w-[308px] shrink-0 flex-col rounded-[12px] border border-[#E5E9F2] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
                <div className="flex items-center gap-2">
                  <img
                    src="/images/warning-icon.svg"
                    alt="account-actions-icon"
                    className="h-[24px] w-[24px] shrink-0"
                  />
                  <h3 className="text-[14px] font-semibold text-[#212121]">
                    Critical Account Actions
                  </h3>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2.5 rounded-[8px] bg-[#FDF0F0] px-3 py-2.5">
                  <p className="text-[12.5px] font-normal leading-[18px] text-[#212121]">
                    5/5 GSTIN not enabled for E-invoicing. Enable e-Invoicing to
                    Unlock Business Sales
                  </p>
                  <button
                    type="button"
                    className="shrink-0 text-[12px] font-semibold text-[#0066CC] hover:underline"
                  >
                    Onboard now
                  </button>
                </div>
              </div>

              {/* Card 4: Offers */}
              <div className="flex h-[238px] w-[308px] shrink-0 flex-col rounded-[12px] border border-[#E5E9F2] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
                <div className="flex items-center gap-2">
                  <img
                    src="/images/offers-icon.svg"
                    alt=""
                    className="h-[16px] w-[11px] shrink-0"
                  />
                  <h3 className="text-[14px] font-semibold text-[#212121]">
                    Offers
                  </h3>
                </div>

                <div className="mt-3.5 flex flex-1 flex-col justify-between gap-2">
                  {[
                    "Recommended Offers",
                    "Festive Bonanza",
                    "Festive Mahotsav 2026",
                  ].map((offer) => (
                    <button
                      key={offer}
                      type="button"
                      className="flex flex-1 items-center justify-between rounded-[8px] bg-[#F3F6FB] px-3.5 py-2.5 text-left text-[13px] font-normal leading-[18px] text-[#212121] transition hover:bg-[#E8EFFA]"
                    >
                      <span>{offer}</span>
                      <img
                        src="/images/right-arrow-icon.svg"
                        alt=""
                        className="h-[9px] w-[5px] shrink-0"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Card 5: Selection Insights */}
              <div className="flex h-[238px] w-[308px] shrink-0 flex-col rounded-[12px] border border-[#E5E9F2] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
                <div className="flex items-center gap-2">
                  <img
                    src="/images/selection-insights-icon.svg"
                    alt="new-selection-insights-icon"
                    className="h-[23px] w-[20px] shrink-0"
                  />
                  <h3 className="text-[14px] font-semibold text-[#212121]">
                    Selection Insights
                  </h3>
                </div>

                <SelectionInsightsBanner />
              </div>
            </div>
          </div>

          {/* Floating Right / Left Carousel Arrow Buttons with exact blue-arrow-icon.svg */}
          {carouselPage === 0 && (
            <button
              type="button"
              onClick={() => setCarouselPage(1)}
              aria-label="Scroll cards right"
              className="absolute right-2 top-[116px] z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E9F2] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.12)] transition hover:bg-[#F8FAFF]"
            >
              <img
                src="/images/blue-arrow-icon.svg"
                alt=""
                className="h-[18px] w-[23px]"
              />
            </button>
          )}

          {carouselPage === 1 && (
            <button
              type="button"
              onClick={() => setCarouselPage(0)}
              aria-label="Scroll cards left"
              className="absolute left-2 top-[116px] z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E9F2] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.12)] transition hover:bg-[#F8FAFF]"
            >
              <img
                src="/images/blue-arrow-icon.svg"
                alt=""
                className="h-[18px] w-[23px] rotate-180"
              />
            </button>
          )}

          {/* Bottom Scrollbar Track (matching 120px track + 77px indicator in homepage.htm) */}
          <div className="mt-3 flex items-center justify-center">
            <div
              onClick={() => setCarouselPage((p) => (p === 0 ? 1 : 0))}
              className="relative h-[4px] w-[120px] cursor-pointer rounded-full bg-[#E2E8F0]"
            >
              <div
                className="absolute top-0 h-[4px] w-[77px] rounded-full bg-[#2A55E5] transition-all duration-[220ms] ease-[cubic-bezier(0.2,0,0,1)]"
                style={{ left: carouselPage === 0 ? "0px" : "43px" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Rotating Promotional Banner (exact 1220x200 Flipkart banners + 3 indicator buttons) */}
      <section className="mt-4 w-full px-8">
        <div className="overflow-hidden rounded-[12px]">
          <div
            className="flex transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)]"
            style={{ transform: `translateX(-${promoSlide * 100}%)` }}
          >
            {PROMO_BANNERS.map((banner, idx) => (
              <div key={banner.alt} className="w-full shrink-0">
                <img
                  src={banner.src}
                  alt={banner.alt}
                  onClick={() =>
                    setPromoSlide((idx + 1) % PROMO_BANNERS.length)
                  }
                  className="h-[200px] w-full cursor-pointer rounded-[12px] object-fill"
                />
              </div>
            ))}
          </div>
        </div>

        {/* 3 Indicator Buttons below the bottom banner */}
        <div className="mt-4 flex items-center justify-center gap-4">
          {PROMO_BANNERS.map((banner, idx) => {
            const isActive = promoSlide === idx;
            return (
              <button
                key={banner.alt}
                type="button"
                onClick={() => setPromoSlide(idx)}
                aria-label={`Show banner ${idx + 1}: ${banner.alt}`}
                aria-pressed={isActive}
                className="flex h-5 w-5 cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2A55E5]"
              >
                <span
                  className={`block h-[9px] w-[9px] rounded-full transition-colors duration-150 ${
                    isActive
                      ? "bg-[#2A55E5]"
                      : "border border-[#D5DBE3] bg-[#F1F3F6] hover:bg-[#DCE2EA]"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
