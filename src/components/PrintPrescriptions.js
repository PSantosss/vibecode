import React from "react";
import { Activity } from "lucide-react";

export default function PrintPrescriptions({ prescriptions }) {
  if (prescriptions.length === 0) {
    return null;
  }

  return (
    <div className="mt-20 print:mt-0">
      <div className="space-y-16 print:space-y-0">
        {prescriptions.map((prescription) => (
          <div
            key={prescription.id}
            className="bg-mg-card p-12 rounded-mg shadow-2xl border-t-[10px] border-t-mg-primary relative overflow-hidden print:shadow-none print:border-none print:break-after-page print:p-0"
          >
            <div className="flex justify-between items-start border-b-[3px] border-mg-border pb-8 mb-8">
              <div className="flex gap-5 items-center">
                <div className="w-16 h-16 bg-mg-primary rounded-mg flex items-center justify-center print:border print:border-black print:bg-white print:p-2">
                  <Activity className="text-white print:text-black w-9 h-9" />
                </div>
                <div>
                  <h3 className="text-3xl font-bold tracking-tighter">
                    RxFlow{" "}
                    <span className="text-mg-secondary font-sans">
                      Generic Clinic
                    </span>
                  </h3>
                  <p className="text-base text-mg-muted-foreground font-medium">
                    123 Health Ave, Springfield, IL
                  </p>
                </div>
              </div>
              <div className="text-right flex flex-col items-end">
                <div className="inline-block px-4 py-2 bg-mg-primary-faded border-2 border-mg-border rounded-full text-xs font-bold text-mg-helper-neutral uppercase tracking-widest mb-3 print:border-black print:bg-white">
                  {prescription.formulary} FORMULARY
                </div>
                <p className="text-base text-mg-muted-foreground font-semibold">
                  Date: {new Date().toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex justify-between mb-12 bg-mg-primary-faded p-7 rounded-mg border border-mg-border print:bg-transparent print:p-0 print:border-none print:border-b-2 print:border-black print:rounded-none print:pb-6">
              <div>
                <p className="text-xs text-mg-muted-foreground uppercase tracking-wider font-bold mb-1.5">
                  Patient Name
                </p>
                <p className="font-extrabold text-2xl text-mg-foreground">
                  {prescription.patientName}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-mg-muted-foreground uppercase tracking-wider font-bold mb-1.5">
                  Verified Age
                </p>
                <p className="font-extrabold text-2xl text-mg-foreground">
                  {prescription.age} Years
                </p>
              </div>
            </div>

            <div className="mb-20 min-h-[300px]">
              <div className="flex items-start gap-4 mb-10">
                <span className="text-8xl font-bold text-mg-foreground leading-none">
                  Rx
                </span>
              </div>
              <ul className="space-y-10 ml-6">
                {prescription.medications.map((medication) => (
                  <li key={medication.id} className="flex gap-5 items-start">
                    <div className="mt-2 w-3 h-3 bg-mg-primary rounded-full print:bg-black" />
                    <div>
                      <p className="text-2xl font-bold text-mg-foreground mb-1.5">
                        {medication.medicineName}{" "}
                        <span className="font-medium text-mg-muted-foreground text-xl ml-3 font-sans">
                          {medication.dosage}
                        </span>
                      </p>
                      <p className="text-mg-helper-neutral font-medium flex items-center gap-3 text-lg">
                        <span className="bg-mg-primary-faded px-3 py-1 rounded-mg text-sm font-bold text-mg-helper-neutral print:bg-transparent print:p-0">
                          Sig:
                        </span>
                        {medication.frequency} for {medication.duration}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-end pt-10 mt-10 border-t-2 border-dashed border-mg-border print:border-solid print:border-black">
              <div className="text-center w-80">
                <div className="border-b-4 border-mg-foreground mb-4 h-16 relative">
                  <div className="absolute inset-0 z-0 opacity-10 font-mono text-mg-muted-foreground">
                    ........................
                  </div>
                </div>
                <p className="text-lg font-extrabold text-mg-foreground">
                  Physician Signature
                </p>
                <p className="text-xs text-mg-muted-foreground mt-1 font-medium">
                  State Lic. No: MD-882910
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
