import React from "react";
import { Activity, Printer, Save } from "lucide-react";

export default function AppHeader({
  prescriptionCount,
  onPrintAll,
  onSaveDraft,
}) {
  return (
    <header className="space-y-6 print:hidden">
      <div className="mx-auto max-w-3xl text-center space-y-4">
        <div className="flex items-center justify-center gap-4">
          <div className="bg-mg-primary p-3 rounded-mg shadow-mg-card">
            <Activity className="text-mg-primary-foreground w-8 h-8" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Rx<span className="text-mg-secondary">Flow</span>
          </h1>
        </div>
        <p className="text-mg-muted-foreground font-medium text-lg">
          Intelligent multi-formulary prescription routing and verification
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        {prescriptionCount > 0 && (
          <button
            type="button"
            onClick={onPrintAll}
            className="mg-btn mg-btn-outline gap-2.5"
          >
            <Printer size={20} /> Print All ({prescriptionCount})
          </button>
        )}
        <button
          type="button"
          onClick={onSaveDraft}
          className="mg-btn mg-btn-secondary gap-2.5"
        >
          <Save size={18} /> Save for later
        </button>
      </div>
    </header>
  );
}
