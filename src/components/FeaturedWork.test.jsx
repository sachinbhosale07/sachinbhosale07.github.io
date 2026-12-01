import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import FeaturedWork from "./FeaturedWork";
import DatePlayground from "./DatePlayground";

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  HTMLDialogElement.prototype.close = function () { this.open = false; this.dispatchEvent(new Event("close")); };
});

test("filters switch between featured work, plugin work and the full project collection", () => {
  render(<FeaturedWork />);
  expect(screen.getByRole("status")).toHaveTextContent("9 projects");
  fireEvent.click(screen.getByRole("button", {name:"Plugins",exact:true}));
  expect(screen.getByRole("status")).toHaveTextContent("6 projects");
  expect(screen.getByRole("heading",{name:"Dynamic SEO Dates",exact:true})).toBeInTheDocument();
  expect(screen.queryByRole("heading",{name:"My Fitness Buddy",exact:true})).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:"All work",exact:true}));
  expect(screen.getByRole("status")).toHaveTextContent("15 projects");
  expect(screen.getByRole("heading",{name:"AFFMashup",exact:true})).toBeInTheDocument();
  expect(screen.queryByText("Conference Nights")).not.toBeInTheDocument();
});
test("case studies display their real release status and restore background scrolling on close", () => {
  render(<FeaturedWork />);
  fireEvent.click(screen.getByRole("button",{name:/Read Seller Tools Hub case study/}));
  expect(screen.getByRole("dialog")).toHaveAttribute("open");
  expect(screen.getByText(/verified in a local production build/)).toBeInTheDocument();
  expect(document.body.style.overflow).toBe("hidden");
  fireEvent.click(screen.getByRole("button",{name:"Close case study"}));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  expect(document.body.style.overflow).not.toBe("hidden");
});
test("skill evidence opens the right case study and restores focus to its trigger", () => {
  render(<FeaturedWork />);
  const evidence = screen.getByRole("button",{name:"See secure data work in My Fitness Buddy",exact:true});
  fireEvent.click(evidence);
  expect(screen.getByRole("dialog")).toHaveAccessibleName("My Fitness Buddy");
  expect(screen.getByText(/PostgreSQL migrations, Supabase Auth and row-level security/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button",{name:"Close case study",exact:true}));
  expect(evidence).toHaveFocus();
  expect(screen.getByRole("link",{name:"View this portfolio's build pipeline",exact:true})).toHaveAttribute("href","https://github.com/sachinbhosale07/sachinbhosale07.github.io/actions");
});
test("playground reacts to date changes and validates the countdown target", () => {
  render(<DatePlayground />);
  fireEvent.change(screen.getByLabelText("Preview date"),{target:{value:"2027-01-01"}});
  expect(screen.getByText("Best WordPress tools for 2027")).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Choose a shortcode"),{target:{value:"daysuntil"}});
  fireEvent.change(screen.getByLabelText("Milestone date"),{target:{value:"2027-01-03"}});
  expect(screen.getByText("2 days until your next milestone")).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText("Milestone date"),{target:{value:""}});
  expect(screen.getByRole("button",{name:"Copy shortcode"})).toBeDisabled();
});
