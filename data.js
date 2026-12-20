export const sales = {
  officialStatusDate: "2026-12-18",
  workbookDate: "2026-12-17",
  newFlats: 6926,
  applications: 104400,
  registeredSales: 6882,
  selected: 6905,
  pendingContract: 23,
  availableAtSnapshot: 21,
  priorityQuota: 2800,
  singleQuota: 700,
  soldOut: true,
};

export const groups = [
  {
    code: "CM",
    category: "rebuildFamily",
    applicants: 317,
    calledThrough: 317,
    note: "singleQueue",
  },
  {
    code: "GP",
    category: "greenPriority",
    applicants: 14269,
    calledThrough: 14269,
    note: "priorityQueue",
  },
  {
    code: "WP",
    category: "whitePriority",
    applicants: 5895,
    calledThrough: 5895,
    note: "priorityQueue",
  },
  {
    code: "GM",
    category: "greenFamily",
    applicants: 25884,
    calledThrough: 25884,
    note: "includesPriority",
  },
  {
    code: "WM",
    category: "whiteFamily",
    applicants: 20671,
    calledThrough: 20671,
    note: "includesPriority",
  },
  {
    code: "CS",
    category: "rebuildSingle",
    applicants: 81,
    calledThrough: 81,
    note: "singleQueue",
  },
  {
    code: "GS",
    category: "greenSingle",
    applicants: 5286,
    calledThrough: 5286,
    note: "singleQueue",
  },
  {
    code: "WS",
    category: "whiteSingle",
    applicants: 51072,
    calledThrough: 5108,
    note: "partialQueue",
  },
];

export const estates = [
  { name: "啟陽苑", englishName: "Kai Yeung Court", area: "啟德", englishArea: "Kai Tak", flats: 1090, priority: 441, family: 539, single: 110, unitTypes: [200, 480, 410] },
  { name: "匯熙苑", englishName: "Wui Hei Court", area: "錦田", englishArea: "Kam Tin", flats: 820, priority: 332, family: 405, single: 83, unitTypes: [120, 455, 245] },
  { name: "影輝苑", englishName: "Ying Fai Court", area: "將軍澳", englishArea: "Tseung Kwan O", flats: 1408, priority: 569, family: 697, single: 142, unitTypes: [312, 640, 456] },
  { name: "裕豐苑", englishName: "Yu Fung Court", area: "東涌", englishArea: "Tung Chung", flats: 1878, priority: 759, family: 929, single: 190, unitTypes: [447, 1039, 392] },
  { name: "朗風苑", englishName: "Long Fung Court", area: "屏山", englishArea: "Ping Shan", flats: 1730, priority: 699, family: 856, single: 175, unitTypes: [645, 1057, 28] },
];

export const flatTypes = [
  { key: "twoRoom", count: 1724, color: "var(--gold)" },
  { key: "oneRoom", count: 3671, color: "var(--sage)" },
  { key: "studio", count: 1531, color: "var(--coral)" },
];

const queue = (code, from = null, to = null) => ({ code, from, to });
const session = (date, day, green, white, sold) => ({
  date,
  day,
  queues: [green, white].filter(Boolean),
  sold,
});

