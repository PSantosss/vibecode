export default function createPatientIdentifier(patientName, age) {
  const normalizedName = String(patientName || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
  const normalizedAge = String(age || "").trim();
  return `${normalizedName}::${normalizedAge}`;
}
