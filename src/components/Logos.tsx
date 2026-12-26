import React from 'react';

/** Logos sit on a plain tile so the official artwork reads the same in light and dark. */
const tile = 'flex h-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-line shadow-sm';

export const NarrowGaugeRestaurantLogo: React.FC = () => (
  <span className={`${tile} w-28 bg-[#1b1a19]`}>
    <img
      src="/logos/narrow-gauge-train.jpg"
      alt="Narrow Gauge Restaurant logo"
      width={150}
      height={150}
      className="h-full w-full object-cover"
    />
  </span>
);

export const NGCattersLogo: React.FC = () => (
  <span className={`${tile} w-16 bg-white`}>
    <img src="/logos/ng-caterers.jpg" alt="NG Caterers logo" width={150} height={150} className="h-full w-full object-contain" />
  </span>
);

export const UknowCafeLogo: React.FC = () => (
  <span role="img" aria-label="Uknow Café logo" className={`${tile} bg-[#FFF8EE] px-3`}>
    <span className="flex items-end" aria-hidden="true">
      <span className="mr-1 flex flex-col items-center">
        <span className="mb-0.5 flex items-center gap-0.5">
          <span className="h-1.5 w-0.5 -rotate-[20deg] rounded-full bg-[#C87A38]" />
          <span className="h-2 w-0.5 rounded-full bg-[#C87A38]" />
          <span className="h-1.5 w-0.5 rotate-[20deg] rounded-full bg-[#C87A38]" />
        </span>
        <span className="text-[9px] font-medium leading-none text-[#7D4F27]">Café</span>
      </span>
      <span className="text-3xl font-black leading-none tracking-tight text-[#D06927]">U</span>
      <span className="text-3xl font-bold leading-none tracking-tight text-[#4A2E1B]">kn</span>
      <svg className="mx-0.5 h-7 w-7" viewBox="0 0 100 100" fill="none">
        <circle cx="45" cy="50" r="38" stroke="#4A2E1B" strokeWidth="9" fill="#2E1B10" />
        <path d="M78 40 C95 40, 95 60, 78 60" stroke="#4A2E1B" strokeWidth="8" strokeLinecap="round" />
        <circle cx="45" cy="50" r="30" fill="#693B1E" />
        <path d="M45 70 C45 70, 32 55, 45 42 C45 42, 30 35, 45 28 C45 28, 58 35, 45 42 C58 55, 45 70, 45 70 Z" fill="#F7EDE2" />
        <path d="M45 26 L45 72" stroke="#693B1E" strokeWidth="2" strokeLinecap="round" />
        <circle cx="39" cy="46" r="3" fill="#F7EDE2" />
        <circle cx="51" cy="46" r="3" fill="#F7EDE2" />
        <circle cx="40" cy="56" r="3" fill="#F7EDE2" />
        <circle cx="50" cy="56" r="3" fill="#F7EDE2" />
      </svg>
      <span className="text-3xl font-bold leading-none tracking-tight text-[#4A2E1B]">w</span>
    </span>
  </span>
);

export const ParentBrandLogo: React.FC = () => (
  <span className="flex items-center gap-2.5">
    <span
      aria-hidden="true"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand font-display text-base font-extrabold text-white"
    >
      NG
    </span>
    <span className="whitespace-nowrap font-display text-lg font-extrabold tracking-tight sm:text-xl">Narrow Gauge</span>
  </span>
);