export const selectionSessions = [
  session("2026-10-21", 1, queue("CM", 1, 317), null, [83, 15, 1, 1, 0, 0, 2, 0, 0, 1, 0, 0, 0, 0, 0]),
  session("2026-10-21", 1, queue("GP", 1, 103), queue("WP", 1, 140), [80, 26, 5, 9, 3, 0, 9, 0, 0, 5, 1, 1, 8, 0, 0]),
  session("2026-10-22", 2, queue("GP", 104, 306), queue("WP", 141, 458), [37, 145, 1, 41, 3, 0, 14, 2, 0, 17, 1, 0, 9, 0, 0]),
  session("2026-10-23", 3, queue("GP", 307, 523), queue("WP", 459, 801), [0, 142, 5, 38, 7, 1, 34, 1, 0, 11, 5, 0, 13, 1, 0]),
  session("2026-10-26", 4, queue("GP", 524, 754), queue("WP", 802, 1220), [0, 0, 0, 31, 43, 1, 41, 2, 1, 27, 7, 0, 24, 2, 0]),
  session("2026-10-27", 5, queue("GP", 755, 1003), queue("WP", 1221, 1674), [0, 0, 0, 0, 60, 1, 59, 1, 0, 26, 3, 1, 18, 1, 1]),
  session("2026-10-28", 6, queue("GP", 1004, 1266), queue("WP", 1675, 2243), [0, 0, 0, 0, 66, 1, 40, 9, 0, 34, 7, 0, 24, 3, 0]),
  session("2026-10-29", 7, queue("GP", 1267, 1563), queue("WP", 2244, 2922), [0, 0, 0, 0, 27, 0, 43, 9, 1, 39, 7, 2, 26, 4, 0]),
  session("2026-10-30", 8, queue("GP", 1564, 2015), queue("WP", 2923, 3747), [0, 0, 0, 0, 0, 0, 39, 10, 0, 42, 15, 1, 45, 7, 0]),
  session("2026-11-02", 9, queue("GP", 2016, 2756), queue("WP", 3748, 4798), [0, 0, 0, 0, 0, 0, 30, 28, 2, 61, 12, 2, 61, 6, 2]),
  session("2026-11-03", 10, queue("GP", 2757, 3933), queue("WP", 4799, 5895), [0, 0, 0, 0, 0, 0, 1, 49, 2, 56, 17, 2, 58, 8, 0]),
  session("2026-11-04", 11, queue("GP", 3934, 5632), queue("WP"), [0, 0, 0, 0, 0, 0, 0, 23, 0, 28, 9, 0, 38, 6, 0]),
  session("2026-11-05", 12, queue("GP", 5633, 7751), null, [0, 0, 0, 0, 0, 0, 0, 27, 0, 35, 1, 1, 46, 8, 1]),
  session("2026-11-06", 13, queue("GP", 7752, 9841), null, [0, 0, 0, 0, 0, 0, 0, 22, 1, 24, 7, 0, 33, 7, 0]),
  session("2026-11-09", 14, queue("GP", 9842, 11925), null, [0, 0, 0, 0, 0, 0, 0, 9, 0, 33, 10, 1, 29, 7, 0]),
  session("2026-11-10", 15, queue("GP", 11926, 14269), queue("WP"), [0, 0, 0, 0, 0, 0, 0, 17, 0, 8, 11, 1, 46, 4, 1]),
  session("2026-11-11", 16, queue("GM", 1, 555), queue("WM", 1, 396), [0, 152, 15, 0, 46, 0, 0, 14, 0, 0, 13, 1, 34, 4, 0]),
  session("2026-11-12", 17, queue("GM", 556, 1181), queue("WM", 397, 858), [0, 0, 49, 0, 80, 2, 0, 27, 0, 0, 13, 1, 40, 2, 0]),
  session("2026-11-13", 18, queue("GM", 1182, 1946), queue("WM", 859, 1386), [0, 0, 62, 0, 73, 2, 0, 34, 0, 0, 26, 1, 42, 3, 0]),
  session("2026-11-16", 19, queue("GM", 1947, 2673), queue("WM", 1387, 1959), [0, 0, 65, 0, 43, 2, 0, 18, 1, 0, 31, 0, 31, 11, 0]),
  session("2026-11-17", 20, queue("GM", 2674, 3601), queue("WM", 1960, 2684), [0, 0, 63, 0, 4, 12, 0, 36, 0, 0, 39, 0, 19, 30, 1]),
  session("2026-11-18", 21, queue("GM", 3602, 4755), queue("WM", 2685, 3643), [0, 0, 33, 0, 0, 13, 0, 30, 2, 0, 38, 0, 1, 34, 0]),
  session("2026-11-19", 22, queue("GM", 4756, 5971), queue("WM", 3644, 4703), [0, 0, 1, 0, 0, 17, 0, 37, 3, 0, 52, 0, 0, 33, 0]),
  session("2026-11-20", 23, queue("GM", 5972, 7518), queue("WM", 4704, 6193), [0, 0, 0, 0, 0, 25, 0, 53, 1, 0, 50, 1, 0, 55, 1]),
  session("2026-11-23", 24, queue("GM", 7519, 9090), queue("WM", 6194, 7933), [0, 0, 0, 0, 0, 20, 0, 46, 1, 0, 52, 2, 0, 43, 0]),
  session("2026-11-24", 25, queue("GM", 9091, 10608), queue("WM", 7934, 9604), [0, 0, 0, 0, 0, 22, 0, 45, 2, 0, 48, 0, 0, 49, 0]),
  session("2026-11-25", 26, queue("GM", 10609, 12171), queue("WM", 9605, 10117), [0, 0, 0, 0, 0, 9, 0, 19, 0, 0, 21, 1, 0, 18, 0]),
  session("2026-11-26", 27, queue("GM", 12172, 13705), queue("WM", 10118, 10655), [0, 0, 0, 0, 0, 9, 0, 16, 1, 0, 21, 1, 0, 18, 2]),
  session("2026-11-27", 28, queue("GM", 13706, 15700), queue("WM", 10656, 11340), [0, 0, 0, 0, 0, 16, 0, 16, 3, 0, 25, 0, 0, 20, 0]),
  session("2026-11-30", 29, queue("GM", 15701, 17651), queue("WM", 11341, 12054), [0, 0, 0, 0, 0, 9, 0, 18, 3, 0, 27, 1, 0, 31, 0]),
  session("2026-12-01", 30, queue("GM", 17652, 19741), queue("WM", 12055, 12824), [0, 0, 0, 0, 0, 0, 0, 12, 3, 0, 24, 2, 0, 36, 1]),
  session("2026-12-02", 31, queue("GM", 19742, 21766), queue("WM", 12825, 13815), [0, 0, 0, 0, 0, 0, 0, 7, 6, 0, 36, 2, 0, 29, 0]),
  session("2026-12-03", 32, queue("GM", 21767, 23821), queue("WM", 13816, 15394), [0, 0, 0, 0, 0, 0, 0, 3, 9, 0, 26, 3, 0, 49, 1]),
  session("2026-12-04", 33, queue("GM", 23822, 25884), queue("WM", 15395, 16974), [0, 0, 0, 0, 0, 0, 0, 0, 9, 0, 40, 3, 0, 37, 2]),
  session("2026-12-07", 34, queue("GM"), queue("WM", 16975, 18925), [0, 0, 0, 0, 0, 0, 0, 0, 27, 0, 74, 2, 0, 57, 0]),
  session("2026-12-08", 35, null, queue("WM", 18926, 20671), [0, 0, 0, 0, 0, 0, 0, 0, 27, 0, 63, 2, 0, 43, 1]),
  session("2026-12-09", 36, queue("GM"), queue("WM"), [0, 0, 0, 0, 0, 0, 0, 0, 7, 0, 8, 1, 0, 15, 1]),
  session("2026-12-10", 37, queue("GM"), queue("WM"), [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 2, 0]),
  session("2026-12-10", 37, queue("CS", 1, 81), null, [0, 0, 16, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0]),
  session("2026-12-10", 37, queue("GS", 1, 396), queue("WS", 1, 397), [0, 0, 93, 0, 0, 61, 0, 0, 35, 0, 51, 8, 0, 56, 2]),
  session("2026-12-11", 38, queue("GS", 397, 1421), queue("WS", 398, 916), [0, 0, 1, 0, 0, 21, 0, 0, 63, 0, 116, 21, 0, 104, 2]),
  session("2026-12-14", 39, queue("GS", 1422, 2887), queue("WS", 917, 1488), [0, 0, 0, 0, 0, 1, 0, 0, 58, 0, 30, 44, 0, 104, 6]),
  session("2026-12-15", 40, queue("GS", 2888, 4366), queue("WS", 1489, 2024), [0, 0, 0, 0, 0, 0, 0, 0, 66, 0, 2, 57, 0, 94, 0]),
  session("2026-12-16", 41, queue("GS", 4367, 5286), queue("WS", 2025, 2665), [0, 0, 0, 0, 0, 0, 0, 0, 72, 0, 0, 75, 0, 13, 3]),
  session("2026-12-17", 42, queue("GS"), queue("WS", 2666, 3644), [0, 0, 0, 0, 0, 0, 0, 0, 36, 0, 0, 119, 0, 3, 0]),
  session("2026-12-18", 43, null, queue("WS", 3645, 4953), [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]),
  session("2026-12-21", 44, null, queue("WS", 4954, 5108), [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]),
];

