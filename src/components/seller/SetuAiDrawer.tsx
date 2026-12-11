"use client";

import React, { useState } from "react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
}

const DEFAULT_PROMPTS = [
  "Which of my SKUs have grown the most this month?",
  "Which products get views but don't sell?",
  "Which keywords are missing from my top SKU?",
  "Show ad insights for my top 10 listings",
];

const EXTRA_PROMPTS = [
  "Show my key listings with stock issues",
  "Kaun se products mein return rate zyaada hai?",
];

export function SetuAiDrawer({
  onClose,
}: {
  onClose: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [showMoreQueries, setShowMoreQueries] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const visiblePrompts = showMoreQueries
    ? [...DEFAULT_PROMPTS, ...EXTRA_PROMPTS]
    : DEFAULT_PROMPTS;

  const handleSend = (promptText?: string) => {
    const query = (promptText ?? inputValue).trim();
    if (!query) return;

    const reply =
      query === "Deep Dive"
        ? "Top 3 rivals in ChildrensBooks price ₹790–₹980 vs your ₹3,316 ASP. Reviewing top-25 price bands and bundle SKUs can improve conversion."
        : `Here is a quick snapshot for "${query}": check Today's Sales and Traffic Report under Growth to inspect listing impressions, conversion rate, and price competitiveness.`;

    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-u`, role: "user", text: query },
      { id: `${Date.now()}-a`, role: "assistant", text: reply },
    ]);
    if (!promptText) {
      setInputValue("");
    }
  };

  return (
    <aside
      aria-label="Setu AI Assistant"
      className={`fixed bottom-0 right-0 top-[56px] z-40 shrink-0 bg-white p-[8px] transition-all duration-200 sm:sticky sm:top-[56px] sm:z-30 sm:h-[calc(100vh-56px)] ${
        expanded
          ? "w-full sm:w-[680px] xl:w-[820px]"
          : "w-full sm:w-[400px] lg:w-[430px] min-[1600px]:w-[560px]"
      }`}
    >
      <div className="flex h-full flex-col justify-between overflow-hidden rounded-[16px] border border-[#E5E5E5] bg-[#FAFAFA]">
        {/* Top Drawer Header */}
        <div className="relative flex h-[54px] shrink-0 items-center justify-between px-4">
          <div className="flex items-center gap-1.5">
            <img
              src="/images/setu/setu-badge.png"
              alt=""
              className="h-[26px] w-[26px] shrink-0 object-contain"
            />
            <span className="text-[13px] font-medium leading-[20px] text-[#212121]">
              Setu AI
            </span>
            <span className="inline-flex h-[16px] items-center rounded-[8px] bg-[#EEEEEE] px-[6px] text-[11px] font-medium leading-[16px] text-[#212121]">
              BETA
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* History Dropdown Trigger */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setHistoryOpen((prev) => !prev)}
                className="flex h-[32px] cursor-pointer items-center gap-1 rounded-[8px] px-2 text-[13px] font-semibold leading-[18.57px] text-[#212121] transition hover:bg-[#EFEFEF]"
              >
                <span>History</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 -960 960 960"
                  fill="currentColor"
                  className="h-[20px] w-[20px]"
                >
                  <path d="M464-376 306-533q-2-2-3.5-4.76-1.5-2.77-1.5-5.92 0-6.32 4.13-10.82 4.12-4.5 10.87-4.5h328q6.75 0 10.88 4.64 4.12 4.63 4.12 10.81 0 1.55-5 10.55L496-376q-3 3-7.06 5t-8.94 2q-4.87 0-8.94-2-4.06-2-7.06-5Z" />
                </svg>
              </button>

              {historyOpen && (
                <div className="absolute right-0 top-full z-20 mt-1 w-52 rounded-[10px] border border-[#EEEEEE] bg-white p-2 text-[12px] text-[#666666] shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
                  <div className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#8C99A5]">
                    Recent Sessions
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setHistoryOpen(false);
                      setMessages([]);
                    }}
                    className="mt-1 block w-full rounded-[6px] px-2 py-1.5 text-left text-[#212121] hover:bg-[#F5F7FA]"
                  >
                    Weekly competitive brief
                  </button>
                </div>
              )}
            </div>

            {/* New Chat (+) */}
            <button
              type="button"
              onClick={() => setMessages([])}
              aria-label="New Setu chat"
              className="flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-[8px] border-[1.5px] border-[#EEEEEE] bg-white text-[#2A55E5] transition hover:bg-[#F5F8FF]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 -960 960 960"
                fill="currentColor"
                className="h-[20px] w-[20px]"
              >
                <path d="M450-450H230q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h220v-220q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v220h220q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H510v220q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-220Z" />
              </svg>
            </button>

            {/* Fullscreen Toggle */}
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-label={expanded ? "Restore drawer size" : "Expand Setu AI"}
              className="flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-[8px] border-[1.5px] border-[#EEEEEE] bg-white text-[#212121] transition hover:bg-[#F5F7FA]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 -960 960 960"
                fill="currentColor"
                className="h-[20px] w-[20px]"
              >
                <path d="M180-180h103q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H150q-12.75 0-21.37-8.63Q120-137.25 120-150v-133q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v103Zm600 0v-103q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v133q0 12.75-8.62 21.37Q822.75-120 810-120H677q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h103ZM180-780v103q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-133q0-12.75 8.63-21.38Q137.25-840 150-840h133q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H180Zm600 0H677q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h133q12.75 0 21.38 8.62Q840-822.75 840-810v133q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-103Z" />
              </svg>
            </button>

            {/* Close Drawer */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Setu AI"
              className="flex h-[24px] w-[24px] cursor-pointer items-center justify-center rounded-[8px] text-[#212121] transition hover:bg-[#EFEFEF]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 -960 960 960"
                fill="currentColor"
                className="h-[20px] w-[20px]"
              >
                <path d="M480-438 321-279q-9 9-21 9t-21-9q-9-9-9-21t9-21l159-159-159-158q-9-9-9-21t9-21q9-9 21-9t21 9l159 159 158-159q8-9 20.5-9t21.5 9q9 9 9 21t-9 21L521-480l159 159q9 9 9 21t-9 21q-9 9-21 9t-21-9L480-438Z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex flex-1 flex-col justify-between overflow-y-auto px-4 pt-6 pb-2">
          {/* Weekly Competitive Brief Card + Floating 3D Setu Robot */}
          <div className="relative rounded-[16px] bg-[#F0F5FF] p-4">
            <img
              src="/images/setu/robot.png"
              alt="Setu AI Assistant Mascot"
              className="pointer-events-none absolute -top-[35px] right-0 h-[75px] w-[73px] object-contain"
            />

            <span className="inline-flex h-[24px] items-center rounded-[8px] bg-[#5482FF] px-2.5 text-[13px] font-semibold leading-[20px] text-white">
              Weekly competitive brief
            </span>

            <div className="mt-2 pr-8 text-[13px] font-semibold leading-[20px] text-[#212121]">
              You&apos;re outside the top 25 in ChildrensBooks, top rivals are 24 spots ahead
            </div>

            <p className="mt-1.5 text-[11px] font-normal leading-[16px] text-[#666666]">
              SPD Eduventures, OSWAAL BOOKS and Arihant Publications lead sales units in
              ChildrensBooks while pricing over 70% below your Rs 3,316 ASP. Focus on closing the
              massive price gap.
            </p>

            <button
              type="button"
              onClick={() => handleSend("Deep Dive")}
              className="mt-2 inline-flex cursor-pointer items-center gap-0.5 text-[13px] font-semibold leading-[18.57px] text-[#2A55E5] hover:underline"
            >
              <span>Deep Dive</span>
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

          {/* Conversation Messages (shown when user interacts) */}
          {messages.length > 0 && (
            <div className="my-4 flex flex-col gap-2.5">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`max-w-[88%] rounded-[12px] px-3 py-2 text-[12.5px] leading-[18px] ${
                    m.role === "user"
                      ? "self-end bg-[#2A55E5] text-white"
                      : "self-start border border-[#EEEEEE] bg-white text-[#212121]"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
          )}

          {/* Bottom Suggested Prompts */}
          <div className="mt-8 pb-2">
            <h2 className="text-[15px] font-medium leading-[24px] text-[#212121]">
              How can I help you today?
            </h2>

            <div className="mt-3 flex flex-col items-start gap-[8px]">
              {visiblePrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  className="flex min-h-[37px] max-w-full cursor-pointer items-center gap-2 rounded-[12px] border border-[#EEEEEE] bg-white px-2.5 py-1.5 text-left text-[13px] font-normal leading-[20px] text-[#212121] transition hover:border-[#D5E1F8] hover:bg-[#F7FAFF]"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 -960 960 960"
                    fill="#2A55E5"
                    className="h-[20px] w-[20px] shrink-0"
                  >
                    <path d="M544-142q-9-9-9-21t9-21l141-141H260q-24.75 0-42.37-17.63Q200-360.25 200-385v-385q0-12.75 8.68-21.38 8.67-8.62 21.5-8.62 12.82 0 21.32 8.62 8.5 8.63 8.5 21.38v385h426L546-525q-9-9-9-21.5t8.61-21.5q9.39-9 21.39-9.5t21 8.5l191 191q5 5 7 10.13 2 5.14 2 11 0 5.87-2 10.87-2 5-7 10L587-142q-9.07 9-21.53 9-12.47 0-21.47-9Z" />
                  </svg>
                  <span>{prompt}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowMoreQueries((prev) => !prev)}
              className="mt-3 cursor-pointer text-[13px] font-semibold leading-[20px] text-[#2A55E5] hover:underline"
            >
              {showMoreQueries ? "See fewer queries" : "See more queries"}
            </button>
          </div>
        </div>

        {/* Bottom Input Area */}
        <div className="shrink-0 px-4 pt-2 pb-2.5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex h-[55px] items-center gap-2 rounded-[16px] border-[1.5px] border-[#EEEEEE] bg-white px-3.5 focus-within:border-[#2A55E5]"
          >
            <textarea
              rows={1}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Type here..."
              aria-label="Ask Setu AI"
              className="h-[22px] w-full resize-none bg-transparent text-[13px] font-normal leading-[20px] text-[#212121] placeholder-[#9E9E9E] outline-none"
            />

            <button
              type="submit"
              aria-label={inputValue.trim() ? "Send message" : "Voice input"}
              style={{
                backgroundImage:
                  "conic-gradient(from 188deg, rgb(143, 120, 255) 36deg, rgb(51, 58, 255) 140deg, rgb(255, 84, 149) 292deg, rgb(143, 120, 255) 350deg)",
              }}
              className="flex h-[36px] w-[36px] shrink-0 cursor-pointer items-center justify-center rounded-[8px] text-white shadow-sm transition hover:opacity-95"
            >
              {inputValue.trim() ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 -960 960 960"
                  fill="currentColor"
                  className="h-[18px] w-[18px]"
                >
                  <path d="M120-160v-640l760 320-760 320Zm80-120 474-200-474-200v140l240 60-240 60v140Zm0 0v-400 400Z" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                  className="h-[20px] w-[20px]"
                >
                  <path
                    d="M10.0007 11.5882C9.30886 11.5882 8.73012 11.3414 8.26454 10.8479C7.79896 10.3544 7.56617 9.75516 7.56617 9.05013V3.87986C7.56617 3.21611 7.80294 2.64799 8.2765 2.17551C8.75005 1.70303 9.32509 1.4668 10.0016 1.4668C10.6781 1.4668 11.2546 1.70303 11.7311 2.17551C12.2075 2.64799 12.4457 3.21611 12.4457 3.87986V9.05013C12.4457 9.75516 12.2112 10.3544 11.7422 10.8479C11.2731 11.3414 10.6926 11.5882 10.0007 11.5882ZM9.24552 17.2757V15.1734C7.82584 15.0206 6.60089 14.451 5.57069 13.4646C4.54049 12.4782 3.93723 11.2651 3.76091 9.82551C3.72528 9.61559 3.77891 9.43388 3.92181 9.28038C4.0647 9.12688 4.24541 9.05013 4.46394 9.05013C4.68245 9.05013 4.86644 9.12637 5.01589 9.27886C5.16535 9.43133 5.26182 9.61747 5.30531 9.83728C5.49553 10.9858 6.04021 11.9197 6.93933 12.6389C7.83846 13.3581 8.85613 13.7177 9.99235 13.7177C11.1539 13.7177 12.1805 13.3581 13.0721 12.6389C13.9637 11.9197 14.5085 10.9858 14.7066 9.83728C14.7422 9.61747 14.836 9.43133 14.9879 9.27886C15.1398 9.12637 15.3244 9.05013 15.5418 9.05013C15.7591 9.05013 15.9367 9.12885 16.0744 9.28628C16.212 9.44369 16.267 9.62736 16.2392 9.83728C16.055 11.2552 15.4533 12.4608 14.434 13.4542C13.4146 14.4475 12.1882 15.0206 10.7546 15.1734V17.2757C10.7546 17.4928 10.6822 17.6748 10.5373 17.8217C10.3925 17.9686 10.213 18.042 9.99889 18.042C9.78477 18.042 9.60568 17.9686 9.46162 17.8217C9.31755 17.6748 9.24552 17.4928 9.24552 17.2757ZM10.0013 9.93782C10.2316 9.93782 10.4196 9.85084 10.5652 9.67688C10.7108 9.50292 10.7836 9.294 10.7836 9.05013V3.8814C10.7836 3.67096 10.7068 3.49097 10.5533 3.34144C10.3998 3.19193 10.2154 3.11717 10.0001 3.11717C9.78474 3.11717 9.60033 3.19193 9.44681 3.34144C9.2933 3.49097 9.21654 3.67096 9.21654 3.8814V9.05013C9.21654 9.294 9.28976 9.50292 9.43619 9.67688C9.5826 9.85084 9.77098 9.93782 10.0013 9.93782Z"
                    fill="currentColor"
                  />
                </svg>
              )}
            </button>
          </form>

          <p className="mt-2 text-center text-[11px] font-medium leading-[16px] text-[#666666]">
            Setu is an AI and it can make mistakes.
          </p>
        </div>
      </div>
    </aside>
  );
}
