import { BellIcon, SearchIcon } from "@/components/ui/icons";
import { dashboardTopbar } from "@/features/booking/data";

export function DashboardTopbar() {
  return (
    <div className="premium-card flex flex-col gap-3 rounded-[32px] border border-white/75 bg-[linear-gradient(180deg,rgba(255,255,255,0.95),rgba(166,203,211,0.08))] px-4 py-3 shadow-[0_18px_40px_rgba(75,0,130,0.07)] sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 items-center gap-3 rounded-[24px] bg-white/72 px-4 py-3 ring-1 ring-white/65 transition-all duration-300 focus-within:bg-white/82 focus-within:shadow-[0_12px_24px_rgba(75,0,130,0.05)]">
        <SearchIcon className="h-4 w-4 text-slate-500" />
        <input
          className="w-full bg-transparent text-[0.98rem] text-slate-700 outline-none placeholder:text-slate-400"
          placeholder={dashboardTopbar.searchPlaceholder}
        />
      </div>
      <div className="flex items-center justify-end gap-3">
        <button className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-slate-700 shadow-[0_10px_22px_rgba(75,0,130,0.05)] ring-1 ring-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_14px_28px_rgba(75,0,130,0.08)]">
          <BellIcon className="h-4 w-4" />
          <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--primary)] text-[10px] font-bold text-white">
            {dashboardTopbar.notificationCount}
          </span>
        </button>
        <div className="flex items-center gap-3 rounded-full bg-white/88 px-3 py-1.5 shadow-[0_10px_22px_rgba(75,0,130,0.05)] ring-1 ring-white/70">
          <div className="lumina-icon-shell flex h-9 w-9 items-center justify-center rounded-full text-base font-semibold text-[var(--primary-dark)]">
            S
          </div>
          <span className="text-[0.98rem] font-semibold text-slate-800">{dashboardTopbar.userName}</span>
        </div>
      </div>
    </div>
  );
}