const inventory = estates.flatMap((estate) => estate.unitTypes);
export const selectionCheckpoints = selectionSessions.map((record) => {
  const opening = [...inventory];
  record.sold.forEach((count, index) => {
    inventory[index] -= count;
  });
  return {
    ...record,
    opening,
    closing: [...inventory],
    recorded: record.date <= sales.workbookDate,
  };
});

export const selectableSessions = selectionCheckpoints.filter((record) =>
  record.queues.some(
    (item) => Number.isInteger(item.from) && Number.isInteger(item.to),
  ),
);

export function selectionForQueuePosition(groupCode, position) {
  if (!Number.isInteger(position) || position < 1) return null;
  return selectionCheckpoints.find((record) =>
    record.queues.some(
      (item) =>
        item.code === groupCode &&
        Number.isInteger(item.from) &&
        Number.isInteger(item.to) &&
        position >= item.from &&
        position <= item.to,
    ),
  ) ?? null;
}

function summarizeSelectionSessions(records, estateList = estates, typeCount = 3) {
  const byEstate = estateList.map(() => Array(typeCount).fill(0));
  records.forEach((record) => {
    record.sold.forEach((count, index) => {
      byEstate[Math.floor(index / typeCount)][index % typeCount] += count;
    });
  });
  return {
    sessionCount: records.length,
    byEstate,
    byType: Array.from({ length: typeCount }, (_, typeIndex) =>
      byEstate.reduce((total, estateCounts) => total + estateCounts[typeIndex], 0),
    ),
    estimated: records.some((record) =>
      record.queues.some((item) => item.estimated),
    ),
  };
}

const selectionCategories = [
  { id: "clearanceFamilies", groupCodes: ["CM"] },
  { id: "priorityFamilies", groupCodes: ["GP", "WP"] },
  { id: "familyQueues", groupCodes: ["GM", "WM"] },
  { id: "singleApplicants", groupCodes: ["CS", "GS", "WS"] },
];

function summarizeCategories(records, estateList, typeCount) {
  return selectionCategories.map((category) => {
    const sessions = records.filter(
      (record) =>
        record.recorded &&
        record.queues.some((item) => category.groupCodes.includes(item.code)),
    );
    const exclusiveSessions = sessions.filter((record) =>
      record.queues.every((item) => category.groupCodes.includes(item.code)),
    );
    const sharedSessions = sessions.filter((record) =>
      record.queues.some((item) => !category.groupCodes.includes(item.code)),
    );

    return {
      ...category,
      exclusive: summarizeSelectionSessions(
        exclusiveSessions,
        estateList,
        typeCount,
      ),
      shared: summarizeSelectionSessions(sharedSessions, estateList, typeCount),
      sessionTotals: summarizeSelectionSessions(sessions, estateList, typeCount),
    };
  });
}

export const groupSelectionCategories = summarizeCategories(
  selectionCheckpoints,
  estates,
  flatTypes.length,
);

