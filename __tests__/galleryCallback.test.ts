/**
 * @jest-environment node
 */
import { NextRequest } from "next/server";
import { GET } from "@/app/auth/callback/route";

const mockExchange = jest.fn();
jest.mock("@/lib/supabase/server", () => ({
  createClient: async () => ({
    auth: { exchangeCodeForSession: mockExchange },
  }),
}));

const origin = "https://guide.example.com";
const guide = "/neighborhood/back-bay?view=rent&beds=2";
const callback = `${origin}/auth/callback?next=${encodeURIComponent(guide)}`;

beforeEach(() => {
  mockExchange.mockReset();
});

it("keeps the selected guide when Google returns without a code", async () => {
  const response = await GET(new NextRequest(callback));
  const retry = new URL(response.headers.get("location")!);
  expect(retry.origin + retry.pathname).toBe(`${origin}/sign-in`);
  expect(retry.searchParams.get("error")).toBe("missing_code");
  expect(retry.searchParams.get("next")).toBe(guide);
  expect(mockExchange).not.toHaveBeenCalled();
});

it("keeps the selected guide for retry after a failed exchange", async () => {
  mockExchange.mockResolvedValue({ error: new Error("Expired code") });
  const response = await GET(new NextRequest(`${callback}&code=expired`));
  const retry = new URL(response.headers.get("location")!);
  expect(retry.origin + retry.pathname).toBe(`${origin}/sign-in`);
  expect(retry.searchParams.get("error")).toBe("oauth_failed");
  expect(retry.searchParams.get("next")).toBe(guide);
  expect(retry.searchParams.has("code")).toBe(false);
});

it("returns to the guide with its original query after sign-in", async () => {
  mockExchange.mockResolvedValue({ error: null });
  const response = await GET(new NextRequest(`${callback}&code=valid`));
  expect(mockExchange).toHaveBeenCalledWith("valid");
  expect(response.headers.get("location")).toBe(origin + guide);
});

it("uses the validated fallback for a nonlocal retry destination", async () => {
  const response = await GET(
    new NextRequest(`${origin}/auth/callback?next=https://other.example.com/`)
  );
  const retry = new URL(response.headers.get("location")!);
  expect(retry.searchParams.get("next")).toBe("/");
});
