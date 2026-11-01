import React from "react";

export default function Loading() {
  return (
    <main className="min-h-screen bg-[#f3f6f4] px-4 py-8">
      <div className="mx-auto max-w-6xl space-y-8 animate-pulse">
        <div className="h-44 w-full rounded-2xl bg-gray-200" />

        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-10 w-28 shrink-0 rounded-xl bg-gray-200"
            />
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div className="h-6 w-48 rounded-lg bg-gray-200" />
          <div className="h-4 w-20 rounded-lg bg-gray-200" />
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col space-y-3 rounded-2xl border border-gray-100 bg-white p-3.5 shadow-sm"
            >
              <div className="h-32 w-full rounded-xl bg-gray-200" />

              <div className="space-y-1.5 pt-1">
                <div className="h-4 w-3/4 rounded bg-gray-200" />
                <div className="h-3 w-1/2 rounded bg-gray-200" />
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="h-5 w-16 rounded bg-gray-200" />
                <div className="h-7 w-7 rounded-lg bg-gray-200" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}