export function invitationCoverage(group) {
  if (!group || !Number.isFinite(group.applicants) || group.applicants <= 0) return 0;
  const called = Math.min(Math.max(group.calledThrough, 0), group.applicants);
  return (called / group.applicants) * 100;
}

export function rankWasCalled(group, rank) {
  return Boolean(
    group &&
      Number.isInteger(rank) &&
      rank >= 1 &&
      rank <= group.applicants &&
      rank <= group.calledThrough,
  );
}

const flatTypes2024 = [
  { key: "twoRoom", count: 1736, color: "var(--gold)" },
  { key: "oneRoom", count: 3290, color: "var(--sage)" },
  { key: "studio", count: 2076, color: "var(--coral)" },
  { key: "nano", count: 30, color: "#9282a2" },
];

const estates2024 = [
  { name: "啟盈苑", englishName: "Kai Ying Court", area: "啟德", englishArea: "Kai Tak", flats: 1736, unitTypes: [365, 365, 976, 30] },
  { name: "高曦苑", englishName: "Ko Hei Court", area: "油塘", englishArea: "Yau Tong", flats: 864, unitTypes: [216, 648, null, null] },
  { name: "兆湖苑", englishName: "Siu Wu Court", area: "屯門", englishArea: "Tuen Mun", flats: 2768, unitTypes: [660, 1244, 864, null] },
  { name: "裕興苑", englishName: "Yu Hing Court", area: "東涌", englishArea: "Tung Chung", flats: 1344, unitTypes: [420, 756, 168, null] },
  { name: "安柏苑", englishName: "On Pak Court", area: "安達臣道", englishArea: "Anderson Road", flats: 420, unitTypes: [75, 277, 68, null] },
];

