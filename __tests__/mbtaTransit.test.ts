import { MBTA_BRANCHES, planMbtaTrip, resolveDestinationCoords } from "@/lib/mbtaTransit";
import { MBTA_STOPS } from "@/lib/mbtaStops";

describe("mbtaTransit routing & transfer planner", () => {
  it("plans a direct single-line Red Line trip from Davis Sq to Kendall/MIT", async () => {
    const dest = await resolveDestinationCoords("Kendall Square");
    expect(dest).not.toBeNull();
    // Davis Square centroid
    const plan = planMbtaTrip(42.3967, -71.1218, [], dest!);
    expect(plan.boardStation.line).toBe("red");
    expect(plan.boardStation.name).toBe("Davis");
    expect(plan.exitStation.name).toBe("Kendall/MIT");
    expect(plan.transfers).toHaveLength(0);
    expect(plan.totalMinutes).toBeGreaterThan(10);
    expect(plan.totalMinutes).toBeLessThan(30);
  });

  it("plans a transfer trip from Davis Sq (Red) to Northeastern University (Green/Orange)", async () => {
    const dest = await resolveDestinationCoords("Northeastern University");
    const plan = planMbtaTrip(42.3967, -71.1218, [], dest!);
    expect(plan.boardStation.line).toBe("red");
    expect(plan.transfers.length).toBeGreaterThanOrEqual(1);
    expect(["Park Street", "Downtown Crossing"]).toContain(
      plan.transfers[0].station
    );
    expect(["Northeastern University", "Ruggles", "Symphony"]).toContain(
      plan.exitStation.name
    );
  });

  it("includes a feeder bus when neighborhood is >1.15mi from nearest subway", async () => {
    const dest = await resolveDestinationCoords("Financial District");
    // Watertown Square centroid
    const plan = planMbtaTrip(42.3656, -71.185, ["71", "504"], dest!);
    expect(plan.busFeeder).not.toBeNull();
    expect(plan.busFeeder?.route).toBe("71");
    expect(plan.exitStation.name).toBeDefined();
  });
});

describe("MBTA system map", () => {
  it.each([
    ["State", ["orange", "blue"]],
    ["Downtown Crossing", ["red", "orange"]],
    ["Haymarket", ["orange", "green"]],
    ["North Station", ["orange", "green"]],
    ["Park Street", ["red", "green"]],
    ["Government Center", ["blue", "green"]],
    ["Ashmont", ["red", "mattapan"]],
    ["South Station", ["red", "silver"]],
    ["Airport", ["blue", "silver"]],
    ["Massachusetts Avenue", ["orange"]],
  ] as const)("shows every rapid transit line at %s exactly once", (name, lines) => {
    const stops = MBTA_BRANCHES.flatMap((branch) =>
      branch.stops.filter((stop) => stop.name === name)
    );
    expect(stops[0].lines).toEqual(lines);
    expect(new Set(stops.map(stop => stop.id)).size).toBe(1);
  });

  it("maps the canonical Green Line branches and Red Line endpoints", () => {
    const endpoints = MBTA_BRANCHES.filter((b) => ["green", "red", "mattapan"].includes(b.line))
      .map((b) => [b.stops[0].name, b.stops[b.stops.length - 1].name]);
    expect(endpoints).toEqual(expect.arrayContaining([
      ["Government Center", "Boston College"], ["Government Center", "Cleveland Circle"],
      ["Union Square", "Riverside"], ["Medford/Tufts", "Heath Street"],
      ["Alewife", "Braintree"], ["Alewife", "Ashmont"], ["Ashmont", "Mattapan"],
    ]));
  });

  it("keeps SL3 to Chelsea separate from the SL1 airport terminal loop", () => {
    const sl3 = MBTA_BRANCHES.find(b => b.name.startsWith("SL3"));
    expect(sl3?.stops.map(s => s.name)).toEqual([
      "South Station", "Courthouse", "World Trade Center", "Silver Line Way", "Airport",
      "Eastern Avenue", "Box District", "Bellingham Square", "Chelsea",
    ]);
  });

  it("resolves the downtown destinations to their own stations", async () => {
    for (const [label, id] of [["Downtown Crossing", "place-dwnxg"], ["Financial District", "place-state"]]) {
      const { lat, lng } = MBTA_STOPS[id];
      expect(await resolveDestinationCoords(label)).toMatchObject({ lat, lng });
    }
  });

  it("rides the Orange Line between State and Downtown Crossing", () => {
    const start = MBTA_STOPS["place-state"];
    const plan = planMbtaTrip(start.lat, start.lng, [], {
      label: "Downtown Crossing", ...MBTA_STOPS["place-dwnxg"],
    });
    expect(plan.legs).toMatchObject([{
      line: "orange", fromStation: "State", toStation: "Downtown Crossing", stops: 1,
    }]);
  });

  it("changes branches at JFK/UMass between Ashmont and Braintree", () => {
    const start = MBTA_STOPS["place-asmnl"];
    const plan = planMbtaTrip(start.lat, start.lng, [], {
      label: "Braintree", ...MBTA_STOPS["place-brntn"],
    });
    expect(plan.transfers.map(t => t.station)).toEqual(["JFK/UMass"]);
    expect(plan.routeSummary).toContain("Braintree branch");
  });

  it("requires an Ashmont transfer when taking the Mattapan Line downtown", () => {
    const start = MBTA_STOPS["place-matt"];
    const plan = planMbtaTrip(start.lat, start.lng, [], {
      label: "South Station", ...MBTA_STOPS["place-sstat"],
    });
    expect(plan.transfers).toContainEqual(expect.objectContaining({
      station: "Ashmont", fromLine: "mattapan", toLine: "red",
    }));
  });
});

describe("destination lookup", () => {
  const originalFetch = global.fetch;
  afterEach(() => { global.fetch = originalFetch; });

  it("does not use Downtown Crossing when a destination cannot be located", async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => [] });
    expect(await resolveDestinationCoords("Unmapped office")).toBeNull();
    global.fetch = jest.fn().mockRejectedValue(new Error("Offline"));
    expect(await resolveDestinationCoords("Unmapped office")).toBeNull();
  });

  it("distinguishes Summit Avenue from MIT and Harvard Medical from Harvard Square", async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => [{ lat: "42.34", lon: "-71.13" }] });
    expect(await resolveDestinationCoords("Summit Avenue, Brookline")).toMatchObject({ lat: 42.34, lng: -71.13 });
    expect(await resolveDestinationCoords("Harvard Medical School")).toMatchObject({ lat: 42.336, lng: -71.1001 });
    expect(await resolveDestinationCoords("MIT")).toMatchObject({ lat: 42.3625, lng: -71.0862 });
  });
});
