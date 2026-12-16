import type { UserInput } from "@/lib/types";
import { isMaxRentValid, isMonthlyIncomeValid } from "@/lib/validation";

// Saved forms can outlive the version that wrote them. Never treat partial
// data or a blocked storage read as a complete, personalized questionnaire.
export function readSavedInput(): UserInput | null {
  try {
    const raw = sessionStorage.getItem("wizardInput");
    if (!raw) return null;
    const input: UserInput = JSON.parse(raw);
    if (!input || !Number.isFinite(input.monthlyIncome) || !isMonthlyIncomeValid(input.monthlyIncome)
      || !Number.isFinite(input.maxRent) || !isMaxRentValid(input.maxRent, input.monthlyIncome)
      || !input.sliders || !Array.isArray(input.mbtaPreference) || !Array.isArray(input.selectedVibes)
      || (input.hobbies != null && !Array.isArray(input.hobbies))
      || (input.officeAddress != null && typeof input.officeAddress !== "string")) return null;
    return input;
  } catch {
    return null;
  }
}

export function saveInput(input: UserInput): boolean {
  try {
    sessionStorage.setItem("wizardInput", JSON.stringify(input));
    return true;
  } catch {
    return false;
  }
}
