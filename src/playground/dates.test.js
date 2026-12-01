import { parseCalendarDate, previewDateShortcode } from "./dates";

test("calendar input rejects impossible dates while accepting leap day", () => {
  expect(parseCalendarDate("2026-02-29")).toBeNull();
  expect(parseCalendarDate("2028-02-29")).not.toBeNull();
  expect(parseCalendarDate("2026-13-01")).toBeNull();
  expect(previewDateShortcode("date", "", "")).toBeNull();
});
test("years and month names follow the chosen date across a year boundary", () => {
  expect(previewDateShortcode("nyear", "2026-12-31").value).toBe("2027");
  expect(previewDateShortcode("year", "2027-01-01").value).toBe("2027");
  expect(previewDateShortcode("month", "2027-01-01").value).toBe("January");
});
test("countdowns use calendar days and clamp passed milestones at zero", () => {
  expect(previewDateShortcode("daysuntil", "2026-12-31", "2027-01-01").value).toBe("1");
  expect(previewDateShortcode("daysuntil", "2026-03-07", "2026-03-09").value).toBe("2");
  expect(previewDateShortcode("daysuntil", "2026-12-02", "2026-12-01").value).toBe("0");
  expect(previewDateShortcode("daysuntil", "2026-12-01", "2026-02-30")).toBeNull();
});
test("Black Friday uses the Friday after the fourth November Thursday", () => {
  expect(previewDateShortcode("blackfriday", "2026-01-01").value).toBe("November 27, 2026");
  expect(previewDateShortcode("blackfriday", "2027-12-31").value).toBe("November 26, 2027");
});
