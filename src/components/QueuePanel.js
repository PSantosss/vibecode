import React from "react";
import { Activity, Stethoscope, Trash2 } from "lucide-react";

export default function QueuePanel({
  queue,
  totalQueueCount,
  onRemoveQueueItem,
  onGenerateDocuments,
}) {
  return (
    <div className="lg:col-span-7 bg-mg-card p-8 rounded-mg shadow-mg-card border border-mg-border flex flex-col h-[820px]">
      <div className="flex justify-between items-center mb-8 border-b border-mg-border pb-6">
        <div className="flex items-center gap-3 text-mg-foreground">
          <Activity size={24} className="text-mg-primary" />
          <h2 className="text-2xl tracking-tight">
            Pending Queue
          </h2>
          <span className="bg-mg-primary-lighter text-mg-primary text-sm font-bold px-3 py-1.5 rounded-mg ml-2">
            {totalQueueCount}
          </span>
        </div>
        {totalQueueCount > 0 && (
          <button
            type="button"
            onClick={onGenerateDocuments}
            className="mg-btn mg-btn-primary px-8 text-base shadow-mg-card"
          >
            Generate Documents
          </button>
        )}
      </div>

      <div className="flex-1 overflow-auto pr-3">
        {queue.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-mg-muted-foreground space-y-6">
            <div className="w-24 h-24 bg-mg-primary-faded rounded-full flex items-center justify-center border-4 border-mg-background shadow-inner">
              <Stethoscope size={40} className="text-mg-muted-foreground/50" />
            </div>
            <p className="font-semibold text-mg-muted-foreground text-xl">
              No queue items match current filters
            </p>
          </div>
        ) : (
          <ul className="space-y-4">
            {queue.map((item) => (
              <li
                key={item.id}
                className="bg-mg-background p-5 rounded-mg shadow-sm border border-mg-border flex justify-between items-center hover:border-mg-primary transition-all hover:shadow-mg-card group"
              >
                <div className="flex gap-4 items-center">
                  <span
                    className={`inline-block w-3 h-10 rounded-full ${item.type === "Manual" ? "bg-mg-orange" : "bg-mg-primary"}`}
                  />
                  <div>
                    <p className="font-extrabold text-mg-foreground text-lg">
                      {item.patientName}{" "}
                      <span className="text-xs text-mg-muted-foreground font-medium ml-2 bg-mg-primary-faded px-3 py-1.5 rounded-full font-sans uppercase">
                        Age {item.age}
                      </span>
                    </p>
                    <div className="flex items-center gap-2.5 mt-2">
                      <p className="text-base font-bold text-mg-primary">
                        {item.medicineName}
                      </p>
                      <span className="text-mg-muted-foreground/40 text-xs">•</span>
                      <p className="text-sm font-medium text-mg-helper-neutral">
                        {item.dosage}
                      </p>
                    </div>
                    <span className="inline-block mt-3 px-3 py-1.5 bg-mg-primary-faded text-mg-primary border border-mg-border text-[11px] uppercase tracking-widest rounded-md font-bold">
                      {item.formulary} Formulary
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveQueueItem(item.id)}
                  className="text-mg-muted-foreground/50 hover:text-mg-destructive hover:bg-mg-red-light p-3.5 rounded-mg transition-colors"
                  aria-label={`Remove ${item.medicineName} for ${item.patientName}`}
                >
                  <Trash2 size={22} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
