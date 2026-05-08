import createPatientIdentifier from "./createPatientIdentifier";

export default function createQueueEntry(formData, entryType) {
  const patientName = String(formData.patientName || "").trim();
  const age = String(formData.age || "").trim();
  const medicineName = String(formData.medicineName || "").trim();
  const dosage = String(formData.dosage || "").trim();
  const frequency = String(formData.frequency || "").trim();
  const duration = String(formData.duration || "").trim();
  const formulary = String(formData.formulary || "Standard").trim() || "Standard";

  return {
    id: crypto.randomUUID(),
    patientIdentifier: createPatientIdentifier(patientName, age),
    patientName,
    age,
    medicineName,
    dosage,
    frequency,
    duration,
    formulary,
    type: entryType,
  };
}
