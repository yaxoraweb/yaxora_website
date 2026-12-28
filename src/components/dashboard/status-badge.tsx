import React from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  CreditCard,
  Hourglass,
  Lock,
  Sparkles,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type {
  DashboardPrimaryState,
  DerivedProjectStatus,
} from "@/lib/dashboard/types";

export function EnrollmentStatusPill({
  state,
  label,
  className,
}: {
  state: DashboardPrimaryState;
  label: string;
  className?: string;
}) {
  let Icon = Sparkles;
  let styles = "border-[#5468C4]/35 bg-[#D3E1FF]/60 text-[#222222]";

  switch (state) {
    case "no_internship":
      Icon = Lock;
      styles = "border-[#E4DED7] bg-white text-[#6B655F]";
      break;
    case "awaiting_confirmation":
    case "payment_processing":
      Icon = Hourglass;
      styles = "border-[#5468C4]/35 bg-[#E8EFFF] text-[#39428F]";
      break;
    case "start_date_upcoming":
    case "paid_waiting_end_date":
      Icon = Clock;
      styles = "border-[#5468C4]/30 bg-[#D3E1FF]/45 text-[#222222]";
      break;
    case "active":
      Icon = Sparkles;
      styles = "border-[#FF7448]/60 bg-[#FFE4D8] text-[#222222]";
      break;
    case "under_evaluation":
      Icon = Hourglass;
      styles = "border-[#5468C4]/40 bg-[#D3E1FF]/65 text-[#222222]";
      break;
    case "needs_changes":
    case "grace_period":
      Icon = AlertTriangle;
      styles = "border-[#D9A441]/60 bg-[#D9A441]/16 text-[#222222]";
      break;
    case "closed_incomplete":
    case "payment_failed":
      Icon = XCircle;
      styles = "border-[#B23A2E]/45 bg-[#B23A2E]/10 text-[#B23A2E]";
      break;
    case "payment_due":
      Icon = CreditCard;
      styles = "border-[#FF7448]/65 bg-[#FFE4D8] text-[#222222]";
      break;
    case "certificate_ready":
      Icon = CheckCircle2;
      styles = "border-[#5A8A6B]/45 bg-[#5A8A6B]/14 text-[#222222]";
      break;
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-medium",
        styles,
        className
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function ProjectStatusPill({
  status,
  className,
}: {
  status: DerivedProjectStatus;
  className?: string;
}) {
  const map: Record<
    DerivedProjectStatus,
    { label: string; icon: React.ElementType; styles: string }
  > = {
    locked: {
      label: "Locked",
      icon: Lock,
      styles: "border-[#E4DED7] bg-white text-[#6B655F]",
    },
    open: {
      label: "Open",
      icon: Sparkles,
      styles: "border-[#FF7448]/70 bg-[#FFE4D8] text-[#222222]",
    },
    under_evaluation: {
      label: "Under evaluation",
      icon: Hourglass,
      styles: "border-[#5468C4]/45 bg-[#D3E1FF]/70 text-[#222222]",
    },
    needs_changes: {
      label: "Needs changes",
      icon: AlertTriangle,
      styles: "border-[#D9A441]/60 bg-[#D9A441]/15 text-[#222222]",
    },
    passed: {
      label: "Passed",
      icon: CheckCircle2,
      styles: "border-[#5468C4] bg-[#5468C4] text-[#FFF9F6]",
    },
    closed: {
      label: "Closed",
      icon: XCircle,
      styles: "border-[#B23A2E]/40 bg-[#B23A2E]/10 text-[#B23A2E]",
    },
  };

  const { label, icon: Icon, styles } = map[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11.5px] font-medium whitespace-nowrap",
        styles,
        className
      )}
    >
      <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