const sessionRows2024 = [
  ["2025-05-29", [["CM", 1, 26]], [[0, 2]]],
  ["2025-05-30", [["CM", 1, 26]], [[0, 3]]],
  ["2025-05-29", [["GP", 1, 114], ["WP", 1, 299]], [[0, 112], [1, 32], [2, 5], [4, 4], [5, 2], [6, 10], [7, 3], [9, 5], [10, 2], [13, 1], [14, 1]]],
  ["2025-05-30", [["GP", 115, 235], ["WP", 300, 672]], [[0, 123], [1, 29], [2, 5], [4, 7], [5, 3], [6, 17], [7, 5], [9, 8], [10, 3], [12, 2]]],
  ["2025-06-02", [["GP", 236, 365], ["WP", 673, 1054]], [[0, 97], [1, 34], [2, 4], [4, 11], [5, 1], [6, 20], [7, 2], [9, 13], [10, 1]]],
  ["2025-06-03", [["GP", 366, 510], ["WP", 1055, 1517]], [[0, 28], [1, 74], [2, 6], [3, 1], [4, 26], [5, 4], [6, 24], [7, 1], [8, 1], [9, 14], [12, 1], [13, 1]]],
  ["2025-06-04", [["GP", 511, 664], ["WP", 1518, 2058]], [[1, 101], [2, 9], [4, 28], [5, 3], [6, 25], [7, 6], [8, 2], [9, 24], [10, 2], [12, 2]]],
  ["2025-06-05", [["GP", 665, 923], ["WP", 2059, 2660]], [[1, 41], [2, 4], [3, 1], [4, 48], [5, 6], [6, 40], [7, 5], [8, 2], [9, 29], [10, 2], [11, 1], [12, 2], [13, 1]]],
  ["2025-06-06", [["GP", 924, 1261], ["WP", 2661, 3449]], [[4, 90], [5, 21], [6, 41], [7, 4], [9, 31], [10, 8], [11, 1], [12, 4], [13, 1]]],
  ["2025-06-09", [["GP", 1262, 1684], ["WP", 3450, 4281]], [[4, 2], [5, 74], [6, 48], [7, 8], [9, 39], [10, 6], [11, 1], [12, 7]]],
  ["2025-06-10", [["GP", 1685, 2203], ["WP", 4282, 5267]], [[5, 20], [6, 57], [7, 7], [8, 2], [9, 45], [10, 7], [12, 9], [13, 1], [14, 1]]],
  ["2025-06-11", [["GP", 2204, 2813], ["WP", 5268, 6320]], [[5, 1], [6, 53], [7, 13], [9, 49], [10, 7], [11, 1], [12, 21], [13, 4]]],
  ["2025-06-12", [["GP", 2814, 4055], ["WP", null, null, true]], [[6, 42], [7, 5], [9, 38], [10, 3], [11, 1], [12, 5], [13, 2]]],
  ["2025-06-13", [["GP", 4056, 5290]], [[6, 48], [7, 10], [9, 13], [10, 1], [11, 1], [12, 3], [13, 1]]],
  ["2025-06-16", [["GP", 5291, 6807]], [[6, 47], [7, 12], [9, 22], [10, 4], [12, 8], [13, 3]]],
  ["2025-06-17", [["GP", 6808, 8295]], [[6, 55], [7, 11], [8, 1], [9, 22], [10, 5], [11, 3], [12, 3], [13, 2]]],
  ["2025-06-18", [["GP", 8296, 9803]], [[6, 37], [7, 8], [8, 1], [9, 20], [10, 4], [12, 2], [13, 4]]],
  ["2025-06-19", [["GP", 9804, 11309]], [[6, 40], [7, 9], [9, 21], [10, 2], [12, 3], [13, 4]]],
  ["2025-06-20", [["GP", 11310, 12707]], [[6, 38], [7, 13], [8, 1], [9, 11], [10, 4], [11, 2], [12, 1], [13, 4]]],
  ["2025-06-23", [["GP", null, null]], [[6, 1], [7, 1], [10, 1]]],
  ["2025-06-24", [["GM", 1, 527], ["WM", 1, 412]], [[1, 53], [2, 27], [5, 51], [6, 16], [7, 24], [8, 1], [9, 11], [10, 5], [12, 1], [13, 6]]],
  ["2025-06-25", [["GM", 528, 1064], ["WM", 413, 794]], [[1, 1], [2, 45], [5, 79], [6, 1], [7, 40], [9, 5], [10, 10], [13, 1]]],
  ["2025-06-26", [["GM", 1065, 1567], ["WM", 795, 1207]], [[2, 40], [5, 58], [7, 31], [8, 1], [10, 20], [12, 1], [13, 4]]],
  ["2025-06-27", [["GM", 1568, 2080], ["WM", 1208, 1763]], [[2, 43], [5, 60], [7, 42], [8, 1], [10, 15], [13, 12], [14, 3]]],
  ["2025-06-30", [["GM", 2081, 2681], ["WM", 1764, 2425]], [[2, 41], [3, 1], [5, 68], [7, 52], [10, 16], [11, 1], [13, 12]]],
  ["2025-07-02", [["GM", 2682, 3416], ["WM", 2426, 3316]], [[2, 40], [5, 68], [7, 45], [8, 1], [10, 25], [13, 4]]],
  ["2025-07-03", [["GM", 3417, 4176], ["WM", 3317, 4267]], [[2, 49], [3, 1], [5, 43], [7, 56], [8, 3], [10, 23], [11, 2], [13, 10], [14, 1]]],
  ["2025-07-04", [["GM", 4177, 5118], ["WM", 4268, 5476]], [[2, 54], [3, 2], [5, 1], [7, 54], [8, 1], [10, 28], [11, 1], [13, 14]]],
  ["2025-07-07", [["GM", 5119, 6165], ["WM", 5477, 6836]], [[2, 54], [3, 1], [7, 53], [8, 5], [10, 35], [11, 1], [13, 22]]],
  ["2025-07-08", [["GM", 6166, 7441], ["WM", 6837, 8220]], [[2, 51], [7, 53], [8, 3], [10, 26], [11, 2], [13, 27], [14, 2]]],
  ["2025-07-09", [["GM", 7442, 8754], ["WM", 8221, 9826]], [[2, 59], [7, 65], [8, 5], [10, 31], [11, 1], [13, 14], [14, 1]]],
  ["2025-07-10", [["GM", 8755, 10122, true], ["WM", 9827, 11654, true]], [[2, 52], [3, 2], [7, 57], [8, 3], [10, 33], [11, 3], [13, 10]]],
  ["2025-07-11", [["GM", 10123, 11604, true], ["WM", 11655, 13284, true]], [[2, 55], [7, 61], [8, 2], [10, 35], [13, 20]]],
  ["2025-07-14", [["GM", 11596, 13432, true], ["WM", 13285, 15285, true]], [[2, 53], [7, 45], [8, 4], [10, 26], [11, 1], [13, 16], [14, 2]]],
  ["2025-07-15", [["GM", 13433, 15142, true], ["WM", 15286, 17286, true]], [[2, 61], [7, 67], [8, 2], [10, 29], [13, 15]]],
  ["2025-07-16", [["GM", 15143, 16966, true], ["WM", 17287, 20002, true]], [[2, 66], [3, 1], [7, 62], [10, 38], [11, 4], [13, 10], [14, 1]]],
  ["2025-07-17", [["GM", 16967, 18904, true], ["WM", 20003, 22940, true]], [[2, 3], [7, 68], [8, 3], [10, 32], [11, 1], [13, 21], [14, 2]]],
  ["2025-07-18", [["GM", 18905, 20956, true], ["WM", 22941, 23558, true]], [[7, 71], [8, 4], [10, 47], [11, 1], [13, 19], [14, 5]]],
  ["2025-07-21", [["GM", 20957, 23097, true], ["WM", 23559, 24174, true]], [[7, 36], [8, 1], [10, 28], [13, 10], [14, 2]]],
  ["2025-07-22", [["GM", null, null, true], ["WM", 24175, 24790, true]], [[7, 19], [8, 5], [10, 16], [13, 1], [14, 1]]],
  ["2025-07-23", [["WM", 24791, 25406, true]], [[7, 30], [8, 3], [10, 15], [11, 4], [14, 2]]],
  ["2025-07-24", [["WM", 25407, 26022, true]], [[7, 21], [8, 1], [10, 19], [11, 2], [14, 3]]],
  ["2025-07-25", [["WM", 26023, 26638, true]], [[7, 39], [8, 4], [10, 32]]],
  ["2025-07-28", [["WM", null, null, true]], [[7, 3], [10, 1], [11, 1]]],
  ["2025-07-29", [["CS", 1, 8]], []],
  ["2025-07-29", [["GS", 1, 419], ["WS", 1, 311]], [[2, 46], [3, 2], [5, 20], [7, 9], [8, 4], [10, 5], [14, 1]]],
  ["2025-07-30", [["GS", 1, 419], ["WS", 1, 311]], [[2, 61], [3, 7], [5, 41], [7, 11], [8, 18], [10, 23], [11, 3]]],
  ["2025-07-31", [["GS", 420, 1197], ["WS", 312, 633]], [[2, 41], [3, 11], [5, 23], [7, 7], [8, 41], [10, 41], [11, 9], [14, 10]]],
  ["2025-08-01", [["GS", 1198, 2643], ["WS", 634, 958]], [[2, 2], [5, 1], [8, 77], [10, 40], [11, 19], [14, 12]]],
  ["2025-08-04", [["GS", 2644, 4228], ["WS", 959, 1319]], [[8, 80], [11, 52], [14, 16]]],
  ["2025-08-06", [["GS", 4229, 4987], ["WS", 1320, 1730, true]], [[8, 84], [11, 22], [14, 2]]],
  ["2025-08-07", [["GS", null, null, true], ["WS", 1731, 2191, true]], [[8, 93], [11, 26]]],
  ["2025-08-08", [["WS", 2192, 2702, true]], [[8, 81], [11, 1]]],
  ["2025-08-11", [["WS", 2703, 3263, true]], [[8, 82]]],
  ["2025-08-12", [["WS", 3264, 3874, true]], [[8, 78]]],
  ["2025-08-13", [["WS", 3875, 4535, true]], [[8, 82]]],
  ["2025-08-14", [["WS", 4536, 5246, true]], [[8, 6]]],
  ["2025-08-15", [["WS", 4536, 5246, true]], [[8, 64]]],
  ["2025-08-18", [["WS", 5247, 6007, true]], [[8, 11]]],
];

