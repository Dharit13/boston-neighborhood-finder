import { Suspense } from "react";
import WizardContainer from "@/components/wizard/WizardContainer";

export const metadata = {
  title: "Neighborhood Matchmaker — Greater Boston",
  description: "Find Greater Boston neighborhoods that fit your budget, commute and lifestyle.",
};

export default function MatchmakerPage() {
  return (
    <Suspense>
      <WizardContainer />
    </Suspense>
  );
}
