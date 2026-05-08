import React from "react";

export default function QueueControls({
  filterState,
  onFilterStateChange,
  onClearQueue,
}) {
  const handleFieldChange = (event) => {
    onFilterStateChange({
      ...filterState,
      [event.target.name]: event.target.value,
    });
  };

  return (
    <div className="bg-mg-card p-5 rounded-mg shadow-mg-card border border-mg-border space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <input
          type="text"
          name="searchText"
          value={filterState.searchText}
          onChange={handleFieldChange}
          placeholder="Search patient or medicine"
          className="mg-input"
          aria-label="Search queue"
        />
        <select
          name="formularyFilter"
          value={filterState.formularyFilter}
          onChange={handleFieldChange}
          className="mg-input"
        >
          <option value="All">All formularies</option>
          <option value="Standard">Standard</option>
          <option value="Cardiology">Cardiology</option>
          <option value="Endocrinology">Endocrinology</option>
          <option value="Neurology">Neurology</option>
        </select>
        <select
          name="sortOrder"
          value={filterState.sortOrder}
          onChange={handleFieldChange}
          className="mg-input"
        >
          <option value="latest">Latest first</option>
          <option value="patientName">Patient name (A-Z)</option>
          <option value="ageAscending">Age (low-high)</option>
        </select>
      </div>
      <div className="flex items-center justify-between gap-3">
        <label className="inline-flex items-center gap-2 text-sm text-mg-helper-neutral">
          <input
            type="checkbox"
            name="csvOnly"
            checked={Boolean(filterState.csvOnly)}
            onChange={(event) =>
              onFilterStateChange({
                ...filterState,
                csvOnly: event.target.checked,
              })
            }
            className="mg-checkbox"
          />
          Show CSV uploads only
        </label>

        <button
          type="button"
          onClick={onClearQueue}
          className="mg-btn mg-btn-destructive h-10 px-4 text-xs uppercase tracking-wide"
        >
          Clear queue
        </button>
      </div>
    </div>
  );
}
