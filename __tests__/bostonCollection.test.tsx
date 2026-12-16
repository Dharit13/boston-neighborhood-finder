import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import SaveButton from "@/components/saved/SaveButton";
import { useCollection } from "@/components/saved/collection";

function State() {
  const { ids, plans } = useCollection();
  return <output>{[...ids, ...plans.map(p => p.title)].join(",")}</output>;
}
beforeEach(() => localStorage.clear());

it("merges the five existing lists and writes removals back to the right list", () => {
  for (const key of ["saved", "cheering", "where-to-go", "resources", "scene"])
    localStorage.setItem("greater-boston:" + key, '["original"]');
  render(<><State/><SaveButton item={{id:"area:original", title:"Cambridge", category:"Neighborhoods", href:"/neighborhood/cambridge"}}/></>);
  const state = screen.getByRole("status");
  for (const scope of ["area", "team", "where", "resource", "scene"]) expect(state).toHaveTextContent(scope + ":original");
  fireEvent.click(screen.getByRole("button", { name: "Unsave Cambridge" }));
  expect(localStorage.getItem("greater-boston:saved")).toEqual("[]");
  expect(state).not.toHaveTextContent("area:original");
  expect(state).toHaveTextContent("where:original");
});

it("reopens an exact plan after remount and ignores unsafe saved links", () => {
  localStorage.setItem("greater-boston:plans", '[{"id":"weekend:bad","title":"Bad","href":"javascript:alert(1)"}]');
  const plan = { id: "weekend:art", title:"Art day", href:"/weekend?theme=art", category:"Weekend plan" };
  const view = render(<SaveButton item={plan}/>);
  fireEvent.click(screen.getByRole("button"));
  view.unmount();
  render(<><State/><SaveButton item={plan}/></>);
  expect(screen.getByRole("status")).toHaveTextContent(/^Art day$/);
  fireEvent.click(screen.getByRole("button", { name:"Unsave Art day" }));
  expect(screen.getByRole("status")).toBeEmptyDOMElement();
});
