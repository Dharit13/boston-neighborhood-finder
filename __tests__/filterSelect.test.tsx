import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import FilterSelect from "@/components/gallery/FilterSelect";

const options = [
  { label: "All lines", value: "" },
  { label: "Blue Line", value: "blue", color: "#509eff" },
  { label: "Bus", value: "bus" },
  { label: "Red Line", value: "red" },
];

function setup() {
  const onChange = jest.fn();
  render(<FilterSelect label="Line" display="MBTA" value="" options={options} onChange={onChange} />);
  const trigger = screen.getByRole("combobox", { name: "Line" });
  const key = (key: string) => fireEvent.keyDown(trigger, { key });
  const highlighted = () => document.getElementById(trigger.getAttribute("aria-activedescendant") ?? "");
  return { trigger, key, highlighted, onChange };
}

it("opens on the selected line with either arrow and survives a shortened list", () => {
  const change = jest.fn();
  const view = render(<FilterSelect label="Line" value="red" options={options} onChange={change} />);
  const button = screen.getByRole("combobox");
  fireEvent.keyDown(button, { key: "ArrowUp" });
  expect(document.getElementById(button.getAttribute("aria-activedescendant")!)).toHaveTextContent("Red Line");
  view.rerender(<FilterSelect label="Line" value="" options={options.slice(0, 1)} onChange={change} />);
  fireEvent.keyDown(button, { key: "Enter" });
  expect(change).not.toHaveBeenCalled();
  expect(button).toHaveAttribute("aria-expanded", "false");
});

it("keeps selection unchanged until an option is chosen and focuses the trigger after clicking", () => {
  const { trigger, onChange } = setup();
  expect(trigger).toHaveTextContent("MBTA");
  fireEvent.click(trigger);
  expect(trigger).toHaveAttribute("aria-controls", screen.getByRole("listbox").id);
  expect(screen.getByRole("option", { name: "All lines" })).toHaveAttribute("aria-selected", "true");
  fireEvent.click(screen.getByRole("option", { name: "Blue Line" }));
  expect(onChange).toHaveBeenCalledWith("blue");
  expect(trigger).toHaveFocus();
  expect(trigger).toHaveAttribute("aria-expanded", "false");
});

it("supports non-destructive arrow navigation, Escape, Home, End and Enter", () => {
  const { key, highlighted, onChange } = setup();
  key("ArrowDown");
  key("ArrowDown");
  expect(highlighted()).toHaveTextContent("Blue Line");
  key("Escape");
  expect(screen.queryByRole("listbox")).toBeNull();
  expect(onChange).not.toHaveBeenCalled();
  key(" ");
  key("End");
  expect(highlighted()).toHaveTextContent("Red Line");
  key("Home");
  expect(highlighted()).toHaveTextContent("All lines");
  key("ArrowDown");
  key("Enter");
  expect(onChange).toHaveBeenCalledWith("blue");
});

it("supports multi-character typeahead and Tab selection without trapping focus", () => {
  const { key, highlighted, onChange } = setup();
  key("b");
  key("u");
  expect(highlighted()).toHaveTextContent("Bus");
  expect(key("Tab")).toBe(true);
  expect(onChange).toHaveBeenCalledWith("bus");
  expect(screen.queryByRole("listbox")).toBeNull();
});

it("cycles matching options with repeated keys and dismisses on an outside pointer", () => {
  const { key, highlighted, onChange } = setup();
  key("b");
  key("b");
  expect(highlighted()).toHaveTextContent("Bus");
  fireEvent.pointerDown(document.body);
  expect(screen.queryByRole("listbox")).toBeNull();
  expect(onChange).not.toHaveBeenCalled();
});

it("keeps an edge menu inside the viewport and opens upward when space is tight", () => {
  const { trigger } = setup();
  const viewport = jest.spyOn(document.documentElement, "clientWidth", "get").mockReturnValue(375);
  const top = window.innerHeight - 74;
  try {
    trigger.getBoundingClientRect = () => new DOMRect(265, top, 100, 38);
    fireEvent.click(trigger);
    const list = screen.getByRole("listbox");
    Object.defineProperties(list, {
      offsetWidth: { value: 180 },
      offsetHeight: { value: 160 },
      scrollHeight: { value: 158 },
    });
    fireEvent(window, new Event("resize"));
    expect(list.style.left).toBe("185px");
    expect(list.style.top).toBe(`${top - 166}px`);
  } finally {
    viewport.mockRestore();
  }
});
