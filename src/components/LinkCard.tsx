"use client";

import type { LinkItem } from "@/data/profile";

export default function LinkCard({ id, title, url }: LinkItem) {
  const recordClick = () => {
    // 페이지를 벗어나도 요청이 유지되며, 집계 실패가 이동을 막지 않습니다.
    navigator.sendBeacon("/api/click", id);
  };

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={recordClick}
      onAuxClick={(e) => e.button === 1 && recordClick()}
      className="block w-full rounded-2xl border border-white/70 bg-white/45 px-6 py-[1.125rem] text-center font-medium shadow-[0_8px_24px_-12px_rgba(154,82,32,0.25)] backdrop-blur-xl transition duration-200 hover:-translate-y-0.5 hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 motion-reduce:transform-none motion-reduce:transition-none dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
    >
      {title}
    </a>
  );
}