const sourceToFlatIndex2024 = [0, 1, 2, 3, 4, 5, 8, 9, 10, 12, 13, 14, 16, 17, 18];
const selectionDayByDate2024 = new Map(
  [...new Set(sessionRows2024.map(([date]) => date))].map((date, index) => [
    date,
    index + 1,
  ]),
);

const selectionSessions2024 = sessionRows2024
  .map(([date, queues, sparseSold]) => {
    const sold = Array(20).fill(0);
    sparseSold.forEach(([sourceIndex, count]) => {
      sold[sourceToFlatIndex2024[sourceIndex]] = count;
    });
    return {
      date,
      day: selectionDayByDate2024.get(date),
      queues: queues.map(([code, from, to, estimated = false]) => ({
        code,
        from,
        to,
        estimated,
      })),
      sold,
    };
  })
  .sort((a, b) => a.date.localeCompare(b.date));

const inventory2024 = estates2024.flatMap((estate) =>
  estate.unitTypes.map((count) => count ?? 0),
);
const selectionCheckpoints2024 = selectionSessions2024.map((record) => {
  const opening = [...inventory2024];
  record.sold.forEach((count, index) => {
    inventory2024[index] -= count;
  });
  return {
    ...record,
    opening,
    closing: [...inventory2024],
    recorded: true,
  };
});

const selectableSessions2024 = selectionCheckpoints2024.filter((record) =>
  record.queues.some(
    (item) => Number.isInteger(item.from) && Number.isInteger(item.to),
  ),
);
const groupSelectionCategories2024 = summarizeCategories(
  selectionCheckpoints2024,
  estates2024,
  flatTypes2024.length,
);

const sales2024 = {
  officialStatusDate: "2025-08-18",
  workbookDate: "2025-08-18",
  newFlats: 7132,
  applications: 106000,
  applicationsApprox: true,
  selected: 7132,
  priorityQuota: 2900,
  singleQuota: 700,
  priorityRatio: 80,
  singleRatio: 20,
  soldOut: true,
};

