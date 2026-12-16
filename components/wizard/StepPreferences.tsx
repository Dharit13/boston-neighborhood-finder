import Image from "next/image";
import styles from "./Wizard.module.css";
import type { UserInput, SliderValues, HobbyId } from "@/lib/types";
import { HOBBY_OPTIONS } from "@/lib/neighborhoodExtras";

interface Props {
  input: UserInput;
  onChange: (partial: Partial<UserInput>) => void;
}

const VIBE_OPTIONS: {
  label: string;
  vibeTag: string;
  photo: string;
  description: string;
  sliders: SliderValues;
}[] = [
  {
    label: "City Life",
    vibeTag: "patios · brownstones · walkable",
    photo: "/images/neighborhoods/south-end.jpg",
    description:
      "Bustling dinner spots, corner espresso bars, and lively evening sidewalks.",
    sliders: {
      nightlifeVsQuiet: 1,
      urbanVsSuburban: 1,
      trendyVsFamily: 2,
      communityVsPrivacy: 4,
      budgetVsConvenience: 4,
    },
  },
  {
    label: "Young Professional",
    vibeTag: "run clubs · studios · T-access",
    photo: "/images/boston/charles-river.jpg",
    description:
      "Boutique fitness, river paths, and direct subway access without dorm noise.",
    sliders: {
      nightlifeVsQuiet: 2,
      urbanVsSuburban: 2,
      trendyVsFamily: 2,
      communityVsPrivacy: 3,
      budgetVsConvenience: 3,
    },
  },
  {
    label: "Quiet & Cozy",
    vibeTag: "leafy · bakeries · porches",
    photo: "/images/neighborhoods/jamaica-plain.jpg",
    description:
      "Tree-lined streets, independent bookshops, weekend markets, and calm nights.",
    sliders: {
      nightlifeVsQuiet: 4,
      urbanVsSuburban: 4,
      trendyVsFamily: 4,
      communityVsPrivacy: 3,
      budgetVsConvenience: 2,
    },
  },
  {
    label: "Social Butterfly",
    vibeTag: "live music · breweries · social",
    photo: "/images/neighborhoods/fenway-kenmore.jpg",
    description:
      "Concert rooms, taproom patios, trivia nights, and high-energy blocks.",
    sliders: {
      nightlifeVsQuiet: 1,
      urbanVsSuburban: 1,
      trendyVsFamily: 1,
      communityVsPrivacy: 1,
      budgetVsConvenience: 4,
    },
  },
  {
    label: "Commute First",
    vibeTag: "direct T · shortest ride",
    photo: "/images/neighborhoods/cambridge-kendall.jpg",
    description:
      "Shortest possible morning transit so you reclaim an hour every weekday.",
    sliders: {
      nightlifeVsQuiet: 3,
      urbanVsSuburban: 3,
      trendyVsFamily: 3,
      communityVsPrivacy: 3,
      budgetVsConvenience: 5,
    },
  },
  {
    label: "Family Friendly",
    vibeTag: "parks · space · residential",
    photo: "/images/neighborhoods/brookline.jpg",
    description:
      "Olmsted parks, top safety scores, larger floorplans, and quiet evenings.",
    sliders: {
      nightlifeVsQuiet: 5,
      urbanVsSuburban: 4,
      trendyVsFamily: 5,
      communityVsPrivacy: 2,
      budgetVsConvenience: 2,
    },
  },
];

