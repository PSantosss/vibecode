export default function selectQueueItems(queue, filterState) {
  const normalizedSearchText = String(filterState.searchText || "")
    .trim()
    .toLowerCase();

  const filteredQueue = queue.filter((queueItem) => {
    const matchesFormulary =
      filterState.formularyFilter === "All" ||
      queueItem.formulary === filterState.formularyFilter;

    if (!matchesFormulary) {
      return false;
    }

    if (filterState.csvOnly && queueItem.type !== "CSV") {
      return false;
    }

    if (!normalizedSearchText) {
      return true;
    }

    const searchableText =
      `${queueItem.patientName} ${queueItem.medicineName}`.toLowerCase();
    return searchableText.includes(normalizedSearchText);
  });

  if (filterState.sortOrder === "patientName") {
    return [...filteredQueue].sort((leftItem, rightItem) =>
      leftItem.patientName.localeCompare(rightItem.patientName)
    );
  }

  if (filterState.sortOrder === "ageAscending") {
    return [...filteredQueue].sort(
      (leftItem, rightItem) => Number(leftItem.age) - Number(rightItem.age)
    );
  }

  return [...filteredQueue].reverse();
}
