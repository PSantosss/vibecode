import React from "react";

export default function Footer() {
  return (
    <footer className="print:hidden mt-10 bg-mg-section-neutral border-t border-mg-border">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <p className="text-sm text-mg-helper-neutral">
          MedGrocer Clinical Suite - secure prescription workflow.
        </p>
        <div className="flex items-center gap-4 text-sm">
          <a href="/terms" className="mg-link">
            Terms
          </a>
          <a href="/privacy" className="mg-link">
            Privacy
          </a>
          <a href="/support" className="mg-link">
            Support
          </a>
        </div>
      </div>
    </footer>
  );
}
