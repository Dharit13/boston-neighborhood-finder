import { matchItems } from "@/lib/bostonSearch";

it("matches all terms across accented names, locations and aliases and prioritizes exact titles", () => {
  const cafe = {id:"where:cafe", title:"Caffè Vittoria", href:"/where-to-go", category:"Food & drink", detail:"North End", keywords:"coffee café"};
  const place = { ...cafe, id:"area:north-end", title:"North End", category:"Neighborhoods" };
  expect(matchItems([cafe,place], "north end")[0]).toBe(place);
  expect(matchItems([cafe], "north caffe")).toEqual([cafe]);
  expect(matchItems([cafe], "cafe fenway")).toEqual([]);
});
