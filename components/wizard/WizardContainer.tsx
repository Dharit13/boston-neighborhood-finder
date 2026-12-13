"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import StepAboutYou from "./StepAboutYou";
import StepHousing from "./StepHousing";
import StepCommute from "./StepCommute";
import StepPreferences from "./StepPreferences";

import { isMonthlyIncomeValid, isMaxRentValid } from "@/lib/validation";
import type {
  UserInput,
  OfficeDays,
  SliderValues,
  BudgetPriority,
} from "@/lib/types";

const STEPS = [
  {
    num: "01",
    label: "Budget",
    photo: "/images/neighborhoods/back-bay.jpg",
    spot: "Back Bay & Charles River Esplanade",
  },
  {
    num: "02",
    label: "Apartment",
    photo: "/images/neighborhoods/south-end.jpg",
    spot: "South End Brick Rowhouses",
  },
  {
    num: "03",
    label: "Commute",
    photo: "/images/neighborhoods/cambridge-harvard.jpg",
    spot: "Cambridge · Red Line Corridor",
  },
  {
    num: "04",
    label: "Lifestyle",
    photo: "/images/neighborhoods/brookline.jpg",
    spot: "Coolidge Corner · Brookline",
  },
];

const DEFAULT_SLIDERS: SliderValues = {
  nightlifeVsQuiet: 3,
  urbanVsSuburban: 3,
  trendyVsFamily: 3,
  communityVsPrivacy: 3,
  budgetVsConvenience: 3,
};

const DEFAULT_INPUT: UserInput = {
  ageGroup: "26-29",
  monthlyIncome: 6500,
  roommates: 0,
  livingArrangement: "alone" as const,
  apartmentSize: "1br" as const,
  maxRent: 2500,
  budgetPriority: "balanced" as BudgetPriority,
  officeDays: 0 as OfficeDays,
  officeAddress: null,
  mbtaPreference: [],
  sliders: DEFAULT_SLIDERS,
  selectedVibes: [],
  hobbies: [],
  avoidCollegeArea: false,
  needsParking: false,
};

