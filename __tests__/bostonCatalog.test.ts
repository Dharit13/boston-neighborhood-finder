import { bostonCatalog } from "@/lib/bostonCatalog";
import { matchItems } from "@/lib/bostonSearch";
import { existsSync } from "node:fs";
jest.mock("server-only", () => ({}), { virtual: true });

const catalog = bostonCatalog("2026-12-15");
it("prioritizes the activity and area over a mention in a tip", () => {
  expect(matchItems(catalog, "coffee in back bay")[0].title).toMatch(/café|coffee/i);
  expect(matchItems(catalog, "universities").some(item => item.title === "Harvard University")).toBe(true);
});
it("has unique save IDs, local images, safe destinations and all neighborhoods", () => {
  expect(catalog.filter(item => item.category === "Neighborhoods")).toHaveLength(44);
  const ids = catalog.map(item => item.id);
  expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
  expect(catalog.filter(item => !/^(https?:\/\/|\/[^/])/.test(item.href)).map(item => item.href)).toEqual([]);
  expect(catalog.filter(item => item.image && !existsSync("public" + item.image)).map(item => item.image)).toEqual([]);
});
it.each([
  ["orange line state", "area:financial-district"], ["coffee downtown crossing", "where:george-howell-godfrey"],
  ["ivy harvard", "education:Harvard University"], ["free", "scene:"], ["museum pass", "museum:"],
  ["urgent care", "care:"], ["moving truck", "moving:"], ["regular gas", "guide:today"],
  ["modern pastry", "scene:modern-pastry"], ["high street", "resource:/food-halls#"],
])("finds %s", (query, prefix) => {
  expect(matchItems(catalog.filter(item => !item.past),query).some(item => item.id.startsWith(prefix))).toBe(true);
});
