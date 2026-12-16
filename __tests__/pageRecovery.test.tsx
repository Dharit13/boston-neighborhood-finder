import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import NotFound from "@/app/not-found";
import SignInPage from "@/app/sign-in/page";

jest.mock("server-only", () => ({}), { virtual: true });
jest.mock("@/lib/userCount", () => ({ getTotalUserCount: async () => null }));
jest.mock("@/components/gallery/NeighborhoodGallery", () => () => null);
jest.mock("next/navigation", () => ({ notFound: () => { throw new Error("Unknown destination"); } }));

it("gives a visitor with a missing page a way back to the guide and the homepage", () => {
  render(<NotFound />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/find that page/i);
  expect(screen.getByRole("link", { name: /City Guide/i })).toHaveAttribute("href", "/guide");
  expect(screen.getByRole("link", { name: /home/i })).toHaveAttribute("href", "/");
});

it.each(["/missing-page", "/neighborhood/unknown-place"])("does not present sign-in for a missing page at %s", async next => {
  await expect(SignInPage({ searchParams: Promise.resolve({ next }) })).rejects.toThrow("Unknown destination");
});

it.each(["/", "/dashboard", "/matchmaker?step=2", "/results?spot=back-bay", "/guide#passes", "/neighborhood/back-bay"])(
  "keeps a valid return destination at %s", async next => {
    const page = await SignInPage({ searchParams: Promise.resolve({ next }) });
    expect(page.props.guest.next).toBe(next);
  }
);
