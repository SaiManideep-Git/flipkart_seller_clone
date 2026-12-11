"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SetuAiDrawer } from "./SetuAiDrawer";
import { NotificationsPopover } from "./NotificationsPopover";

export type NavKey =
  | "home"
  | "listings"
  | "inventory"
  | "orders"
  | "payments"
  | "growth"
  | "ads"
  | "reports"
  | "partner-services";

interface NavItem {
  key: NavKey;
  label: string;
  href: string;
  pathD: string;
  twoLine?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  {
    key: "home",
    label: "Home",
    href: "/",
    pathD:
      "M220-180h150v-220q0-12.75 8.63-21.38Q387.25-430 400-430h160q12.75 0 21.38 8.62Q590-412.75 590-400v220h150v-390L480-765 220-570v390Zm-60 0v-390q0-14.25 6.38-27 6.37-12.75 17.62-21l260-195q15.68-12 35.84-12Q500-825 516-813l260 195q11.25 8.25 17.63 21 6.37 12.75 6.37 27v390q0 24.75-17.62 42.37Q764.75-120 740-120H560q-12.75 0-21.37-8.63Q530-137.25 530-150v-220H430v220q0 12.75-8.62 21.37Q412.75-120 400-120H220q-24.75 0-42.37-17.63Q160-155.25 160-180Zm320-293Z",
  },
  {
    key: "listings",
    label: "Listings",
    href: "/listings",
    pathD:
      "M407-198q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h403q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H407Zm0-252q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h403q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H407Zm0-253q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h403q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H407ZM189-161q-28.05 0-48.02-19Q121-199 121-227.5t19.5-48q19.5-19.5 48-19.5t47.5 19.98q19 19.97 19 48.02 0 27.23-19.39 46.61Q216.23-161 189-161Zm0-252q-28.05 0-48.02-19.68Q121-452.36 121-480t19.98-47.32Q160.95-547 189-547q27.23 0 46.61 19.68Q255-507.64 255-480t-19.39 47.32Q216.23-413 189-413Zm-1-253q-27.64 0-47.32-19.68T121-733q0-27.64 19.68-47.32T188-800q27.64 0 47.32 19.68T255-733q0 27.64-19.68 47.32T188-666Z",
  },
  {
    key: "inventory",
    label: "Inventory",
    href: "/inventory",
    pathD:
      "M140-120q-24.75 0-42.37-17.63Q80-155.25 80-180v-600q0-24.75 17.63-42.38Q115.25-840 140-840h270q24.75 0 42.38 17.62Q470-804.75 470-780v105h350q24.75 0 42.38 17.62Q880-639.75 880-615v435q0 24.75-17.62 42.37Q844.75-120 820-120H140Zm0-60h270v-105H140v105Zm0-165h270v-105H140v105Zm0-165h270v-105H140v105Zm0-165h270v-105H140v105Zm330 495h350v-435H470v435Zm110-270q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h105q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H580Zm0 165q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h105q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H580Z",
  },
  {
    key: "orders",
    label: "Orders",
    href: "/orders",
    pathD:
      "M450-154v-309L180-619v309l270 156Zm60 0 270-156v-310L510-463v309Zm-60 69L150-258q-14-8-22-22t-8-30v-340q0-16 8-30t22-22l300-173q14-8 30-8t30 8l300 173q14 8 22 22t8 30v340q0 16-8 30t-22 22L510-85q-14 8-30 8t-30-8Zm194-525 102-59-266-154-102 59 266 154Zm-164 96 104-61-267-154-104 60 267 155Z",
  },
  {
    key: "payments",
    label: "Payments",
    href: "/payments",
    pathD:
      "M880-740v520q0 24-18 42t-42 18H140q-24 0-42-18t-18-42v-520q0-24 18-42t42-18h680q24 0 42 18t18 42ZM140-631h680v-109H140v109Zm0 129v282h680v-282H140Zm0 282v-520 520Z",
  },
  {
    key: "growth",
    label: "Growth",
    href: "/growth",
    pathD:
      "M318-477v-193q0-18.75 13.18-31.88 13.17-13.12 32-13.12Q382-715 395-701.88q13 13.13 13 31.88v193q0 18.75-13.18 31.87-13.17 13.13-32 13.13Q344-432 331-445.13q-13-13.12-13-31.87Zm194 39v-397q0-18.75 13.18-31.88 13.17-13.12 32-13.12Q576-880 589-866.88q13 13.13 13 31.88v397q0 22.5-13.82 33.75t-31 11.25Q540-393 526-404.25T512-438ZM124-338v-166q0-18.75 13.18-31.88 13.17-13.12 32-13.12Q188-549 201-535.88q13 13.13 13 31.88v166q0 22.5-13.82 33.75t-31 11.25Q152-293 138-304.25T124-338Zm68.63 220q-19.63 0-27.13-19t6.5-33l174-174q8-8 20-8.5t21 7.5l128 113 262-262h-58q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h131q12.75 0 21.38 8.62Q880-536.75 880-524v130q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-58L537-169q-8 8-20 8.5t-21-7.5L368-280 215-127q-5 5-10.66 7-5.67 2-11.71 2Z",
  },
  {
    key: "ads",
    label: "Ads",
    href: "/ads",
    pathD:
      "M850-450h-90q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h90q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5ZM677-274q8-10 19.83-12 11.82-2 22.17 6l73 54q10 8 12 19.83 2 11.82-6 22.17-8 10-19.83 12-11.82 2-22.17-6l-73-54q-10-8-12-19.83-2-11.82 6-22.17Zm115-460-70 53q-10.35 8-22.17 6Q688-677 680-687q-8-10-6-22t12-20l70-53q10.35-8 22.17-6Q790-786 798-776q8 10 6 22t-12 20ZM210-360h-70q-24.75 0-42.37-17.63Q80-395.25 80-420v-120q0-24.75 17.63-42.38Q115.25-600 140-600h180l155-93q15-9 30-.06 15 8.93 15 26.06v374q0 17.13-15 26.06-15 8.94-30-.06l-155-93h-50v130q0 12.75-8.68 21.37-8.67 8.63-21.5 8.63-12.82 0-21.32-8.63-8.5-8.62-8.5-21.37v-130Zm250 14v-268l-124 74H140v120h196l124 74Zm100 0v-268q27 24 43.5 58.5T620-480q0 41-16.5 75.5T560-346ZM300-480Z",
  },
  {
    key: "reports",
    label: "Reports",
    href: "/reports",
    pathD:
      "M180-120q-24.75 0-42.37-17.63Q120-155.25 120-180v-600q0-24.75 17.63-42.38Q155.25-840 180-840h205q5-35 32-57.5t63-22.5q36 0 63 22.5t32 57.5h205q24.75 0 42.38 17.62Q840-804.75 840-780v600q0 24.75-17.62 42.37Q804.75-120 780-120H180Zm0-60h600v-600H180v600Zm130-100h213q12.75 0 21.38-8.68 8.62-8.67 8.62-21.5 0-12.82-8.62-21.32-8.63-8.5-21.38-8.5H310q-12.75 0-21.37 8.68-8.63 8.67-8.63 21.5 0 12.82 8.63 21.32 8.62 8.5 21.37 8.5Zm0-170h340q12.75 0 21.38-8.68 8.62-8.67 8.62-21.5 0-12.82-8.62-21.32-8.63-8.5-21.38-8.5H310q-12.75 0-21.37 8.68-8.63 8.67-8.63 21.5 0 12.82 8.63 21.32 8.62 8.5 21.37 8.5Zm0-170h340q12.75 0 21.38-8.68 8.62-8.67 8.62-21.5 0-12.82-8.62-21.32-8.63-8.5-21.38-8.5H310q-12.75 0-21.37 8.68-8.63 8.67-8.63 21.5 0 12.82 8.63 21.32 8.62 8.5 21.37 8.5Zm170-177q14 0 24.5-10.5T515-832q0-14-10.5-24.5T480-867q-14 0-24.5 10.5T445-832q0 14 10.5 24.5T480-797ZM180-180v-600 600Z",
  },
  {
    key: "partner-services",
    label: "Partner Services",
    href: "/partner-services",
    twoLine: true,
    pathD:
      "m459-650-83-84q-9-9-9-21t9-21l83-84q9-9 21-9t21 9l84 84q9 9 9 21t-9 21l-84 84q-9 9-21 9t-21-9ZM70-160q-13 0-21.5-8.5T40-190v-130q0-29 20.5-49.5T110-390h141q17 0 32.5 8.5T310-358q29 42 74 65t96 23q51 0 96-23t75-65q11-15 26-23.5t32-8.5h141q29 0 49.5 20.5T920-320v130q0 13-8.5 21.5T890-160H690q-13 0-21.5-8.5T660-190v-89q-36 33-82.5 51T480-210q-51 0-97-18t-83-51v89q0 13-8.5 21.5T270-160H70Zm90-300q-45 0-77.5-32.5T50-570q0-46 32.5-78t77.5-32q46 0 78 32t32 78q0 45-32 77.5T160-460Zm640 0q-45 0-77.5-32.5T690-570q0-46 32.5-78t77.5-32q46 0 78 32t32 78q0 45-32 77.5T800-460Z",
  },
];

function BellIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 -960 960 960"
      fill="currentColor"
      className="h-[20px] w-[20px] text-[#212121]"
    >
      <path d="M190-200q-12.75 0-21.37-8.68-8.63-8.67-8.63-21.5 0-12.82 8.63-21.32 8.62-8.5 21.37-8.5h50v-304q0-84 49.5-150.5T420-798v-22q0-25 17.5-42.5T480-880q25 0 42.5 17.5T540-820v22q81 17 130.5 83.5T720-564v304h50q12.75 0 21.38 8.68 8.62 8.67 8.62 21.5 0 12.82-8.62 21.32-8.63 8.5-21.38 8.5H190Zm290-302Zm0 422q-33 0-56.5-23.5T400-160h160q0 33-23.5 56.5T480-80ZM300-260h360v-304q0-75-52.5-127.5T480-744q-75 0-127.5 52.5T300-564v304Z" />
    </svg>
  );
}

function ShieldSIcon() {
  return (
    <svg
      width="20"
      height="25"
      viewBox="0 0 20 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[25px] w-[20px]"
    >
      <path
        d="M1.13718 14.9893C1.13718 17.7747 4.05464 20.5431 10.0519 23.1803C16.0491 20.5431 18.9666 17.7747 18.9666 14.9893V2.94503C15.9468 2.10372 12.9321 1.6835 9.92078 1.6835C6.91902 1.6835 3.9919 2.10105 1.13718 2.93637V14.9893ZM0.350586 2.35183C3.45574 1.38136 6.64581 0.896118 9.92078 0.896118C13.1958 0.896118 16.4732 1.38136 19.7532 2.35183V14.9893C19.7532 18.2325 16.5194 21.249 10.0519 24.039C3.58435 21.249 0.350586 18.2325 0.350586 14.9893V2.35183ZM2.61975 4.32424C4.9986 3.58076 7.4425 3.20902 9.95145 3.20902C12.4604 3.20902 14.9713 3.58076 17.484 4.32424C17.484 8.31288 17.484 11.6713 17.484 14.3995C17.484 16.8841 15.0066 19.2825 10.0519 21.5948C5.09713 19.2825 2.61975 16.8841 2.61975 14.3995C2.61975 11.863 2.61975 8.50463 2.61975 4.32424ZM5.85673 13.2491C5.99069 14.3131 6.4018 15.1231 7.09007 15.6789C7.77834 16.2347 8.76454 16.5126 10.0487 16.5126C10.931 16.5126 11.6677 16.3969 12.259 16.1655C12.8503 15.9341 13.3076 15.5805 13.6309 15.1047C13.9543 14.6289 14.1159 14.1185 14.1159 13.5735C14.1159 12.9723 13.9808 12.4673 13.7106 12.0586C13.4404 11.6498 13.0662 11.3276 12.5881 11.0918C12.11 10.8561 11.3721 10.628 10.3744 10.4074C9.37659 10.1868 8.74838 9.97483 8.4897 9.77154C8.28645 9.6115 8.18483 9.41902 8.18483 9.1941C8.18483 8.94756 8.29338 8.75076 8.51049 8.6037C8.84769 8.37445 9.31423 8.25983 9.91012 8.25983C10.4875 8.25983 10.9206 8.36688 11.2093 8.58099C11.498 8.79509 11.6862 9.14652 11.774 9.63529L13.8249 9.55094C13.7926 8.67722 13.4542 7.97869 12.8098 7.45532C12.1655 6.93195 11.2058 6.67027 9.9309 6.67027C9.15025 6.67027 8.48393 6.78056 7.93192 7.00116C7.37992 7.22175 6.95727 7.5429 6.66394 7.96463C6.37062 8.38635 6.22396 8.83942 6.22396 9.32386C6.22396 10.0765 6.53575 10.7145 7.15936 11.2378C7.60281 11.6098 8.37421 11.9234 9.4736 12.1786C10.3282 12.3776 10.8755 12.516 11.1157 12.5938C11.4668 12.7106 11.7128 12.8479 11.8537 13.0058C11.9946 13.1637 12.065 13.3551 12.065 13.58C12.065 13.9303 11.8975 14.2364 11.5627 14.498C11.2278 14.7597 10.73 14.8906 10.0695 14.8906C9.44588 14.8906 8.95047 14.7435 8.58324 14.4494C8.21601 14.1553 7.97234 13.6946 7.85224 13.0674L5.85673 13.2491Z"
        fill="#B6B6BB"
      />
      <path
        d="M0.810284 15.0658C0.810284 17.9355 3.81562 20.7878 9.9935 23.5049C16.1714 20.7878 19.1767 17.9355 19.1767 15.0658V2.65647C16.066 1.78967 12.9605 1.35672 9.85846 1.35672C6.76628 1.35672 3.75099 1.78691 0.810284 2.64755V15.0658ZM0 2.0453C3.19868 1.04541 6.48484 0.545471 9.85846 0.545471C13.2321 0.545471 16.6083 1.04541 19.987 2.0453V15.0658C19.987 18.4072 16.6558 21.5151 9.99351 24.3896C3.33117 21.5151 0 18.4072 0 15.0658V2.0453ZM1.66601 3.3475C4.33144 2.51431 7.06976 2.09772 9.88097 2.09772C12.6922 2.09772 15.5055 2.51431 18.321 3.3475C18.321 7.81741 18.321 11.5811 18.321 14.6384C18.321 17.4228 15.5452 20.1106 9.99351 22.702C4.44184 20.1106 1.66601 17.4228 1.66601 14.6384C1.66601 11.7959 1.66601 8.03229 1.66601 3.3475ZM5.26685 13.3646C5.41798 14.5632 5.88181 15.4755 6.65833 16.1016C7.43486 16.7277 8.54752 17.0408 9.99634 17.0408C10.9918 17.0408 11.823 16.9104 12.4901 16.6498C13.1572 16.3891 13.6731 15.9908 14.0379 15.4548C14.4027 14.9189 14.5851 14.3439 14.5851 13.73C14.5851 13.0528 14.4327 12.4839 14.1278 12.0235C13.8229 11.563 13.4008 11.2001 12.8614 10.9345C12.322 10.669 11.4895 10.412 10.3638 10.1635C9.23805 9.91498 8.52929 9.67624 8.23744 9.44724C8.00813 9.26696 7.89347 9.05014 7.89347 8.79678C7.89347 8.51905 8.01594 8.29736 8.26089 8.1317C8.64134 7.87347 9.1677 7.74435 9.83999 7.74435C10.4914 7.74435 10.98 7.86494 11.3057 8.10612C11.6315 8.3473 11.8438 8.74318 11.9429 9.29376L14.2568 9.19875C14.2203 8.21453 13.8386 7.42765 13.1115 6.8381C12.3845 6.24854 11.3018 5.95377 9.86344 5.95377C8.98269 5.95377 8.23093 6.07801 7.60814 6.3265C6.98536 6.57499 6.5085 6.93676 6.17757 7.41182C5.84663 7.88687 5.68117 8.39724 5.68117 8.94295C5.68117 9.79074 6.03294 10.5094 6.73651 11.099C7.23682 11.518 8.10714 11.8712 9.3475 12.1587C10.3116 12.3828 10.9292 12.5387 11.2002 12.6264C11.5963 12.758 11.8738 12.9127 12.0328 13.0905C12.1917 13.2684 12.2712 13.484 12.2712 13.7373C12.2712 14.132 12.0823 14.4767 11.7044 14.7715C11.3266 15.0663 10.765 15.2136 10.0198 15.2136C9.31623 15.2136 8.75729 15.048 8.34297 14.7167C7.92865 14.3853 7.65374 13.8664 7.51824 13.16L5.26685 13.3646Z"
        fill="#B6B6BB"
      />
    </svg>
  );
}

function ExpandMoreIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 -960 960 960"
      fill="currentColor"
      className="h-[20px] w-[20px] text-[#212121]"
    >
      <path d="M480-357q-6 0-11-2t-10-7L261-564q-9-9-9-21t9-21q9-9 21.5-9t21.5 9l176 176 176-176q9-9 21-9t21 9q9 9 9 21.5t-9 21.5L501-366q-5 5-10 7t-11 2Z" />
    </svg>
  );
}

export function SellerShell({
  activeNav = "home",
  showHeaderSearch = false,
  children,
}: {
  activeNav?: NavKey;
  showHeaderSearch?: boolean;
  children: React.ReactNode;
}) {
  const [accountOpen, setAccountOpen] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);
  const [setuOpen, setSetuOpen] = useState(false);
  const actionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePointerDown = (e: MouseEvent) => {
      if (
        actionsRef.current &&
        !actionsRef.current.contains(e.target as Node)
      ) {
        setAccountOpen(false);
        setBellOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#212121]">
      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 flex h-[56px] w-full items-center justify-between border-b border-[#EAECEF] bg-white px-5">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center select-none">
            <img
              src="/images/flipkart-seller-hub-logo.png"
              alt="brand-logo"
              className="h-[40px] w-[136px] object-contain"
            />
          </Link>

          {showHeaderSearch && (
            <div className="hidden h-[36px] w-[290px] items-center rounded-[8px] border border-[#E5E7EB] bg-[#F5F7FA] px-3 md:flex lg:ml-[188px]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                className="mr-2 h-[17px] w-[17px] shrink-0"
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
              <input
                type="text"
                placeholder="Search FSN"
                aria-label="Search FSN"
                className="w-full bg-transparent text-[13px] text-[#333333] placeholder-[#666666] outline-none"
              />
            </div>
          )}
        </div>

        <div ref={actionsRef} className="flex items-center gap-3">
          {/* Ask Setu AI exact pill (collapses to 38x38 icon button when drawer is open) */}
          <button
            type="button"
            onClick={() => {
              setSetuOpen((prev) => !prev);
              setBellOpen(false);
              setAccountOpen(false);
            }}
            aria-label="Ask Setu AI"
            aria-expanded={setuOpen}
            className={
              setuOpen
                ? "flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-[12px] border border-[#A8A0FF] bg-[#F4F2FF] transition"
                : "flex h-[32px] cursor-pointer items-center gap-1.5 rounded-[24px] border border-[#E4DDFF] bg-[#F4F2FF] pl-[3px] pr-[12px] transition hover:border-[#CFC1FF]"
            }
          >
            <img
              src="/images/setu-ai-logo.png"
              alt="Setu Logo"
              className={
                setuOpen
                  ? "h-[32px] w-[32px] shrink-0 object-contain"
                  : "h-[30px] w-[30px] shrink-0 object-contain"
              }
            />
            {!setuOpen && (
              <span className="whitespace-nowrap text-[13px] font-semibold leading-[20px] text-[#212121]">
                Ask Setu AI
              </span>
            )}
          </button>

          {/* Notification Bell + Popover */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setBellOpen((prev) => !prev);
                setAccountOpen(false);
              }}
              aria-label="Notifications"
              aria-expanded={bellOpen}
              className={`flex h-[36px] w-[44px] cursor-pointer items-center justify-center rounded-[8px] px-[12px] py-[8px] transition ${
                bellOpen ? "bg-[#F0F4FF]" : "hover:bg-[#F5F7FA]"
              }`}
            >
              <BellIcon />
            </button>

            {bellOpen && (
              <NotificationsPopover onClose={() => setBellOpen(false)} />
            )}
          </div>

          {/* Shield S -> Seller Tier Page */}
          <Link
            href="/seller-tier"
            aria-label="Seller Tier"
            title="Seller Tier"
            className="flex h-[36px] w-[36px] items-center justify-center rounded-[8px] transition hover:bg-[#F5F7FA]"
          >
            <ShieldSIcon />
          </Link>

          {/* Account Menu (testsellersupport) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setAccountOpen((prev) => !prev);
                setBellOpen(false);
              }}
              aria-expanded={accountOpen}
              className={`flex h-[40px] cursor-pointer items-center gap-1 rounded-[8px] px-[12px] py-[8px] text-[13px] font-semibold leading-[18.57px] text-[#212121] transition ${
                accountOpen
                  ? "border-[1.5px] border-[#3D464D] bg-white"
                  : "border-[1.5px] border-transparent hover:bg-[#F5F7FA]"
              }`}
            >
              <span>testsellersupport</span>
              <ExpandMoreIcon />
            </button>

            {accountOpen && (
              <div className="absolute right-0 top-[calc(100%+4px)] z-50 w-[224px] rounded-[12px] border border-[#EAECEF] bg-white py-2 shadow-[0_6px_20px_rgba(0,0,0,0.12)]">
                {["Profile", "Buyer Questions", "Download Seller App", "Log Out"].map(
                  (label) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setAccountOpen(false)}
                      className="block w-full cursor-pointer px-4 py-2.5 text-left text-[13px] font-normal leading-[20px] text-[#212121] transition hover:bg-[#F5F7FA]"
                    >
                      {label}
                    </button>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Body with Fixed Left Navigation Rail + Main Workspace */}
      <div className="flex min-h-[calc(100vh-56px)]">
        <aside className="sticky top-[56px] z-30 hidden h-[calc(100vh-56px)] w-[67px] shrink-0 flex-col items-center border-r border-[#EEEEEE] bg-white pt-1 sm:flex">
          <nav className="flex w-full flex-col items-center">
            {NAV_ITEMS.map((item) => {
              const isActive = item.key === activeNav;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className="group flex h-[62px] w-[67px] flex-col items-center justify-center px-[4px] py-[8px] text-center"
                >
                  <span
                    className={`flex h-[30px] w-[36px] items-center justify-center rounded-[8px] transition ${
                      isActive
                        ? "bg-[#EBF0FF] text-[#2A55E5]"
                        : "text-[#333333] group-hover:bg-[#F5F7FA]"
                    }`}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 -960 960 960"
                      fill="currentColor"
                      className="h-[20px] w-[20px]"
                    >
                      <path d={item.pathD} />
                    </svg>
                  </span>
                  <span
                    className={`mt-0.5 text-[11px] leading-[1.2] ${
                      isActive
                        ? "font-medium text-[#2A55E5]"
                        : "font-normal text-[#333333]"
                    }`}
                  >
                    {item.twoLine ? (
                      <>
                        Partner
                        <br />
                        Services
                      </>
                    ) : (
                      item.label
                    )}
                  </span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Workspace */}
        <main className="min-w-0 flex-1 bg-white">{children}</main>

        {/* Setu AI Right Drawer */}
        {setuOpen && <SetuAiDrawer onClose={() => setSetuOpen(false)} />}
      </div>

      {/* Floating Help Pill (hidden when Setu drawer is open) */}
      {!setuOpen && (
        <button
          type="button"
          className="fixed bottom-4 right-5 z-50 flex h-[40px] w-[86px] items-center justify-center gap-1.5 rounded-[150px] bg-[#3D464D] pl-[16px] pr-[12px] shadow-[0_4px_12px_rgba(0,0,0,0.2)] transition hover:bg-[#2F373D]"
        >
          <span className="text-[15px] font-medium leading-[24px] text-white">
            Help
          </span>
          <img
            src="/images/help-question-icon.svg"
            alt=""
            className="h-[20px] w-[20px] shrink-0"
          />
        </button>
      )}
    </div>
  );
}
