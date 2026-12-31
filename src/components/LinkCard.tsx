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
      className="block w-full rounded-xl border border-gray-300 bg-white px-4 py-4 text-center font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-gray-700 dark:bg-gray-900"
    >
      {title}
    </a>
  );
}
