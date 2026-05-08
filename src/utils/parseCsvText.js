function splitCsvLine(csvLine) {
  const values = [];
  let currentValue = "";
  let insideQuotes = false;

  for (let index = 0; index < csvLine.length; index += 1) {
    const currentCharacter = csvLine[index];
    const nextCharacter = csvLine[index + 1];

    if (currentCharacter === '"' && insideQuotes && nextCharacter === '"') {
      currentValue += '"';
      index += 1;
      continue;
    }

    if (currentCharacter === '"') {
      insideQuotes = !insideQuotes;
      continue;
    }

    if (currentCharacter === "," && !insideQuotes) {
      values.push(currentValue.trim());
      currentValue = "";
      continue;
    }

    currentValue += currentCharacter;
  }

  values.push(currentValue.trim());
  return values;
}

function getHeaderIndexMap(headerRow) {
  const normalizedHeader = headerRow.map((headerValue) =>
    String(headerValue || "").trim().toLowerCase()
  );

  return {
    patientNameIndex: normalizedHeader.indexOf("patientname"),
    ageIndex: normalizedHeader.indexOf("age"),
    medicineNameIndex: normalizedHeader.indexOf("medicinename"),
    dosageIndex: normalizedHeader.indexOf("dosage"),
    frequencyIndex: normalizedHeader.indexOf("frequency"),
    durationIndex: normalizedHeader.indexOf("duration"),
    formularyIndex: normalizedHeader.indexOf("formulary"),
  };
}

function toRawCsvEntry(rowValues, headerIndexMap) {
  const getValue = (index) => (index >= 0 ? rowValues[index] : "");
  return {
    patientName: getValue(headerIndexMap.patientNameIndex),
    age: getValue(headerIndexMap.ageIndex),
    medicineName: getValue(headerIndexMap.medicineNameIndex),
    dosage: getValue(headerIndexMap.dosageIndex),
    frequency: getValue(headerIndexMap.frequencyIndex),
    duration: getValue(headerIndexMap.durationIndex),
    formulary: getValue(headerIndexMap.formularyIndex) || "Standard",
  };
}

export default function parseCsvText(csvText) {
  const csvLines = String(csvText || "")
    .split(/\r?\n/)
    .map((lineValue) => lineValue.trim())
    .filter((lineValue) => lineValue.length > 0);

  if (csvLines.length < 2) {
    return {
      csvRows: [],
      parseErrors: ["CSV must include a header row and at least one data row."],
    };
  }

  const headerRow = splitCsvLine(csvLines[0]);
  const headerIndexMap = getHeaderIndexMap(headerRow);

  const requiredHeaders = [
    ["patientNameIndex", "PatientName"],
    ["ageIndex", "Age"],
    ["medicineNameIndex", "MedicineName"],
    ["dosageIndex", "Dosage"],
    ["frequencyIndex", "Frequency"],
    ["durationIndex", "Duration"],
  ];

  const missingHeaders = requiredHeaders
    .filter(([indexKey]) => headerIndexMap[indexKey] < 0)
    .map(([, label]) => label);

  if (missingHeaders.length > 0) {
    return {
      csvRows: [],
      parseErrors: [
        `Missing required CSV headers: ${missingHeaders.join(", ")}.`,
      ],
    };
  }

  const csvRows = csvLines.slice(1).map((csvLine, rowOffset) => ({
    rowNumber: rowOffset + 2,
    values: toRawCsvEntry(splitCsvLine(csvLine), headerIndexMap),
  }));

  return { csvRows, parseErrors: [] };
}
