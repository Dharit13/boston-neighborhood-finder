import { planMbtaTrip, resolveDestinationCoords } from "@/lib/mbtaTransit";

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
