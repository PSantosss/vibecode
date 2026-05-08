import React from "react";
import { Upload, FileText } from "lucide-react";

export default function CsvUploadCard({
  fileCount,
  onCsvFileSelected,
  uploadError,
}) {
  const csvTemplateContent =
    "PatientName,Age,MedicineName,Dosage,Frequency,Duration,Formulary\nJane Doe,42,Amoxicillin,500mg,TID,7 days,Standard\n";
  const templateDownloadUrl = `data:text/csv;charset=utf-8,${encodeURIComponent(csvTemplateContent)}`;

  const handleInputChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }
    onCsvFileSelected(file);
    event.target.value = "";
  };

  return (
    <div className="bg-mg-card p-8 rounded-mg shadow-mg-card border border-mg-border">
      <div className="flex items-center gap-3 mb-6 border-b border-mg-border pb-5">
        <Upload size={24} className="text-mg-primary" />
        <h2 className="text-2xl tracking-tight">
          Bulk Upload (CSV)
        </h2>
      </div>

      {uploadError && (
        <p className="mb-5 mg-alert-error text-sm font-semibold">
          {uploadError}
        </p>
      )}

      <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-mg-border border-dashed rounded-mg cursor-pointer bg-mg-primary-faded hover:bg-mg-primary-lighter transition-colors group relative overflow-hidden">
        {fileCount > 0 && (
          <div className="absolute top-3 right-3 bg-mg-primary text-mg-primary-foreground text-xs font-bold px-2 py-1 rounded-md">
            {fileCount} uploaded
          </div>
        )}
        <div className="flex flex-col items-center justify-center pt-5 pb-6 space-y-4">
          <div className="bg-mg-background p-3 rounded-full shadow-mg-card group-hover:-translate-y-1 transition-transform duration-300">
            <FileText className="w-7 h-7 text-mg-primary" />
          </div>
          <p className="text-sm font-medium text-mg-helper-neutral">
            Drag &amp; Drop, or{" "}
            <span className="font-bold text-mg-primary">click to browse</span>
          </p>
        </div>
        <input
          type="file"
          accept=".csv"
          className="hidden"
          onChange={handleInputChange}
          aria-label="Upload prescription CSV file"
        />
      </label>
      <div className="mt-4 text-right">
        <a
          href={templateDownloadUrl}
          download="rxflow-template.csv"
          className="mg-link text-xs font-bold uppercase tracking-wide"
        >
          Download CSV template
        </a>
      </div>
    </div>
  );
}
