"use client";

import React, { useState } from "react";

interface NotificationItem {
  id: string;
  type: "resolved" | "attention";
  title: string;
  body: string;
  hasShowMore?: boolean;
  time: string;
  unread: boolean;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "n1",
    type: "resolved",
    title: "Incident Resolved",
    body: "Your incident(IN26120712051760425323) has been resolved. Please click here to give your feedback.",
    time: "8:57 pm",
    unread: false,
  },
  {
    id: "n2",
    type: "attention",
    title: "Incident needs your attention",
    body: "Additional details required for Incident (IN26121014421440570664). Please click here to provide us t",
    hasShowMore: true,
    time: "3:48 pm",
    unread: true,
  },
  {
    id: "n3",
    type: "resolved",
    title: "Incident Resolved",
    body: "Your incident(IN26120416331378588787) has been resolved. Please click here to give your feedback.",
    time: "Dec 10",
    unread: false,
  },
  {
    id: "n4",
    type: "attention",
    title: "Incident needs your attention",
    body: "Additional details required for Incident (IN26120415463184870939). Please click here to provide us t",
    hasShowMore: true,
    time: "Dec 9",
    unread: false,
  },
  {
    id: "n5",
    type: "attention",
    title: "Incident needs your attention",
    body: "Additional details required for Incident (IN26120916482303337909). Please click here to provide us t",
    hasShowMore: true,
    time: "Dec 9",
    unread: false,
  },
  {
    id: "n6",
    type: "resolved",
    title: "Incident Resolved",
    body: "Your incident(IN26120818051964688322) has been resolved. Please click here to give your feedback.",
    time: "Dec 8",
    unread: false,
  },
];

function IncidentResolvedBadge() {
  return (
    <div className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full bg-[#DF4535] text-white">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        viewBox="0 -960 960 960"
        fill="currentColor"
        className="h-[18px] w-[18px]"
      >
        <path d="M480-280q17 0 28.5-11.5T520-320q0-17-11.5-28.5T480-360q-17 0-28.5 11.5T440-320q0 17 11.5 28.5T480-280Zm-40-160h80v-240h-80v240Z" />
      </svg>
    </div>
  );
}

function AttentionBellBadge() {
  return (
    <div className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full bg-[#5CA9E6] text-white">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="17"
        height="17"
        viewBox="0 -960 960 960"
        fill="currentColor"
        className="h-[17px] w-[17px]"
      >
        <path d="M190-200q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h50v-304q0-84 49.5-150.5T420-798v-22q0-25 17.5-42.5T480-880q25 0 42.5 17.5T540-820v22q81 17 130.5 83.5T720-564v304h50q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H190Zm290 120q-33 0-56.5-23.5T400-160h160q0 33-23.5 56.5T480-80Z" />
      </svg>
    </div>
  );
}

export function NotificationsPopover({
  onClose,
}: {
  onClose: () => void;
}) {
  const [items, setItems] = useState(INITIAL_NOTIFICATIONS);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const markAllRead = () => {
    setItems((prev) => prev.map((it) => ({ ...it, unread: false })));
  };

  return (
    <div
      role="dialog"
      aria-label="Recent Notifications"
      className="absolute right-[-74px] top-[calc(100%+8px)] z-50 w-[372px] max-w-[calc(100vw-24px)] overflow-hidden rounded-[6px] border border-[#E5E9F2] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#EAECEF] px-4 py-3">
        <span className="text-[14px] font-medium leading-[20px] text-[#3D464D]">
          Recent Notifications
        </span>
        <button
          type="button"
          onClick={markAllRead}
          className="cursor-pointer text-[12px] font-medium leading-[16px] text-[#2A55E5] hover:underline"
        >
          Mark All as Read
        </button>
      </div>

      {/* Scrollable List */}
      <div className="max-h-[420px] divide-y divide-[#EAECEF] overflow-y-auto">
        {items.map((item) => {
          const isExpanded = !!expandedIds[item.id];
          return (
            <div
              key={item.id}
              onClick={() =>
                setItems((prev) =>
                  prev.map((p) => (p.id === item.id ? { ...p, unread: false } : p))
                )
              }
              className={`flex cursor-pointer items-start gap-3 px-4 py-3 transition ${
                item.unread
                  ? "bg-[#EDF4FC] hover:bg-[#E4EFFB]"
                  : "bg-white hover:bg-[#F9FAFC]"
              }`}
            >
              <div className="pt-1">
                {item.type === "resolved" ? (
                  <IncidentResolvedBadge />
                ) : (
                  <AttentionBellBadge />
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[13px] font-medium leading-[18px] text-[#212121]">
                    {item.title}
                  </span>
                  <span className="shrink-0 text-[11px] font-normal leading-[16px] text-[#8C99A5]">
                    {item.time}
                  </span>
                </div>

                <p className="mt-0.5 text-[11.5px] font-normal leading-[16px] text-[#666666]">
                  {isExpanded
                    ? `${item.body}he requested details within 48 hours to avoid auto-closure.`
                    : item.body}
                  {item.hasShowMore && !isExpanded && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedIds((prev) => ({ ...prev, [item.id]: true }));
                      }}
                      className="ml-0.5 cursor-pointer font-medium text-[#2A55E5] hover:underline"
                    >
                      ...show more
                    </button>
                  )}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="border-t border-[#EAECEF] bg-white py-2.5 text-center">
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer text-[11.5px] font-semibold tracking-wide text-[#2A55E5] hover:underline"
        >
          ALL NOTIFICATIONS
        </button>
      </div>
    </div>
  );
}
