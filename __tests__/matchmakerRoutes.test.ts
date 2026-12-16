/**
 * @jest-environment node
 */
import { NextRequest } from "next/server";
import { proxy } from "@/proxy";

const mockGetUser = jest.fn();
jest.mock("@supabase/ssr", () => ({
  createServerClient: () => ({ auth: { getUser: mockGetUser } }),
}));

const origin = "https://guide.example.com";
const visit = (path: string) => proxy(new NextRequest(origin + path));
const originalEnv = process.env;
beforeEach(() => {
  process.env = { ...originalEnv, NEXT_PUBLIC_SUPABASE_URL: origin, NEXT_PUBLIC_SUPABASE_ANON_KEY: "test" };
  mockGetUser.mockReset().mockResolvedValue({ data: { user: null } });
});
afterEach(() => { process.env = originalEnv; });

it("allows the homepage while protecting personalized matches", async () => {
  expect((await visit("/")).headers.get("location")).toBeNull();
  const login = new URL((await visit("/matchmaker")).headers.get("location")!);
  expect(login.pathname).toBe("/sign-in");
  expect(login.searchParams.get("next")).toBe("/matchmaker");
  mockGetUser.mockResolvedValue({ data: { user: { id: "member" } } });
  expect((await visit("/matchmaker")).headers.get("location")).toBeNull();
});

it.each([0, 1, 2, 3])("keeps legacy step %i through migration and sign-in", async step => {
  const destination = "/matchmaker?step=" + step;
  expect((await visit("/?step=" + step)).headers.get("location")).toBe(origin + destination);
  const login = new URL((await visit(destination)).headers.get("location")!);
  expect(login.searchParams.get("next")).toBe(destination);
});

it("keeps unrelated and invalid queries on the public homepage", async () => {
  for (const query of ["?from=guide", "?step=9", "?step=3abc"]) {
    expect((await visit("/" + query)).headers.get("location")).toBeNull();
  }
});

it("keeps the local guest preview open and sends Explore to the gallery", async () => {
  delete process.env.NEXT_PUBLIC_SUPABASE_URL;
  expect((await visit("/?step=3")).headers.get("location")).toBe(origin + "/matchmaker?step=3");
  expect((await visit("/matchmaker?step=3")).headers.get("location")).toBeNull();
  expect((await visit("/sign-in")).headers.get("location")).toBe(origin + "/dashboard");
  expect(mockGetUser).not.toHaveBeenCalled();
});
