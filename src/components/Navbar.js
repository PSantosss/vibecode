import React from "react";
import { Activity } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-20 bg-mg-primary text-mg-primary-foreground shadow-mg-card print:hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Activity className="w-5 h-5" />
          <span className="font-extrabold tracking-wide">MedGrocer RxFlow</span>
        </div>
        <a href="#main-content" className="mg-link text-mg-primary-foreground no-underline">
          Skip to content
        </a>
      </div>
    </nav>
  );
}
