import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import WizardContainer from "@/components/wizard/WizardContainer";

const mockPush = jest.fn();
const mockParams = new URLSearchParams();
jest.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush }),
  useSearchParams: () => mockParams,
}));
jest.mock("@react-google-maps/api", () => ({
  useJsApiLoader: () => ({ isLoaded: false }),
}));

const click = async (name: RegExp) => fireEvent.click(await screen.findByRole("button", { name }));
const next = () => screen.getByRole("button", { name: /continue/i });
const field = (id: string) => screen.findByLabelText(/.+/, { selector: "#" + id });
const enter = async (id: string, value: string) =>
  fireEvent.change(await field(id), { target: { value } });

beforeEach(() => {
  sessionStorage.clear();
  mockPush.mockClear();
});

it("requires valid income, affordable rent and a destination for full-time commuting", async () => {
  render(<WizardContainer />);
  await enter("monthly-income", "");
  expect(next()).toBeDisabled();
  await enter("monthly-income", "5200");
  fireEvent.click(next());
  await enter("max-rent", "5200");
  expect(next()).toBeDisabled();
  await enter("max-rent", "1900");
  fireEvent.click(next());
  await click(/5 days/i);
  expect(next()).toBeDisabled();
  await click(/financial district/i);
  expect(next()).toBeEnabled();
  expect(mockPush).not.toHaveBeenCalled();
});

it("keeps choices across Back and Continue and sends the completed questionnaire to results", async () => {
  render(<WizardContainer />);
  await click(/30[–-]35/);
  await enter("monthly-income", "7200");
  fireEvent.click(next());
  await enter("max-rent", "2100");
  await click(/back/i);
  expect(await field("monthly-income")).toHaveDisplayValue(/7,?200/);
  fireEvent.click(next());
  expect(await field("max-rent")).toHaveDisplayValue(/2,?100/);
  fireEvent.click(next());
  await click(/5 days/i);
  await click(/financial district/i);
  await click(/orange line/i);
  fireEvent.click(next());
  fireEvent.click(await screen.findByText("City Life"));
  await click(/see match/i);

  expect(JSON.parse(sessionStorage.getItem("wizardInput") ?? "null")).toMatchObject({
    ageGroup: "30-35",
    monthlyIncome: 7200,
    maxRent: 2100,
    officeDays: 5,
    officeAddress: "Financial District",
    mbtaPreference: ["orange"],
    selectedVibes: ["City Life"],
  });
  expect(mockPush).toHaveBeenCalledWith("/results");
});

it("keeps the form available when browser storage is disabled", async () => {
  const blocked = () => { throw new DOMException("Blocked", "SecurityError"); };
  const read = jest.spyOn(Storage.prototype, "getItem").mockImplementation(blocked);
  const write = jest.spyOn(Storage.prototype, "setItem").mockImplementation(blocked);
  try {
    render(<WizardContainer />);
    for (let i = 0; i < 3; i++) fireEvent.click(next());
    await click(/see match/i);
    expect(await screen.findByRole("alert")).toHaveTextContent(/storage/i);
    expect(mockPush).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: /see match/i })).toBeEnabled();
  } finally {
    read.mockRestore();
    write.mockRestore();
  }
});
