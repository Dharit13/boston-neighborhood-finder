import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import ChatPanel from "@/components/results/ChatPanel";

jest.mock("next/navigation", () => ({ useRouter: () => ({ push: jest.fn() }) }));
const originalFetch = global.fetch;
afterEach(() => {
  global.fetch = originalFetch;
  sessionStorage.clear();
});

it("opens at the question field and returns keyboard focus to the launcher on Escape", () => {
  render(<ChatPanel userInput={null} recommendations={[]} />);
  fireEvent.click(screen.getByRole("button", { name: /Ask Greater Boston/i }));
  const field = screen.getByRole("textbox", { name: /ask about a neighborhood/i });
  expect(field).toHaveFocus();
  fireEvent.keyDown(field, { key: "Escape" });
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(screen.getByRole("button", { name: /Ask Greater Boston/i })).toHaveFocus();
});

it("gives visitors a useful Q&A error when the service is unavailable", async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 503 });
  render(<ChatPanel userInput={null} recommendations={[]} />);
  fireEvent.click(screen.getByRole("button", { name: /Ask Greater Boston/i }));
  fireEvent.click(screen.getByRole("button", { name: /best value spots/i }));
  expect(await screen.findByText(/unavailable right now/i)).toBeVisible();
  expect(screen.queryByText(/API_KEY|\.env/i)).not.toBeInTheDocument();
});
