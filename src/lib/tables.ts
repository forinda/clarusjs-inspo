// Data-table logic shared by the table variants: paging a list, header checkbox state, attendance summaries and
// subject-enrolment rules. Plain functions, so scripts/tables.check.ts can test them without a browser.

export const pageSlice = <T>(list: T[], page: number, size: number) =>
  list.slice((page - 1) * size, page * size);

export const pageCount = (count: number, size: number) =>
  Math.max(1, Math.ceil(count / size));

/** Header checkbox for the rows on screen: all of them picked, some, or none. */
export const headState = (visible: string[], picked: Set<string>) => {
  const n = visible.filter((id) => picked.has(id)).length;
  return n === 0 ? "none" : n === visible.length ? "all" : "some";
};

/** Toggle every visible row: if all are picked, unpick them; otherwise pick them all. Returns a new set. */
export const toggleVisible = (visible: string[], picked: Set<string>) => {
  const next = new Set(picked);
  const all = headState(visible, picked) === "all";
  for (const id of visible) all ? next.delete(id) : next.add(id);
  return next;
};

export type Mark = "present" | "late" | "absent" | "leave" | "";
export const marks: { id: Exclude<Mark, "">; label: string; short: string }[] =
  [
    { id: "present", label: "Present", short: "P" },
    { id: "late", label: "Late", short: "L" },
    { id: "absent", label: "Absent", short: "A" },
    { id: "leave", label: "On leave", short: "OL" },
  ];

/** Attendance over the marked days: late counts as attended, leave is excused (left out of the rate). */
export const attendance = (week: Mark[]) => {
  const count = (m: Mark) => week.filter((x) => x === m).length;
  const counted = week.filter((m) => m && m !== "leave").length;
  const attended = count("present") + count("late");
  return {
    present: count("present"),
    late: count("late"),
    absent: count("absent"),
    leave: count("leave"),
    unmarked: week.filter((m) => !m).length,
    rate: counted ? Math.round((attended / counted) * 100) : null,
  };
};

export type Subject = { id: string; name: string; core: boolean };

/** Can this subject be ticked? Core subjects are fixed; electives stop at the cap unless already taken. */
export const canTake = (
  s: Subject,
  taking: Set<string>,
  subjects: Subject[],
  cap: number,
) => {
  if (s.core) return false;
  if (taking.has(s.id)) return true;
  return electives(taking, subjects) < cap;
};

export const electives = (taking: Set<string>, subjects: Subject[]) =>
  subjects.filter((s) => !s.core && taking.has(s.id)).length;

/** For a bulk edit: is a subject taken by every selected student, some of them, or none? */
export const bulkState = (id: string, sets: Set<string>[]) => {
  const n = sets.filter((s) => s.has(id)).length;
  return n === 0 ? "none" : n === sets.length ? "all" : "some";
};
