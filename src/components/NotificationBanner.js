import React from "react";

export default function NotificationBanner({
  message,
  tone,
  actionLabel,
  onAction,
}) {
  if (!message) {
    return null;
  }

  const bannerClassName =
    tone === "error"
      ? "mg-alert-error"
      : tone === "warning"
        ? "mg-alert-warning"
        : "mg-alert";

  return (
    <div
      className={`print:hidden text-sm font-semibold ${bannerClassName}`}
      role="status"
    >
      <div className="flex items-center justify-between gap-3">
        <span>{message}</span>
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="rounded-lg border border-current px-3 py-1 text-xs font-bold uppercase tracking-wide"
          >
            {actionLabel}
          </button>
        )}
      </div>
    </div>
  );
}