const content2024 = {
  "zh-HK": {
    eyebrow: "香港居屋 · 2024 銷售計劃",
    heroEmphasis: "一次看清居屋 2024",
    heroFootnote: "房委會售罄更新 · 2025 年 8 月 18 日",
    statusTitle: "居屋2024新居屋及重售單位全部售罄",
    statusDescription: "房委會於 2025 年 8 月 18 日更新：本期推售的新居屋發展項目及重售居屋單位已全部售罄。",
    overviewAside: "新居屋選樓由 2025 年 5 月 29 日開始<br>工作簿選樓紀錄截至 2025 年 8 月 18 日",
    metricApplicants: "居屋2024申請宗數",
    metricApplicantsNote: "約每 15 份申請競逐 1 個新單位",
    metricRatioValue: "40 / 10",
    metricRatio: "優先家庭／一人配額 (%)",
    metricRatioNote: "各新屋苑分別預留 40% 及 10%",
    metricOutcomeValue: "7,132",
    metricOutcome: "五個新屋苑單位全數售出",
    metricOutcomeNote: "不包括重售及租置計劃單位",
    quotaLabel: "新居屋預留配額",
    quotaPriority: "長者／初生優先家庭",
    quotaSingles: "一人申請者",
    quotaFootnote: "家庭配額按銷售安排流轉",
    snapshotDate: "工作簿快照：2025.08.18",
    sessionOption: "場次 · {date} · {ranges}",
    sessionSummary: "選樓場次 · {date} · 叫籌範圍：{ranges}",
    groupsIntro: "選擇「居屋2024大表」的選樓場次；下拉選單會列出該場次的叫籌範圍及五個新屋苑的戶型庫存變化。",
    stockDisclaimer: "按場次記錄新居屋單位選出數量，並非某一叫籌順位的即時庫存；部分較後叫籌範圍是工作簿估算，已在選項中標示。",
    estatesTitle: "五個新屋苑，7,132 個單位",
    estatesLink: "房委會居屋2024專頁",
    mixTitle: "居屋2024新屋苑戶型",
    mixSubtitle: "合計 7,132 個單位",
    method2Title: "2024 選樓紀錄與銷售狀態",
    method2Text: "工作簿選樓紀錄更新至 2025 年 8 月 18 日；房委會同日確認新居屋發展項目及重售居屋單位全部售罄。數字只涵蓋五個新屋苑的戶型選樓分布。",
    sourceStatus: "房委會 · 居屋2024選樓及售罄狀態",
    sourceBallot: "政府新聞公報 · 居屋2024選樓安排及申請數",
    workbookCredit: "選樓及組別快照：Cyrus Cheung 提供的居屋2025統計工作簿「居屋2024大表」（更新至 2025.08.18）。工作簿標示部分後續叫籌為估算；重建單人選樓數暫按 0 計。",
  },
  en: {
    eyebrow: "Hong Kong HOS · 2024 sale",
    heroEmphasis: "HOS 2024, in perspective",
    heroFootnote: "HA sold-out update · 18 Aug 2025",
    statusTitle: "All HOS 2024 new and resale flats sold out",
    statusDescription: "Updated by the Housing Authority on 18 Aug 2025: all new-development and resale flats in this sale were sold.",
    overviewAside: "New-flat selection began 29 May 2025<br>Workbook selection records through 18 Aug 2025",
    metricApplicants: "HOS 2024 applications",
    metricApplicantsNote: "About 15 applications per new flat",
    metricRatioValue: "40 / 10",
    metricRatio: "priority family / one-person quota (%)",
    metricRatioNote: "Reserved in each new development",
    metricOutcomeValue: "7,132",
    metricOutcome: "new flats across five developments sold",
    metricOutcomeNote: "Excludes resale and Tenants Purchase flats",
    quotaLabel: "Quotas for new HOS flats",
    quotaPriority: "priority family applicants",
    quotaSingles: "one-person applicants",
    quotaFootnote: "Family quotas move under HA sales rules",
    snapshotDate: "Workbook snapshot: 18 Aug 2025",
    sessionOption: "Session · {date} · {ranges}",
    sessionSummary: "Selection session · {date} · queue ranges: {ranges}",
    groupsIntro: "Choose a session from the “HOS 2024 Master Table” to see its queue ranges and inventory changes across the five new developments.",
    stockDisclaimer: "Session-level counts of new flats selected, not real-time stock at an individual queue position. Some later queue ranges are workbook estimates and are marked in the options.",
    estatesTitle: "Five new developments, 7,132 flats",
    estatesLink: "HA HOS 2024 page",
    mixTitle: "HOS 2024 new-flat mix",
    mixSubtitle: "7,132 flats total",
    method2Title: "2024 selection records and sales status",
    method2Text: "The workbook records run through 18 Aug 2025. The HA confirmed that all new-development and resale flats were sold on that date. Unit-type selection figures here cover the five new developments only.",
    sourceStatus: "HA · HOS 2024 flat selection and sold-out status",
    sourceBallot: "GovHK press release · HOS 2024 selection arrangements and applications",
    workbookCredit: "Selection and group snapshot: the “HOS 2024 Master Table” in the HOS 2025 workbook supplied by Cyrus Cheung, updated 18 Aug 2025. Later queue ranges are marked as estimates; clearance one-person selections are provisionally counted as zero.",
  },
};

const scheme2024 = {
  year: 2024,
  priceRange: {
    min: 1_430_000,
    max: 4_670_000,
    source: "https://www.info.gov.hk/gia/general/202408/27/P2024082700182.htm",
  },
  sales: sales2024,
  groups: [],
  estates: estates2024,
  flatTypes: flatTypes2024,
  selectionCheckpoints: selectionCheckpoints2024,
  selectableSessions: selectableSessions2024,
  groupSelectionCategories: groupSelectionCategories2024,
  showGroupSummary: false,
  content: content2024,
  urls: {
    scheme: "https://www.housingauthority.gov.hk/hos/2024/",
    selection: "https://hos.housingauthority.gov.hk/mini-site/hos2024/tc/flat-selection.html",
    ballot: "https://www.info.gov.hk/gia/general/202505/21/P2025052100429.htm",
  },
};

