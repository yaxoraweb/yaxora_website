import React from "react";

export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-[#FFF9F6] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1200px] animate-pulse space-y-6">
        {/* Top bar skeleton */}
        <div className="flex items-center justify-between rounded-full border border-[#E4DED7] bg-white px-5 py-3">
          <div className="h-6 w-28 rounded-full bg-[#EFE9E2]" />
          <div className="flex items-center gap-3">
            <div className="h-8 w-24 rounded-full bg-[#EFE9E2]" />
            <div className="h-9 w-9 rounded-full bg-[#EFE9E2]" />
          </div>
        </div>

        {/* Heading skeleton */}
        <div className="space-y-3 pt-2">
          <div className="h-4 w-32 rounded-full bg-[#E8EFFF]" />
          <div className="h-10 w-64 rounded-xl bg-[#EFE9E2]" />
          <div className="h-4 w-96 max-w-full rounded-full bg-[#F3EEE8]" />
        </div>

        {/* Content cards skeleton */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-[20px] border border-[#E4DED7] bg-white p-6 lg:col-span-7">
            <div className="space-y-4">
              <div className="h-5 w-44 rounded-full bg-[#EFE9E2]" />
              <div className="h-11 w-full rounded-xl bg-[#F6F1EC]" />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="h-11 w-full rounded-xl bg-[#F6F1EC]" />
                <div className="h-11 w-full rounded-xl bg-[#F6F1EC]" />
              </div>
              <div className="h-11 w-full rounded-xl bg-[#F6F1EC]" />
              <div className="h-10 w-36 rounded-full bg-[#FFE4D8]" />
            </div>
          </div>
          <div className="h-[340px] rounded-[24px] border border-[#E4DED7] bg-white p-6 lg:col-span-5">
            <div className="flex h-full flex-col justify-between">
              <div className="h-6 w-24 rounded-full bg-[#EFE9E2]" />
              <div className="mx-auto h-36 w-36 rounded-2xl bg-[#F6F1EC]" />
              <div className="space-y-2">
                <div className="h-5 w-40 rounded-full bg-[#EFE9E2]" />
                <div className="h-4 w-28 rounded-full bg-[#F3EEE8]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
