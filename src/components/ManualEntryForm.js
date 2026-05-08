import React, { useState } from "react";
import { User, Pill, Clock, Plus } from "lucide-react";
import formularyOptions from "../constants/formularyOptions";

const initialFormState = {
  patientName: "",
  age: "",
  medicineName: "",
  dosage: "",
  frequency: "",
  duration: "",
  formulary: "Standard",
};

export default function ManualEntryForm({ onAddEntry }) {
  const [formData, setFormData] = useState(initialFormState);
  const [formError, setFormError] = useState("");

  const handleInputChange = (event) => {
    setFormData((previousFormData) => ({
      ...previousFormData,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const addResult = onAddEntry(formData);

    if (!addResult.isValid) {
      setFormError(addResult.validationErrors[0]);
      return;
    }

    setFormError("");
    setFormData((previousFormData) => ({
      ...previousFormData,
      medicineName: "",
      dosage: "",
      frequency: "",
      duration: "",
      formulary: "Standard",
    }));
  };

  return (
    <div className="bg-mg-card p-8 rounded-mg shadow-mg-card border border-mg-border">
      <div className="flex items-center gap-3 mb-8 border-b border-mg-border pb-5">
        <User size={24} className="text-mg-primary" />
        <h2 className="text-2xl tracking-tight">
          Manual Entry
        </h2>
      </div>

      {formError && (
        <p className="mb-5 mg-alert-error text-sm font-semibold">
          {formError}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 text-sm">
        <div className="grid grid-cols-4 gap-5">
          <div className="col-span-3">
            <label
              htmlFor="patientName"
              className="block text-xs font-bold text-mg-muted-foreground uppercase tracking-wider mb-2"
            >
              Patient Name
            </label>
            <input
              required
              id="patientName"
              type="text"
              name="patientName"
              value={formData.patientName}
              onChange={handleInputChange}
              className="mg-input"
            />
          </div>
          <div className="col-span-1">
            <label
              htmlFor="age"
              className="block text-xs font-bold text-mg-muted-foreground uppercase tracking-wider mb-2"
            >
              Age
            </label>
            <input
              required
              id="age"
              type="number"
              min="0"
              max="130"
              name="age"
              value={formData.age}
              onChange={handleInputChange}
              className="mg-input"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="medicineName"
            className="block text-xs font-bold text-mg-muted-foreground uppercase tracking-wider mb-2"
          >
            Medicine Name
          </label>
          <div className="relative">
            <Pill className="absolute left-4 top-3.5 text-mg-muted-foreground/70 w-5 h-5" />
            <input
              required
              id="medicineName"
              type="text"
              name="medicineName"
              value={formData.medicineName}
              onChange={handleInputChange}
              className="mg-input pl-11"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="dosage"
              className="block text-xs font-bold text-mg-muted-foreground uppercase tracking-wider mb-2"
            >
              Dosage
            </label>
            <input
              required
              id="dosage"
              type="text"
              name="dosage"
              value={formData.dosage}
              placeholder="e.g. 500mg"
              onChange={handleInputChange}
              className="mg-input"
            />
          </div>
          <div>
            <label
              htmlFor="frequency"
              className="block text-xs font-bold text-mg-muted-foreground uppercase tracking-wider mb-2"
            >
              Frequency
            </label>
            <input
              required
              id="frequency"
              type="text"
              name="frequency"
              value={formData.frequency}
              placeholder="e.g. BID"
              onChange={handleInputChange}
              className="mg-input"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="duration"
              className="block text-xs font-bold text-mg-muted-foreground uppercase tracking-wider mb-2"
            >
              Duration
            </label>
            <div className="relative">
              <Clock className="absolute left-4 top-3.5 text-mg-muted-foreground/70 w-5 h-5" />
              <input
                required
                id="duration"
                type="text"
                name="duration"
                value={formData.duration}
                placeholder="e.g. 7 days"
                onChange={handleInputChange}
                className="mg-input pl-11"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="formulary"
              className="block text-xs font-bold text-mg-muted-foreground uppercase tracking-wider mb-2"
            >
              Formulary
            </label>
            <select
              id="formulary"
              name="formulary"
              value={formData.formulary}
              onChange={handleInputChange}
              className="mg-input appearance-none cursor-pointer"
            >
              {formularyOptions.map((formularyValue) => (
                <option key={formularyValue} value={formularyValue}>
                  {formularyValue}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="mg-btn mg-btn-primary w-full gap-3 shadow-mg-card"
        >
          <Plus size={20} /> Add to Queue
        </button>
      </form>
    </div>
  );
}
