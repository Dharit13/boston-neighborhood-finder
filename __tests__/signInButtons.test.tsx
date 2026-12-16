import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import SignInButtons from "@/app/sign-in/SignInButtons";

const mockSignInWithOAuth = jest.fn();

jest.mock("@/lib/supabase/client", () => ({
  createClient: () => ({
    auth: { signInWithOAuth: mockSignInWithOAuth },
  }),
}));

beforeEach(() => {
  mockSignInWithOAuth.mockReset().mockResolvedValue({
    data: { provider: "google", url: "https://example.com/login" },
    error: null,
  });
});

it("keeps the selected guide and its query together in the Google callback", () => {
  render(<SignInButtons nextPath="/neighborhood/back-bay?view=rent&beds=2" />);
  const button = screen.getByRole("button", { name: /continue with google/i });
  fireEvent.click(button);

  expect(mockSignInWithOAuth).toHaveBeenCalledWith({
    provider: "google",
    options: {
      redirectTo:
        window.location.origin +
        "/auth/callback?next=%2Fneighborhood%2Fback-bay%3Fview%3Drent%26beds%3D2",
    },
  });
  expect(button).toBeDisabled();
  expect(button).toHaveAccessibleName(/redirecting/i);
});

it.each(["returned", "thrown"])(
  "shows a retryable inline message for a %s OAuth error",
  async (failure) => {
    const error = new Error("Sign-in unavailable");
    if (failure === "returned") {
      mockSignInWithOAuth.mockResolvedValueOnce({
        data: { provider: "google", url: null },
        error,
      });
    } else {
      mockSignInWithOAuth.mockRejectedValueOnce(error);
    }
    render(<SignInButtons nextPath="/dashboard" />);
    const button = screen.getByRole("button", { name: /continue with google/i });
    fireEvent.click(button);

    expect(await screen.findByRole("alert")).toHaveTextContent(/try again/i);
    expect(button).toBeEnabled();
    fireEvent.click(button);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    expect(mockSignInWithOAuth).toHaveBeenCalledTimes(2);
    expect(button).toBeDisabled();
  }
);
