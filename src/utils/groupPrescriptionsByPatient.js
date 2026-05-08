export default function groupPrescriptionsByPatient(queueItems) {
  const groupedByPatient = {};

  queueItems.forEach((medicationEntry) => {
    const groupKey = `${medicationEntry.patientIdentifier}::${medicationEntry.formulary}`;
    if (!groupedByPatient[groupKey]) {
      groupedByPatient[groupKey] = {
        id: groupKey,
        patientIdentifier: medicationEntry.patientIdentifier,
        patientName: medicationEntry.patientName,
        age: medicationEntry.age,
        formulary: medicationEntry.formulary,
        medications: [],
      };
    }
    groupedByPatient[groupKey].medications.push(medicationEntry);
  });

  return Object.values(groupedByPatient);
}
