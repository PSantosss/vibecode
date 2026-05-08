export default function validatePrescriptionEntry(entry) {
  const validationErrors = [];
  const parsedAge = Number(entry.age);
  const hasValidAge =
    Number.isInteger(parsedAge) && parsedAge >= 0 && parsedAge <= 130;

  if (!entry.patientName) {
    validationErrors.push("Patient name is required.");
  }
  if (!hasValidAge) {
    validationErrors.push("Age must be a whole number between 0 and 130.");
  }
  if (!entry.medicineName) {
    validationErrors.push("Medicine name is required.");
  }
  if (!entry.dosage) {
    validationErrors.push("Dosage is required.");
  }
  if (!entry.frequency) {
    validationErrors.push("Frequency is required.");
  }
  if (!entry.duration) {
    validationErrors.push("Duration is required.");
  }
  if (!entry.formulary) {
    validationErrors.push("Formulary is required.");
  }

  return {
    isValid: validationErrors.length === 0,
    validationErrors,
  };
}
