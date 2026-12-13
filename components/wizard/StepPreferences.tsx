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
    photo: "/images/neighborhoods/back-bay.jpg",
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
    <div className="space-y-5">
      <div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#1D1F21]">
          Neighborhood feel &amp; weekend life
        </h2>
        <p className="text-sm text-[#5C6166] mt-1">
          Pick the street scenes and hobbies that matter — we boost river paths,
          maker studios, climbing gyms, and walkable markets.
        </p>
      </div>

      {/* Visual Mood-Board Vibe Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {VIBE_OPTIONS.map((vibe) => {
          const isSelected = selected.includes(vibe.label);
          return (
            <button
              key={vibe.label}
              type="button"
              onClick={() => toggleVibe(vibe.label)}
              className={`p-2.5 rounded-xl border text-left transition-all flex items-start gap-3 ${
                isSelected
                  ? "border-[#1B4965] bg-[#EDF4F8] ring-1 ring-[#1B4965]"
                  : "border-[#E8E8E5] bg-white hover:border-[#C5C7C9]"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={vibe.photo}
                alt={vibe.label}
                className="neighborhood-photo w-13 h-13 rounded-lg object-cover flex-shrink-0 mt-0.5"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-sm font-semibold text-[#1D1F21] truncate">
                    {vibe.label}
                  </span>
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 transition-colors ${
                      isSelected
                        ? "bg-[#1B4965] text-white"
                        : "border border-[#D5D7DA] text-transparent"
                    }`}
                  >
                    ✓
                  </span>
                </div>
                <div className="text-[11px] font-medium text-[#1B4965]">
                  {vibe.vibeTag}
                </div>
                <p className="text-xs text-[#5C6166] leading-snug mt-0.5 line-clamp-2">
                  {vibe.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Hobbies Picker */}
      <div className="pt-1">
        <div className="flex items-baseline justify-between mb-2">
          <label className="text-xs font-semibold text-[#5C6166]">
            Hobbies &amp; routines (boosts matching areas)
          </label>
          <span className="text-[11px] text-[#8A8F94]">Select any</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {HOBBY_OPTIONS.map((h) => {
            const active = selectedHobbies.includes(h.id);
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => toggleHobby(h.id)}
                className={`p-2.5 rounded-lg border text-left transition-all ${
                  active
                    ? "border-[#1B4965] bg-[#1B4965] text-white"
                    : "border-[#E8E8E5] bg-white text-[#1D1F21] hover:border-[#C5C7C9]"
                }`}
              >
                <div className="text-xs font-semibold leading-tight">
                  {h.label}
                </div>
                <div
                  className={`text-[10px] mt-0.5 leading-snug ${
                    active ? "text-white/80" : "text-[#8A8F94]"
                  }`}
                >
                  {h.shortHint}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Practical Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
        <button
          type="button"
          role="switch"
          aria-checked={input.avoidCollegeArea}
          onClick={() =>
            onChange({ avoidCollegeArea: !input.avoidCollegeArea })
          }
          className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
            input.avoidCollegeArea
              ? "border-[#1B4965] bg-[#EDF4F8]"
              : "border-[#E8E8E5] bg-white"
          }`}
        >
          <div className="pr-2">
            <div className="text-xs font-semibold text-[#1D1F21]">
              Skip undergrad blocks
            </div>
            <div className="text-[11px] text-[#8A8F94]">
              Filter out dorm-heavy streets
            </div>
          </div>
          <span
            className={`w-9 h-5 rounded-full p-0.5 transition-colors flex-shrink-0 flex items-center ${
              input.avoidCollegeArea ? "bg-[#1B4965]" : "bg-[#D5D7DA]"
            }`}
          >
            <span
              className={`w-4 h-4 rounded-full bg-white shadow-xs transition-transform ${
                input.avoidCollegeArea ? "translate-x-4" : "translate-x-0"
              }`}
            />
          </span>
        </button>

        <button
          type="button"
          role="switch"
          aria-checked={input.needsParking}
          onClick={() => onChange({ needsParking: !input.needsParking })}
          className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
            input.needsParking
              ? "border-[#1B4965] bg-[#EDF4F8]"
              : "border-[#E8E8E5] bg-white"
          }`}
        >
          <div className="pr-2">
            <div className="text-xs font-semibold text-[#1D1F21]">
              Bringing a car
            </div>
            <div className="text-[11px] text-[#8A8F94]">
              Prioritize resident street parking
            </div>
          </div>
          <span
            className={`w-9 h-5 rounded-full p-0.5 transition-colors flex-shrink-0 flex items-center ${
              input.needsParking ? "bg-[#1B4965]" : "bg-[#D5D7DA]"
            }`}
          >
            <span
              className={`w-4 h-4 rounded-full bg-white shadow-xs transition-transform ${
                input.needsParking ? "translate-x-4" : "translate-x-0"
              }`}
            />
          </span>
        </button>
      </div>
    </div>
  );
}