const content2025 = {
  "zh-HK": {
    eyebrow: "香港居屋 · 2025 銷售計劃",
    heroEmphasis: "一次看清居屋 2025",
    heroFootnote: "官方最終銷售狀態 · 2026 年 12 月 18 日",
    statusTitle: "居屋2025全部單位已售出",
    statusDescription: "房委會於 2026 年 12 月 18 日更新：本期推售的新居屋及重售單位已全數售出，相關買賣協議亦已簽訂。",
    overviewAside: "新居屋選樓由 2026 年 10 月 21 日開始<br>銷售快照截至 2026 年 12 月 17 日",
    metricApplicants: "居屋2025申請宗數",
    metricApplicantsNote: "約每 15 份申請競逐 1 個新單位",
    metricRatioValue: "50:50",
    metricRatio: "綠表與白表配額比例",
    metricRatioNote: "綠表與白表各佔一半",
    metricOutcomeValue: "6,905",
    metricOutcome: "截至 12 月 17 日累計已選",
    metricOutcomeNote: "6,882 宗已登記 · 23 宗待成交",
    quotaLabel: "預留新居屋配額",
    quotaPriority: "長者／初生優先家庭",
    quotaSingles: "一人申請者",
    quotaFootnote: "其餘配額按銷售安排流轉",
    snapshotDate: "工作簿快照：2026.12.17",
    groupsIntro: "選擇「居屋2025大表」的選樓場次；下拉選單會列出該場次的叫籌範圍及五個屋苑的戶型庫存變化。",
    stockDisclaimer: "「居屋2025大表」按場次記錄單位選出數量，並非每個叫籌位置的即時庫存；個人可選範圍亦受組別配額、優先次序及房委會安排影響。",
    estatesTitle: "五個新屋苑，6,926 個單位",
    estatesLink: "房委會計劃專頁",
    mixTitle: "新居屋戶型",
    mixSubtitle: "合計 6,926 個單位",
    method2Title: "兩個日期，各自代表甚麼",
    method2Text: "逐日叫籌及成交快照更新至 2026 年 12 月 17 日；房委會於 12 月 18 日公布全部單位售罄及已簽訂相關協議。後者是本頁的最終銷售狀態。",
    sourceStatus: "房委會 · 選樓及最終銷售狀態",
    sourceBallot: "政府新聞公報 · 攪珠結果及申請數",
    workbookCredit: "選樓及組別快照：Cyrus Cheung 提供的居屋2025統計工作簿（更新至 2026.12.17）。部分成交數據為推算或有時間差。",
  },
  en: {
    eyebrow: "Hong Kong HOS · 2025 sale",
    heroEmphasis: "HOS 2025, in perspective",
    heroFootnote: "Official final sales status · 18 Dec 2026",
    statusTitle: "All HOS 2025 flats have been sold",
    statusDescription: "Updated by the Housing Authority on 18 Dec 2026: all new and resale flats in this sale were sold, and the relevant Agreements for Sale and Purchase were signed.",
    overviewAside: "Flat selection began 21 Oct 2026<br>Sales snapshot through 17 Dec 2026",
    metricApplicants: "HOS 2025 applications",
    metricApplicantsNote: "About 15 applications per new flat",
    metricRatioValue: "50:50",
    metricRatio: "Green Form to White Form quota",
    metricRatioNote: "Equal Green and White quotas",
    metricOutcomeValue: "6,905",
    metricOutcome: "selected by 17 December",
    metricOutcomeNote: "6,882 registered · 23 pending",
    quotaLabel: "Reserved quotas for new flats",
    quotaPriority: "priority family applicants",
    quotaSingles: "one-person applicants",
    quotaFootnote: "Other quotas move under HA sales rules",
    snapshotDate: "Workbook snapshot: 17 Dec 2026",
    groupsIntro: "Choose a selection session from the “HOS 2025 Master Table” to see its queue ranges and the inventory changes across all five developments.",
    stockDisclaimer: "The “HOS 2025 Master Table” records units selected by session, not real-time stock at each queue position. Individual choices were also subject to group quotas, priority order and HA arrangements.",
    estatesTitle: "Five developments, 6,926 new flats",
    estatesLink: "Housing Authority sale page",
    mixTitle: "New-flat mix",
    mixSubtitle: "6,926 flats total",
    method2Title: "Two dates, two meanings",
    method2Text: "The daily call-up and sales snapshot is through 17 Dec 2026. On 18 Dec, the HA reported that all flats were sold and the relevant agreements signed. That later notice is the final sales status shown here.",
    sourceStatus: "HA · flat selection & final sales status",
    sourceBallot: "GovHK press release · ballot & applications",
    workbookCredit: "Call-up and group snapshot: HOS 2025 workbook supplied by Cyrus Cheung, updated 17 Dec 2026. Some sales figures are estimates or may lag.",
  },
};

export const schemes = {
  2024: scheme2024,
  2025: {
    year: 2025,
    priceRange: {
      min: 1_500_000,
      max: 4_800_000,
      source: "https://www.info.gov.hk/gia/general/202610/13/P2026101200540p.htm",
    },
    sales,
    groups,
    estates,
    flatTypes,
    selectionCheckpoints,
    selectableSessions,
    groupSelectionCategories,
    showGroupSummary: true,
    content: content2025,
    urls: {
      scheme: "https://www.housingauthority.gov.hk/hos/2025/",
      selection: "https://hos.housingauthority.gov.hk/mini-site/hos2025/tc/flat-selection.html",
      ballot: "https://www.info.gov.hk/gia/general/202607/10/P2026070900552.htm",
    },
  },
};
