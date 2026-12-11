import type { FellowStatus, OnboardingStatus } from "@/types/models";

//receives status' for fellows and onboarding
type BadgeStatus = FellowStatus | OnboardingStatus;

type StatusBadgeProps = {
  status: BadgeStatus;
};

const statusStyles: Record<BadgeStatus, { label: string; className: string }> = {
  approved: {
    label: "Approved",
    className: "bg-green-100 text-green-800",
  },

  pending: {
    label: "Pending",
    className: "bg-yellow-100 text-yellow-800",
  },

  missing: {
    label: "Missing",
    className: "bg-red-100 text-red-800",
  },

  submitted: {
    label: "Submitted",
    className: "bg-blue-100 text-blue-800",
  },

  needs_correction: {
    label: "Needs correction",
    className: "bg-orange-100 text-orange-800",
  },

  rejected: {
    label: "Rejected",
    className: "bg-purple-100 text-purple-800",
  },
};

//receives status prop and looks up the corresponding label and color to display
export default function StatusBadge({ status }: StatusBadgeProps) {
  const { label, className } = statusStyles[status];

  return <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${className}`}>{label}</span>;
}