export default function WizardContainer() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [step, setStep] = useState(0);
  const [input, setInput] = useState<UserInput>(DEFAULT_INPUT);

  useEffect(() => {
    const stored = sessionStorage.getItem("wizardInput");
    if (stored) {
      try {
        const parsed: Partial<UserInput> = JSON.parse(stored);
        if (typeof parsed.roommates === "number") {
          if (parsed.livingArrangement === "own-room") {
            parsed.roommates = 1;
          } else if (parsed.livingArrangement === "shared-room") {
            parsed.roommates = parsed.roommates === 3 ? 3 : 1;
          }
        }
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setInput((prev) => ({ ...prev, ...parsed }));
      } catch {}
    }
    const startStep = parseInt(searchParams.get("step") || "0");
    if (startStep >= 0 && startStep <= 3) {
      setStep(startStep);
    }
  }, [searchParams]);

  const updateInput = (partial: Partial<UserInput>) => {
    setInput((prev) => ({ ...prev, ...partial }));
  };

  const next = () => setStep((s) => Math.min(s + 1, 3));
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const submit = () => {
    sessionStorage.setItem("wizardInput", JSON.stringify(input));
    router.push("/results");
  };

  const canProceed = (): boolean => {
    switch (step) {
      case 0:
        return isMonthlyIncomeValid(input.monthlyIncome);
      case 1:
        return isMaxRentValid(input.maxRent, input.monthlyIncome);
      case 2:
        return input.officeDays <= 2 || !!input.officeAddress;
      case 3:
        return true;
      default:
        return false;
    }
  };

  const currentHero = STEPS[step];

  return (
    <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-8 py-8 lg:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* LEFT COLUMN: Clean Headline + Unobstructed 4:3 Editorial Photograph */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#1B4965]">
              Greater Boston Relocation Guide
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-[-0.025em] text-[#1D1F21] leading-[1.12]">
              Find the Boston neighborhood that fits your daily routine.
            </h1>
            <p className="text-[15px] text-[#5C6166] leading-relaxed max-w-lg">
              Compare 44 neighborhoods across Boston, Cambridge, Somerville, and
              Brookline by monthly rent, exact MBTA transfers, and walk times to
              markets and studios.
            </p>
          </div>

          {/* Unobstructed 4:3 Neighborhood Photograph (Zero dark overlay or text clutter) */}
          <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#EFECE6] ring-1 ring-black/[0.06]">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentHero.photo}
                src={currentHero.photo}
                alt={currentHero.spot}
                initial={{ opacity: 0.25 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="neighborhood-photo w-full h-full object-cover"
              />
            </AnimatePresence>

            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
              <span className="px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-sm text-xs font-semibold text-[#1D1F21] shadow-xs">
                {currentHero.spot}
              </span>
              <Link
                href="/dashboard"
                className="px-3 py-1.5 rounded-lg bg-white/95 hover:bg-white backdrop-blur-sm text-xs font-semibold text-[#1B4965] shadow-xs transition-colors"
              >
                Browse all 44 areas →
              </Link>
            </div>
          </div>

          {/* Quiet Editorial Key Facts Below Image */}
          <div className="grid grid-cols-3 gap-4 pt-1 border-t border-[#E8E8E5]">
            <div>
              <div className="text-sm font-bold text-[#1D1F21]">44 Areas</div>
              <div className="text-xs text-[#5C6166] mt-0.5">
                Real street photography
              </div>
            </div>
            <div>
              <div className="text-sm font-bold text-[#1D1F21]">
                MBTA + Walk
              </div>
              <div className="text-xs text-[#5C6166] mt-0.5">
                Exact line transfers
              </div>
            </div>
            <div>
              <div className="text-sm font-bold text-[#1D1F21]">
                Daily Errands
              </div>
              <div className="text-xs text-[#5C6166] mt-0.5">
                Markets, gyms &amp; landlords
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Clean Structured 4-Step Form */}
        <div className="lg:col-span-6 rounded-2xl bg-[#F7F7F5] border border-[#E8E8E5] p-6 sm:p-8 flex flex-col justify-between">
          <div>
            {/* Minimal Underlined Stepper */}
            <div className="mb-7 border-b border-[#E8E8E5]">
              <div className="grid grid-cols-4 gap-2">
                {STEPS.map((s, i) => {
                  const isCurrent = i === step;
                  const isDone = i < step;
                  return (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => i <= step && setStep(i)}
                      disabled={i > step}
                      className={`pb-3 text-left border-b-2 -mb-[1px] transition-colors ${
                        isCurrent
                          ? "border-[#1B4965] text-[#1D1F21]"
                          : isDone
                          ? "border-[#1B4965]/35 text-[#1D1F21] hover:border-[#1B4965] cursor-pointer"
                          : "border-transparent text-[#8A8F94] cursor-default"
                      }`}
                    >
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-[#8A8F94]">
                        {isDone ? "✓ Done" : `Step ${s.num}`}
                      </span>
                      <span className="text-xs sm:text-[13px] font-semibold">
                        {s.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step Content */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16, ease: "easeOut" }}
              >
                {step === 0 && (
                  <StepAboutYou input={input} onChange={updateInput} />
                )}
                {step === 1 && (
                  <StepHousing input={input} onChange={updateInput} />
                )}
                {step === 2 && (
                  <StepCommute input={input} onChange={updateInput} />
                )}
                {step === 3 && (
                  <StepPreferences input={input} onChange={updateInput} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-between pt-6 mt-8 border-t border-[#E8E8E5]">
            {step > 0 ? (
              <button
                type="button"
                onClick={prev}
                className="px-4 py-2.5 rounded-lg text-sm font-semibold text-[#1D1F21] border border-[#E8E8E5] bg-white hover:bg-[#F4F4F2] transition-colors"
              >
                ← Back
              </button>
            ) : (
              <span className="text-xs text-[#8A8F94]">
                Takes ~30 seconds · no sign-in required
              </span>
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={next}
                disabled={!canProceed()}
                className="px-6 py-2.5 rounded-lg text-sm font-semibold bg-[#1B4965] text-white hover:bg-[#13364B] disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
              >
                Continue →
              </button>
            ) : (
              <button
                type="button"
                onClick={submit}
                className="px-6 py-2.5 rounded-lg text-sm font-semibold bg-[#1B4965] text-white hover:bg-[#13364B] transition-colors"
              >
                See Matched Neighborhoods →
              </button>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
