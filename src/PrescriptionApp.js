import React, { useEffect, useState } from "react";
import AppBackground from "./components/AppBackground";
import AppHeader from "./components/AppHeader";
import CsvUploadCard from "./components/CsvUploadCard";
import Footer from "./components/Footer";
import GenerationHistory from "./components/GenerationHistory";
import ManualEntryForm from "./components/ManualEntryForm";
import NotificationBanner from "./components/NotificationBanner";
import PrintPrescriptions from "./components/PrintPrescriptions";
import QueueControls from "./components/QueueControls";
import QueuePanel from "./components/QueuePanel";
import createQueueEntry from "./utils/createQueueEntry";
import groupPrescriptionsByPatient from "./utils/groupPrescriptionsByPatient";
import loadDraftState from "./utils/loadDraftState";
import parseCsvText from "./utils/parseCsvText";
import readFileAsText from "./utils/readFileAsText";
import saveDraftState from "./utils/saveDraftState";
import selectQueueItems from "./utils/selectQueueItems";
import validatePrescriptionEntry from "./utils/validatePrescriptionEntry";

const initialQueueFilterState = {
  searchText: "",
  formularyFilter: "All",
  sortOrder: "latest",
  csvOnly: false,
};

export default function PrescriptionApp() {
  const [queue, setQueue] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [fileCount, setFileCount] = useState(0);
  const [notificationMessage, setNotificationMessage] = useState("");
  const [notificationTone, setNotificationTone] = useState("success");
  const [notificationActionLabel, setNotificationActionLabel] = useState("");
  const [csvUploadError, setCsvUploadError] = useState("");
  const [lastRemovedQueueItem, setLastRemovedQueueItem] = useState(null);
  const [queueFilterState, setQueueFilterState] = useState(
    initialQueueFilterState,
  );
  const [generationHistory, setGenerationHistory] = useState([]);

  const visibleQueue = selectQueueItems(queue, queueFilterState);

  useEffect(() => {
    const draftState = loadDraftState();
    if (!draftState) {
      return;
    }

    setQueue(Array.isArray(draftState.queue) ? draftState.queue : []);
    setPrescriptions(
      Array.isArray(draftState.prescriptions) ? draftState.prescriptions : [],
    );
    setFileCount(
      Number.isInteger(draftState.fileCount) ? draftState.fileCount : 0,
    );
    setNotificationTone("success");
    setNotificationMessage("Recovered your saved draft.");
  }, []);

  const handleAddManualEntry = (formData) => {
    const newEntry = createQueueEntry(formData, "Manual");
    const validationResult = validatePrescriptionEntry(newEntry);

    if (!validationResult.isValid) {
      return validationResult;
    }

    setQueue((previousQueue) => [...previousQueue, newEntry]);
    setCsvUploadError("");
    setNotificationTone("success");
    setNotificationMessage("Manual prescription added to queue.");
    setNotificationActionLabel("");
    return validationResult;
  };

  const handleCsvUpload = async (csvFile) => {
    setCsvUploadError("");
    setNotificationMessage("");
    setNotificationActionLabel("");

    try {
      const csvText = await readFileAsText(csvFile);
      const parsedCsv = parseCsvText(csvText);
      if (parsedCsv.parseErrors.length > 0) {
        setCsvUploadError(parsedCsv.parseErrors[0]);
        return;
      }

      const validEntries = [];
      const invalidRowNumbers = [];

      parsedCsv.csvRows.forEach((csvRow) => {
        const queueEntry = createQueueEntry(csvRow.values, "CSV");
        const validationResult = validatePrescriptionEntry(queueEntry);
        if (validationResult.isValid) {
          validEntries.push(queueEntry);
          return;
        }
        invalidRowNumbers.push(csvRow.rowNumber);
      });

      if (validEntries.length > 0) {
        setQueue((previousQueue) => [...previousQueue, ...validEntries]);
      }
      setFileCount((previousFileCount) => previousFileCount + 1);

      if (validEntries.length === 0) {
        setCsvUploadError(
          `No rows were imported. Invalid rows: ${invalidRowNumbers.join(", ")}.`,
        );
        return;
      }

      const hadInvalidRows = invalidRowNumbers.length > 0;
      setNotificationTone(hadInvalidRows ? "warning" : "success");
      setNotificationMessage(
        hadInvalidRows
          ? `Imported ${validEntries.length} rows. Skipped invalid rows: ${invalidRowNumbers.join(", ")}.`
          : `Imported ${validEntries.length} rows from CSV.`,
      );
    } catch (error) {
      console.error("CSV upload failed.", error);
      setCsvUploadError(
        "Could not read this CSV file. Please try another file.",
      );
    }
  };

  const handleRemoveQueueItem = (queueItemId) => {
    const queueItemToRemove = queue.find(
      (queueItem) => queueItem.id === queueItemId,
    );
    if (!queueItemToRemove) {
      return;
    }

    setQueue((previousQueue) =>
      previousQueue.filter((queueItem) => queueItem.id !== queueItemId),
    );
    setLastRemovedQueueItem(queueItemToRemove);
    setNotificationTone("success");
    setNotificationMessage(
      `Removed ${queueItemToRemove.medicineName} from queue.`,
    );
    setNotificationActionLabel("Undo");
  };

  const handleUndoRemoveQueueItem = () => {
    if (!lastRemovedQueueItem) {
      return;
    }
    setQueue((previousQueue) => [...previousQueue, lastRemovedQueueItem]);
    setNotificationTone("success");
    setNotificationMessage("Queue item restored.");
    setNotificationActionLabel("");
    setLastRemovedQueueItem(null);
  };

  const handleClearQueue = () => {
    if (queue.length === 0) {
      return;
    }
    const shouldClearQueue = window.confirm(
      "Clear all queue items? This cannot be undone.",
    );
    if (!shouldClearQueue) {
      return;
    }
    setQueue([]);
    setNotificationTone("success");
    setNotificationMessage("Queue cleared.");
    setNotificationActionLabel("");
  };

  const handleGeneratePrescriptions = () => {
    const groupedPrescriptions = groupPrescriptionsByPatient(queue);
    setPrescriptions(groupedPrescriptions);
    setQueue([]);
    setNotificationTone("success");
    setNotificationMessage(
      `Generated ${groupedPrescriptions.length} prescription document(s).`,
    );
    setNotificationActionLabel("");
    setGenerationHistory((previousHistory) =>
      [
        {
          id: crypto.randomUUID(),
          generatedAt: new Date().toISOString(),
          documentCount: groupedPrescriptions.length,
          itemCount: queue.length,
        },
        ...previousHistory,
      ].slice(0, 5),
    );
  };

  const handleSaveDraft = () => {
    const isDraftSaved = saveDraftState({ queue, prescriptions, fileCount });
    setNotificationTone(isDraftSaved ? "success" : "error");
    setNotificationMessage(
      isDraftSaved ? "Draft saved locally." : "Failed to save draft.",
    );
    setNotificationActionLabel("");
  };

  return (
    <div className="min-h-screen bg-mg-background text-mg-foreground font-sans selection:bg-mg-primary-lighter">
      <AppBackground />

      <main
        id="main-content"
        className="max-w-7xl mx-auto space-y-8 relative z-10 p-4 md:p-8 print:w-full print:m-0 print:p-0"
      >
        <section className="bg-mg-section-brand/90 border border-mg-border rounded-mg p-6 md:p-8 space-y-6 print:border-none">
          <AppHeader
            prescriptionCount={prescriptions.length}
            onPrintAll={() => window.print()}
            onSaveDraft={handleSaveDraft}
          />

          <NotificationBanner
            message={notificationMessage}
            tone={notificationTone}
            actionLabel={notificationActionLabel}
            onAction={
              notificationActionLabel ? handleUndoRemoveQueueItem : null
            }
          />
        </section>

        <QueueControls
          filterState={queueFilterState}
          onFilterStateChange={setQueueFilterState}
          onClearQueue={handleClearQueue}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 print:hidden">
          <div className="lg:col-span-5 space-y-8">
            <ManualEntryForm onAddEntry={handleAddManualEntry} />
            <CsvUploadCard
              fileCount={fileCount}
              onCsvFileSelected={handleCsvUpload}
              uploadError={csvUploadError}
            />
            <GenerationHistory generationHistory={generationHistory} />
          </div>
          <QueuePanel
            queue={visibleQueue}
            totalQueueCount={queue.length}
            onRemoveQueueItem={handleRemoveQueueItem}
            onGenerateDocuments={handleGeneratePrescriptions}
          />
        </div>
        <PrintPrescriptions prescriptions={prescriptions} />
      </main>
      <Footer />
    </div>
  );
}
