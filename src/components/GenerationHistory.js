import React from "react";

export default function GenerationHistory({ generationHistory }) {
  if (generationHistory.length === 0) {
    return null;
  }

  return (
    <div className="print:hidden bg-mg-card p-6 rounded-mg shadow-mg-card border border-mg-border">
      <h2 className="text-base font-bold mb-4">Recent Activity</h2>
      <ul className="space-y-3">
        {generationHistory.map((historyItem) => (
          <li
            key={historyItem.id}
            className="rounded-mg border border-mg-border bg-mg-primary-faded px-4 py-3 text-sm"
          >
            <p className="font-semibold text-mg-foreground">
              Generated {historyItem.documentCount} document(s) from{" "}
              {historyItem.itemCount} queue item(s)
            </p>
            <p className="text-xs text-mg-muted-foreground mt-1">
              {new Date(historyItem.generatedAt).toLocaleString()}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
