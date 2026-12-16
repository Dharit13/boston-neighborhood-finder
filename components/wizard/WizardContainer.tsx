"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image, { getImageProps } from "next/image";
import { Icon } from "@/components/gallery/Artwork";
import styles from "./Wizard.module.css";
import { readSavedInput, saveInput } from "./savedInput";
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

const panorama = "(max-width: 920px), (max-aspect-ratio: 11/10)";
const skyline = getImageProps({
  src: "/images/boston/back-bay-skyline.jpg", alt: "", fill: true, sizes: "100vw",
}).props;

const STEPS = [
  {
    label: "Budget", title: "Find your", highlight: "Boston.",
    photo: "/images/neighborhoods/back-bay.jpg", position: "52% 39%",
    spot: "Back Bay skyline", component: StepAboutYou,
  },
  {
    label: "Apartment", title: "A place to", highlight: "call home.",
    photo: "/images/boston/commonwealth-avenue.jpg", position: "55% 54%",
    spot: "Commonwealth Avenue · Back Bay", component: StepHousing,
  },
  {
    label: "Commute", title: "Your daily", highlight: "route.",
    photo: "/images/boston/zakim-bridge.jpg", position: "61% 53%",
    spot: "Zakim Bridge · Charles River", component: StepCommute,
  },
  {
    label: "Lifestyle", title: "After", highlight: "hours.",
    photo: "/images/neighborhoods/north-end.jpg", position: "51% 48%",
    spot: "Hanover Street · North End", component: StepPreferences,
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

  const [saveFailed, setSaveFailed] = useState(false);

  useEffect(() => {
    const parsed = readSavedInput();
    if (parsed) {
      if (parsed.livingArrangement === "own-room") parsed.roommates = 1;
      if (parsed.livingArrangement === "shared-room") parsed.roommates = parsed.roommates === 3 ? 3 : 1;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setInput((prev) => ({ ...prev, ...parsed }));
    }
    const startStep = parseInt(searchParams.get("step") || "0");
    if (startStep >= 0 && startStep <= 3) {
      setStep(startStep);
    }
  }, [searchParams]);

  const updateInput = (partial: Partial<UserInput>) => {
    setInput((prev) => ({ ...prev, ...partial }));
  };

  const main = useRef<HTMLElement>(null);

  function goTo(index: number) {
    setSaveFailed(false);
    setStep(index);
    main.current?.scrollIntoView?.({ block: "start" });
    main.current?.focus({ preventScroll: true });
  }

  const submit = () => {
    if (!saveInput(input)) {
      setSaveFailed(true);
      return;
    }
    router.push("/results");
  };

  const canProceed = (): boolean => {
    switch (step) {
      case 0:
        return isMonthlyIncomeValid(input.monthlyIncome);
      case 1:
        return isMaxRentValid(input.maxRent, input.monthlyIncome);
      case 2:
        return input.officeDays <= 2 || !!input.officeAddress?.trim();
      case 3:
        return true;
      default:
        return false;
    }
  };

  const current = STEPS[step];
  const Step = current.component;
  const last = step === STEPS.length - 1;

  return (
    <main data-page="matchmaker" ref={main} tabIndex={-1} className={styles.wizard}>
      <div className={styles.scene}>
        {STEPS.map((scene, i) => (
          <picture key={scene.photo}>
            {i === 0 && <source media={panorama} srcSet={skyline.srcSet} sizes={skyline.sizes} />}
            <Image src={scene.photo} alt="" fill data-active={i === step}
              sizes="(max-width: 920px) 100vw, (max-aspect-ratio: 11/10) 100vw, 46vw"
              fetchPriority={i === 0 ? "high" : "low"} loading={i === 0 ? "eager" : "lazy"}
              style={{ objectPosition: scene.position }} />
          </picture>
        ))}
        <h1 key={current.title}>{current.title} <em>{current.highlight}</em></h1>
        <div className={styles.photoFoot}>
          <span><Icon name="pin" size={17} />{current.spot}</span>
          <Link href="/dashboard">Explore 44 areas <Icon name="arrow" size={16} /></Link>
        </div>
      </div>

      <div className={styles.panel}>
        <div className={styles.inner}>
          <nav className={styles.steps} aria-label="Matchmaker steps">
            {STEPS.map((item, i) => (
              <button key={item.label} type="button" onClick={() => goTo(i)}
                disabled={i > step} aria-current={i === step ? "step" : undefined}
                data-done={i < step}>
                <span aria-hidden="true">{i < step ? <Check /> : i + 1}</span>
                {item.label}
              </button>
            ))}
          </nav>
          <div key={current.label} className={styles.content}>
            <Step input={input} onChange={updateInput} />
          </div>
          {saveFailed && (
            <p role="alert" className={styles.error}>
              We couldn’t save your answers. Enable browser storage for this site and try again.
            </p>
          )}
          <div className={styles.actions}>
            {step > 0 ? (
              <button className={styles.back} onClick={() => goTo(step - 1)} type="button">
                <Icon name="left" size={18} />Back
              </button>
            ) : (
              <span>Step 1 of 4</span>
            )}
            <button type="button" className={styles.primary} disabled={!canProceed()}
              onClick={last ? submit : () => goTo(step + 1)}>
              {last ? "See matches" : "Continue"} <Icon name={last ? "arrow" : "right"} size={19} />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

function Check() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
      strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4 4L19 6" /></svg>
  );
}