function averageSliders(vibes: typeof VIBE_OPTIONS): SliderValues {
  if (vibes.length === 0) {
    return {
      nightlifeVsQuiet: 3,
      urbanVsSuburban: 3,
      trendyVsFamily: 3,
      communityVsPrivacy: 3,
      budgetVsConvenience: 3,
    };
  }
  const sum = {
    nightlifeVsQuiet: 0,
    urbanVsSuburban: 0,
    trendyVsFamily: 0,
    communityVsPrivacy: 0,
    budgetVsConvenience: 0,
  };
  for (const v of vibes) {
    sum.nightlifeVsQuiet += v.sliders.nightlifeVsQuiet;
    sum.urbanVsSuburban += v.sliders.urbanVsSuburban;
    sum.trendyVsFamily += v.sliders.trendyVsFamily;
    sum.communityVsPrivacy += v.sliders.communityVsPrivacy;
    sum.budgetVsConvenience += v.sliders.budgetVsConvenience;
  }
  const n = vibes.length;
  return {
    nightlifeVsQuiet: sum.nightlifeVsQuiet / n,
    urbanVsSuburban: sum.urbanVsSuburban / n,
    trendyVsFamily: sum.trendyVsFamily / n,
    communityVsPrivacy: sum.communityVsPrivacy / n,
    budgetVsConvenience: sum.budgetVsConvenience / n,
  };
}

function computeVibeStrength(vibes: typeof VIBE_OPTIONS): number | undefined {
  if (vibes.length <= 1) return undefined;
  let maxStrength = 0;
  for (const v of vibes) {
    const devs = [
      Math.abs(v.sliders.nightlifeVsQuiet - 3),
      Math.abs(v.sliders.urbanVsSuburban - 3),
      Math.abs(v.sliders.trendyVsFamily - 3),
      Math.abs(v.sliders.communityVsPrivacy - 3),
    ];
    const avg = devs.reduce((a, b) => a + b, 0) / 4;
    maxStrength = Math.max(maxStrength, avg / 2);
  }
  return maxStrength;
}

export default function StepPreferences({ input, onChange }: Props) {
  const selected = input.selectedVibes ?? [];
  const selectedHobbies = input.hobbies ?? [];

  const toggleVibe = (label: string) => {
    const next = selected.includes(label)
      ? selected.filter((l) => l !== label)
      : [...selected, label];
    const matchedVibes = VIBE_OPTIONS.filter((v) => next.includes(v.label));
    onChange({
      selectedVibes: next,
      sliders: averageSliders(matchedVibes),
      vibeStrength: computeVibeStrength(matchedVibes),
    });
  };

  const toggleHobby = (id: HobbyId) => {
    const next = selectedHobbies.includes(id)
      ? selectedHobbies.filter((h) => h !== id)
      : [...selectedHobbies, id];
    onChange({ hobbies: next });
  };

  return (
    <div className={styles.form}>
      <div className={styles.intro}>
        <h2>What feels like home?</h2>
        <p>Pick as many neighborhood styles and activities as you like.</p>
      </div>
      <div className={styles.vibes} role="group" aria-label="Neighborhood styles">
        {VIBE_OPTIONS.map(vibe => (
          <button key={vibe.label} type="button" aria-pressed={selected.includes(vibe.label)}
            onClick={() => toggleVibe(vibe.label)} title={vibe.description}>
            <Image src={vibe.photo} alt="" fill sizes="(max-width: 920px) 45vw, 300px" />
            <strong>{vibe.label}</strong>
            <span>{vibe.vibeTag}</span>
          </button>
        ))}
      </div>
      <fieldset>
        <legend>Hobbies &amp; routines</legend>
        <div className={styles.hobbies}>
          {HOBBY_OPTIONS.map(hobby => (
            <button key={hobby.id} type="button" aria-pressed={selectedHobbies.includes(hobby.id)}
              onClick={() => toggleHobby(hobby.id)} title={hobby.shortHint}>{hobby.label}</button>
          ))}
        </div>
      </fieldset>
      <div className={styles.switches}>
        <button type="button" role="switch" aria-checked={input.avoidCollegeArea}
          onClick={() => onChange({ avoidCollegeArea: !input.avoidCollegeArea })}>
          Skip undergrad blocks<span />
        </button>
        <button type="button" role="switch" aria-checked={input.needsParking}
          onClick={() => onChange({ needsParking: !input.needsParking })}>
          Bringing a car<span />
        </button>
      </div>
    </div>
  );
}
