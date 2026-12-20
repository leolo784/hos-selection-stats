import {
  invitationCoverage,
  schemes,
} from "./data.js";
import { calculateMortgageEstimate } from "./mortgage.js";

const translations = {
  "zh-HK": {
    brand: "居屋數據室",
    schemeSelectLabel: "計劃",
    schemeSelectAria: "選擇居屋計劃",
    navOverview: "數據總覽",
    navGroups: "叫籌分析",
    navEstates: "屋苑資料",
    navMethod: "方法與來源",
    eyebrow: "香港居屋 · 2025 銷售計劃",
    heroTitle: "從攪珠到揀樓",
    heroEmphasis: "一次看清居屋 2025",
    heroDescription: "以官方資料及選樓紀錄，整理申請組別、叫籌進度與五個新屋苑配額。每個數字都附上日期與口徑。",
    heroCta: "查看叫籌分析",
    heroMethod: "了解數據怎樣計",
    heroFootnote: "官方最終銷售狀態 · 2026 年 12 月 18 日",
    artLabel: "一個家的可能",
    artStamp: "全部售罄",
    statusTitle: "居屋2025全部單位已售出",
    statusDescription: "房委會於 2026 年 12 月 18 日更新：本期推售的新居屋及重售單位已全數售出，相關買賣協議亦已簽訂。",
    officialLink: "房委會公告 ↗",
    overviewEyebrow: "一眼掌握",
    overviewTitle: "這一期的幾個關鍵數字",
    overviewAside: "新居屋選樓由 2026 年 10 月 21 日開始<br>銷售快照截至 2026 年 12 月 17 日",
    metricFlatsTag: "新推單位",
    metricFlats: "五個新屋苑單位",
    metricApplicantsTag: "攪珠申請",
    metricApplicants: "居屋2025申請宗數",
    metricApplicantsNote: "約每 15 份申請競逐 1 個新單位",
    metricRatioTag: "配額比例",
    metricRatio: "綠表與白表配額比例",
    metricOutcomeTag: "選樓進度",
    metricOutcome: "截至 12 月 17 日累計已選",
    metricOutcomeNote: "6,882 宗已登記 · 23 宗待成交",
    quotaLabel: "預留新居屋配額",
    quotaPriority: "長者／初生優先家庭",
    quotaSingles: "一人申請者",
    quotaFootnote: "其餘配額按銷售安排流轉",
    groupsEyebrow: "叫籌 × 揀樓場次",
    groupsTitle: "選擇場次，查看該段單位庫存",
    snapshotDate: "工作簿快照：2026.12.17",
    groupsIntro: "選擇「居屋2025大表」的選樓場次；下拉選單會列出該場次的叫籌範圍及五個屋苑的戶型庫存變化。",
    tableGroup: "申請組別",
    tableApplicants: "申請人數",
    tableCoverage: "叫籌覆蓋",
    tableStatus: "工作簿狀態",
    tableNote: "* 家庭優先組別亦可能持有一般家庭隊列次序；表中組別人數不可直接相加。",
    groupSummaryEyebrow: "叫籌概覽",
    groupSummaryTitle: "各組別叫籌進度",
    groupSalesEyebrow: "選樓統計 · 按申請類別",
    groupSalesTitle: "各類別選樓戶型數量",
    groupSalesIntro: "重建清拆家庭（CM）獨列；其餘合併優先家庭（GP + WP）、家庭隊列（GM + WM）及單人申請（CS + GS + WS）。同場跨類別時，合計以 * 標示。",
    clearanceFamilies: "重建清拆家庭（CM）",
    priorityFamilies: "優先家庭（GP + WP）",
    familyQueues: "家庭隊列（GM + WM）",
    singleApplicants: "單人申請（CS + GS + WS）",
    groupOnlySessions: "本類別場次 {count} 場 · *跨類別同場 {shared} 場",
    groupOnlyShort: "本類別",
    groupTotalShort: "叫籌場次合計",
    groupTotalParts: "本類別 {exclusive} + *同場 {shared}",
    groupNoExclusive: "沒有只屬於本類別的場次。",
    groupOnlyBreakdown: "本類別場次屋苑分項",
    groupSharedTitle: "*跨類別同場合計 · {count} 場",
    groupSharedNote: "這些是同場其他類別的合計，未能分配到個別類別；帶 * 數字不代表本類別單獨選出數量。",
    groupNoShared: "沒有跨類別同場記錄。",
    groupTotalLabel: "小計",
    sessionSelectLabel: "場次",
    sessionOption: "第 {day} 日 · {date} · {ranges}",
    sessionSummary: "第 {day} 日 · {date} · 叫籌範圍：{ranges}",
    fullyInvited: "全數獲邀",
    sessionRecorded: "以下庫存為該場次記錄。",
    sessionScheduled: "此場次排在工作簿快照日期之後，沒有已完成的戶型成交記錄。",
    sessionEstimate: "部分叫籌範圍為工作簿估算，請勿視作官方通知。",
    estimateMarker: "（估算）",
    approximateMarker: "約",
    estateHeading: "屋苑",
    stockLegend: "每格顯示場次開始數量 → 該場次記錄結束數量；用來理解叫籌分段與庫存變化，不代表某一順位的保證。",
    stockDisclaimer: "「居屋2025大表」按場次記錄單位選出數量，並非每個叫籌位置的即時庫存；個人可選範圍亦受組別配額、優先次序及房委會安排影響。",
    stockPrompt: "請選擇場次，查看各屋苑及戶型庫存。",
    stockNoSession: "這個場次沒有可用的叫籌範圍。",
    stockScheduled: "此場次沒有可核實的成交數據",
    stockConsumed: "該段記錄選出 {count} 個",
    stockUnavailable: "此戶型已無單位可供選購",
    stockNotOffered: "此屋苑沒有此戶型",
    stockNoSelections: "此段未有單位選出",
    estateUnits: "個單位",
    estatesEyebrow: "單位組合 · 位置分佈",
    estatesTitle: "五個新屋苑，6,926 個單位",
    estatesLink: "房委會計劃專頁",
    mixTitle: "新居屋戶型",
    mixSubtitle: "合計 6,926 個單位",
    mortgageEyebrow: "按揭估算 · 自訂利率情景",
    mortgageTitle: "估算每月供款與利率上升情景",
    mortgageIntro: "輸入樓價、首期、利率和還款期，查看基本供款及利率上升後的估算。樓價範圍按所選計劃的五個新屋苑新單位售價，不包括重售單位。",
    mortgagePriceLabel: "樓價（港元）",
    mortgageDownPaymentLabel: "首期（%）",
    mortgageInterestLabel: "按揭年利率（%）",
    mortgageTermLabel: "還款年期（年）",
    mortgageRateIncreaseLabel: "測試利率增加（百分點）",
    mortgageOtherDebtLabel: "其他每月債務供款（港元）",
    mortgageIncomeLabel: "每月入息（選填，港元）",
    mortgagePriceRange: "居屋 {year} 五個新屋苑新單位：約 {min} 至 {max}；不包括重售單位。",
    mortgagePriceSource: "房委會售價資料 ↗",
    mortgageCalculate: "計算供款",
    mortgageLoanResult: "估算貸款額",
    mortgagePaymentResult: "每月供款（輸入利率）",
    mortgageStressResult: "每月供款（利率上升情景）",
    mortgageIncomeResult: "按 50% 供款比率估算所需月入",
    mortgageDsrResult: "利率上升情景下的供款比率",
    mortgageDsrMissing: "輸入月入以估算比率",
    mortgageDsrWithin: "在 50% 參考比率以內",
    mortgageDsrOver: "高於 50% 參考比率",
    mortgageValidationError: "請檢查輸入數值是否在允許範圍內。",
    mortgageDisclaimer: "此工具只作參考，假設按月定額還款，不包括保險、手續費或其他置業開支；實際利率、可借成數、認可入息及批核條件由銀行決定。",
    mortgageStressNote: "金管局已於 2024 年 2 月暫停以利率上升 200 基點計算的強制壓力測試要求。此處的利率上升情景只供自行比較，並非現行監管測試或銀行批核標準。",
    mortgageCentaLink: "中原按揭 · 按揭計算機",
    mortgageHangSengLink: "恒生銀行 · 按揭計算機",
    mortgageHkmaLink: "金管局 · 按揭壓力測試安排",
    processEyebrow: "優先次序 · 怎樣輪到你",
    processTitle: "選樓次序不是單看一個籌號",
    step1Title: "受清拆影響家庭",
    step1Text: "按房委會安排優先於一般申請者選樓。",
    step2Title: "家庭優先組別",
    step2Text: "參加「家有長者」或「家有初生」計劃的家庭。",
    step3Title: "其他家庭申請者",
    step3Text: "綠表及白表按各自的配額與組別次序邀請。",
    step4Title: "一人申請者",
    step4Text: "按銷售安排及家庭組別配額使用情況接續邀請。",
    processFootnote: "組別順序概括自工作簿與房委會銷售安排；個別人士的最終次序，以房委會通知為準。",
    methodEyebrow: "透明交代 · 口徑與限制",
    methodTitle: "數字有日期，估算有邊界",
    methodIntro: "這是一份靜態資料整理，不連接房委會即時銷售系統。官方最新公告優先於較早的工作簿快照。",
    method1Title: "邀請不等於買到",
    method1Text: "「叫籌覆蓋」只衡量工作簿記錄中曾獲邀的隊列位置比例。是否能揀到合適單位，還受當日剩餘單位、到場、資格審查及個人選擇影響。",
    method2Title: "兩個日期，各自代表甚麼",
    method2Text: "逐日叫籌及成交快照更新至 2026 年 12 月 17 日；房委會於 12 月 18 日公布全部單位售罄及已簽訂相關協議。後者是本頁的最終銷售狀態。",
    method3Title: "部分組別有重疊",
    method3Text: "參加優先計劃的家庭可有額外優先次序，同時亦在一般家庭隊列內；工作簿的組別人數因此不可一概相加，也不能把隊列覆蓋視為獨立抽籤勝率。",
    sourcesTitle: "資料來源",
    sourcesSubtitle: "以官方公布為準",
    sourceStatus: "房委會 · 選樓及最終銷售狀態",
    sourceAllocation: "房委會 · 一般銷售資料及配額",
    sourceBallot: "政府新聞公報 · 攪珠結果及申請數",
    workbookCredit: "選樓及組別快照：Cyrus Cheung 提供的居屋2025統計工作簿（更新至 2026.12.17）。部分成交數據為推算或有時間差。",
    donationEyebrow: "支持獨立數據整理",
    donationTitle: "如果資料對你有幫助，歡迎支持網站",
    donationDescription: "掃描 PayCode QR code 自願捐款，支持網站維護及資料更新。金額由你決定，感謝支持。",
    donationRecipient: "捐款收款人：Leo Lo",
    donationScan: "用 PayCode 掃描捐款",
    footerDisclaimer: "獨立資訊整理，並非房委會官方網站。最終安排及數字請以房委會公布為準。",
    invitedStatus: "全數獲邀",
    partialStatus: "部分獲邀",
    groupNames: {
      CM: "重建清拆家庭",
      GP: "綠表優先家庭",
      WP: "白表優先家庭",
      GM: "綠表家庭隊列",
      WM: "白表家庭隊列",
      CS: "重建清拆單人",
      GS: "綠表單人",
      WS: "白表單人",
    },
    groupNotes: {
      singleQueue: "獨立隊列",
      priorityQueue: "優先隊列",
      includesPriority: "一般家庭隊列*",
      partialQueue: "截至快照",
    },
    estatePriority: "優先",
    estateFamily: "家庭",
    estateSingle: "一人",
    studio: "開放式",
    nano: "納米",
    oneRoom: "一房",
    twoRoom: "兩房",
    invitedLabel: "曾獲邀",
    updateLabel: "快照",
  },
  en: {
    brand: "HOS Data Room",
    schemeSelectLabel: "Sale",
    schemeSelectAria: "Select HOS sale",
    navOverview: "Overview",
    navGroups: "Call-up analysis",
    navEstates: "Developments",
    navMethod: "Method & sources",
    eyebrow: "Hong Kong HOS · 2025 sale",
    heroTitle: "From ballot to flat selection",
    heroEmphasis: "HOS 2025, in perspective",
    heroDescription: "A dated, sourced view of application groups, call-up progress and quotas across five new developments.",
    heroCta: "Explore call-up data",
    heroMethod: "How the numbers work",
    heroFootnote: "Official final sales status · 18 Dec 2026",
    artLabel: "A place to call home",
    artStamp: "SOLD OUT",
    statusTitle: "All HOS 2025 flats have been sold",
    statusDescription: "Updated by the Housing Authority on 18 Dec 2026: all new and resale flats in this sale were sold, and the relevant Agreements for Sale and Purchase were signed.",
    officialLink: "HA notice ↗",
    overviewEyebrow: "At a glance",
    overviewTitle: "The numbers behind this sale",
    overviewAside: "Flat selection began 21 Oct 2026<br>Sales snapshot through 17 Dec 2026",
    metricFlatsTag: "NEW FLATS",
    metricFlats: "across five developments",
    metricApplicantsTag: "BALLOT APPLICATIONS",
    metricApplicants: "HOS 2025 applications",
    metricApplicantsNote: "About 15 applications per new flat",
    metricRatioTag: "QUOTA RATIO",
    metricRatio: "Green Form to White Form",
    metricOutcomeTag: "SELECTION PROGRESS",
    metricOutcome: "selected by 17 December",
    metricOutcomeNote: "6,882 registered · 23 pending",
    quotaLabel: "Reserved quotas for new flats",
    quotaPriority: "priority family applicants",
    quotaSingles: "one-person applicants",
    quotaFootnote: "Other quotas move under HA sales rules",
    groupsEyebrow: "Queue ranges × selection sessions",
    groupsTitle: "Select a session to see its flat inventory",
    snapshotDate: "Workbook snapshot: 17 Dec 2026",
    groupsIntro: "Choose a selection session from the “HOS 2025 Master Table” to see its queue ranges and the inventory changes across all five developments.",
    tableGroup: "Application group",
    tableApplicants: "Applicants",
    tableCoverage: "Call-up coverage",
    tableStatus: "Workbook status",
    tableNote: "* Priority families may also appear in a general family queue; group counts are not additive.",
    groupSummaryEyebrow: "Queue overview",
    groupSummaryTitle: "Call-up progress by group",
    groupSalesEyebrow: "Selection totals · by applicant category",
    groupSalesTitle: "Selected flat types by category",
    groupSalesIntro: "Clearance families (CM) are shown separately; priority families (GP + WP), family queues (GM + WM), and single applicants (CS + GS + WS) are consolidated. Cross-category sessions are marked with *.",
    clearanceFamilies: "Clearance families (CM)",
    priorityFamilies: "Priority families (GP + WP)",
    familyQueues: "Family queues (GM + WM)",
    singleApplicants: "Single applicants (CS + GS + WS)",
    groupOnlySessions: "{count} category sessions · {shared} *cross-category sessions",
    groupOnlyShort: "Category sessions",
    groupTotalShort: "Queue-session total",
    groupTotalParts: "Category {exclusive} + *shared {shared}",
    groupNoExclusive: "No sessions belong only to this category.",
    groupOnlyBreakdown: "Estate totals in this category's sessions",
    groupSharedTitle: "*Cross-category total · {count} sessions",
    groupSharedNote: "These are combined totals from sessions that also include another category; they cannot be assigned to this category alone. Starred counts are not individual category selections.",
    groupNoShared: "No cross-category sessions recorded.",
    groupTotalLabel: "Total",
    sessionSelectLabel: "Selection session",
    sessionOption: "Day {day} · {date} · {ranges}",
    sessionSummary: "Selection day {day} · {date} · queue ranges: {ranges}",
    fullyInvited: "all invited",
    sessionRecorded: "Inventory below is from the selected session record.",
    sessionScheduled: "This session is scheduled after the workbook snapshot; no completed flat-selection record is available.",
    sessionEstimate: "Some queue ranges are workbook estimates, not official invitations.",
    estimateMarker: " (est.)",
    approximateMarker: "about ",
    estateHeading: "Development",
    stockLegend: "Each cell shows inventory at the start → the recorded end of the session. This illustrates stock changes by called-up range, not a guarantee for an individual position.",
    stockDisclaimer: "The “HOS 2025 Master Table” records units selected by session, not real-time stock at each queue position. Individual choices were also subject to group quotas, priority order and HA arrangements.",
    stockPrompt: "Select a session to view inventory by development and flat type.",
    stockNoSession: "No queue range is available for this session.",
    stockScheduled: "No confirmed selection data for this session",
    stockConsumed: "{count} selected in this range",
    stockUnavailable: "No units available for sale",
    stockNotOffered: "Not offered in this development",
    stockNoSelections: "No units selected in this range",
    estateUnits: "flats",
    estatesEyebrow: "Inventory · locations",
    estatesTitle: "Five developments, 6,926 new flats",
    estatesLink: "Housing Authority sale page",
    mixTitle: "New-flat mix",
    mixSubtitle: "6,926 flats total",
    mortgageEyebrow: "Mortgage estimate · rate scenarios",
    mortgageTitle: "Estimate repayments and a rate-rise scenario",
    mortgageIntro: "Enter a flat price, down payment, interest rate and term to compare estimated repayments. The price range follows the five new developments in the selected sale and excludes resale flats.",
    mortgagePriceLabel: "Flat price (HKD)",
    mortgageDownPaymentLabel: "Down payment (%)",
    mortgageInterestLabel: "Mortgage rate (% p.a.)",
    mortgageTermLabel: "Repayment term (years)",
    mortgageRateIncreaseLabel: "Rate increase scenario (percentage points)",
    mortgageOtherDebtLabel: "Other monthly debt repayments (HKD)",
    mortgageIncomeLabel: "Monthly income (optional, HKD)",
    mortgagePriceRange: "HOS {year} new flats in five developments: {min} to {max}; resale flats excluded.",
    mortgagePriceSource: "HA price information ↗",
    mortgageCalculate: "Calculate repayment",
    mortgageLoanResult: "Estimated loan amount",
    mortgagePaymentResult: "Monthly repayment (entered rate)",
    mortgageStressResult: "Monthly repayment (rate-rise scenario)",
    mortgageIncomeResult: "Estimated income at a 50% repayment ratio",
    mortgageDsrResult: "Repayment ratio under rate-rise scenario",
    mortgageDsrMissing: "Enter monthly income to estimate the ratio",
    mortgageDsrWithin: "Within the 50% reference ratio",
    mortgageDsrOver: "Above the 50% reference ratio",
    mortgageValidationError: "Check that each value is within its allowed range.",
    mortgageDisclaimer: "For illustration only. Assumes fixed monthly repayments and excludes insurance, fees and other purchase costs. Banks determine actual rates, loan limits, recognized income and approval terms.",
    mortgageStressNote: "In February 2024, the HKMA suspended the mandatory mortgage stress test based on a 200-basis-point rate rise. This rate-rise scenario is for comparison only, not a current regulatory test or bank approval standard.",
    mortgageCentaLink: "Centaline Mortgage · Calculator",
    mortgageHangSengLink: "Hang Seng Bank · Calculator",
    mortgageHkmaLink: "HKMA · Mortgage stress-test arrangement",
    processEyebrow: "Priority · how the queue worked",
    processTitle: "Selection order is more than one ballot number",
    step1Title: "Families affected by clearance",
    step1Text: "Prioritised ahead of ordinary applicants under HA arrangements.",
    step2Title: "Priority family groups",
    step2Text: "Families under the Priority Elderly or Newborns schemes.",
    step3Title: "Other family applicants",
    step3Text: "Green and White Form queues follow their respective quotas and order.",
    step4Title: "One-person applicants",
    step4Text: "Called after family groups according to the sales arrangements and quota use.",
    processFootnote: "This is a high-level summary of the workbook and HA sales arrangements. Follow the HA's notice for an individual order.",
    methodEyebrow: "Transparency · definitions & limits",
    methodTitle: "Dated data. Clearly bounded estimates.",
    methodIntro: "This is a static compilation, not a live feed from the HA. The latest official notice takes precedence over the earlier workbook snapshot.",
    method1Title: "An invitation is not a purchase",
    method1Text: "Call-up coverage measures the share of queue positions recorded as invited in the workbook. Flat availability, attendance, eligibility checks and personal choice also affect whether a purchase can be completed.",
    method2Title: "Two dates, two meanings",
    method2Text: "The daily call-up and sales snapshot is through 17 Dec 2026. On 18 Dec, the HA reported that all flats were sold and the relevant agreements signed. That later notice is the final sales status shown here.",
    method3Title: "Some groups overlap",
    method3Text: "Priority families may have an additional priority order and also appear in a general family queue. Group counts should not simply be added or treated as independent ballot odds.",
    sourcesTitle: "Sources",
    sourcesSubtitle: "Official notices take precedence",
    sourceStatus: "HA · flat selection & final sales status",
    sourceAllocation: "HA · general sales information & quotas",
    sourceBallot: "GovHK press release · ballot & applications",
    workbookCredit: "Call-up and group snapshot: HOS 2025 workbook supplied by Cyrus Cheung, updated 17 Dec 2026. Some sales figures are estimates or may lag.",
    donationEyebrow: "Support independent data work",
    donationTitle: "Found this data useful? Support the site",
    donationDescription: "Scan the PayCode QR code to make a voluntary donation and support site maintenance and data updates. Any amount is appreciated.",
    donationRecipient: "Donation recipient: Leo Lo",
    donationScan: "Scan with PayCode to donate",
    footerDisclaimer: "Independent data compilation, not an official Housing Authority website. Refer to the HA for final arrangements and figures.",
    invitedStatus: "All called",
    partialStatus: "Partially called",
    groupNames: {
      CM: "Clearance families",
      GP: "Green priority families",
      WP: "White priority families",
      GM: "Green family queue",
      WM: "White family queue",
      CS: "Clearance one-person",
      GS: "Green one-person",
      WS: "White one-person",
    },
    groupNotes: {
      singleQueue: "separate queue",
      priorityQueue: "priority queue",
      includesPriority: "general family queue*",
      partialQueue: "as of snapshot",
    },
    estatePriority: "priority",
    estateFamily: "family",
    estateSingle: "one-person",
    studio: "Studio",
    nano: "Nano",
    oneRoom: "1-bedroom",
    twoRoom: "2-bedroom",
    invitedLabel: "Called",
    updateLabel: "Snapshot",
  },
};

const numberFormat = () =>
  new Intl.NumberFormat(document.documentElement.lang === "en" ? "en-HK" : "zh-HK");

let language = "zh-HK";
const requestedYear = new URLSearchParams(window.location.search).get("year");
let selectedYear = Object.hasOwn(schemes, requestedYear) ? requestedYear : "2025";
const activeScheme = () => schemes[selectedYear];
const activeCopy = () => ({
  ...translations[language],
  ...activeScheme().content[language],
});

function renderGroups() {
  const scheme = activeScheme();
  const wrapper = document.querySelector("#group-breakdown");
  wrapper.hidden = !scheme.showGroupSummary;
  if (!scheme.showGroupSummary) return;

  const copy = activeCopy();
  const format = numberFormat();
  document.querySelector("#group-rows").innerHTML = scheme.groups
    .map((group) => {
      const coverage = invitationCoverage(group);
      const complete = coverage >= 100;
      return `<tr>
        <th scope="row"><span class="group-code">${group.code}</span><span class="group-name">${copy.groupNames[group.code]}<small>${copy.groupNotes[group.note]}</small></span></th>
        <td>${format.format(group.applicants)}</td>
        <td><div class="coverage-cell"><strong>${coverage.toFixed(1)}%</strong><span class="coverage-track"><span style="width:${coverage}%"></span></span></div></td>
        <td><span class="group-status ${complete ? "is-complete" : "is-partial"}"><i></i>${complete ? copy.invitedStatus : copy.partialStatus}</span></td>
      </tr>`;
    })
    .join("");
}

function formatSessionDate(record) {
  return new Intl.DateTimeFormat(language === "en" ? "en-HK" : "zh-HK", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(`${record.date}T12:00:00`));
}

function formatQueueRanges(record, copy, format, includeGroupNames) {
  return record.queues
    .map((item) => {
      const range =
        Number.isInteger(item.from) && Number.isInteger(item.to)
          ? `${format.format(item.from)}–${format.format(item.to)}`
          : copy.fullyInvited;
      const group = includeGroupNames
        ? `${copy.groupNames[item.code]} (${item.code})`
        : item.code;
      return `${group} ${range}${item.estimated ? copy.estimateMarker : ""}`;
    })
    .join(language === "en" ? " / " : " ／ ");
}

function renderStockHeaders() {
  const copy = activeCopy();
  document.querySelector("#stock-headers").innerHTML = [
    `<th scope="col">${copy.estateHeading}</th>`,
    ...activeScheme().flatTypes.map(
      (type) => `<th scope="col">${copy[type.key]}</th>`,
    ),
  ].join("");
}

function renderSessionSelector(resetSelection = false) {
  const scheme = activeScheme();
  const copy = activeCopy();
  const format = numberFormat();
  const selector = document.querySelector("#session-select");
  const selectedValue = resetSelection ? "" : selector.value;
  selector.innerHTML = scheme.selectableSessions
    .map((record, index) => {
      const option = copy.sessionOption
        .replace("{day}", format.format(record.day))
        .replace("{date}", formatSessionDate(record))
        .replace("{ranges}", formatQueueRanges(record, copy, format, false));
      return `<option value="${index}">${option}</option>`;
    })
    .join("");
  selector.value = scheme.selectableSessions.some(
    (_, index) => String(index) === selectedValue,
  )
    ? selectedValue
    : "0";
  renderSelectedSession();
}

function renderSalesMatrix(byEstate) {
  const scheme = activeScheme();
  const copy = activeCopy();
  const format = numberFormat();
  const totals = scheme.flatTypes.map((_, typeIndex) =>
    byEstate.reduce((sum, estateCounts) => sum + estateCounts[typeIndex], 0),
  );
  const estateRows = scheme.estates
    .map((estate, estateIndex) => {
      const name = language === "en" ? estate.englishName : estate.name;
      return `<tr><th scope="row">${name}</th>${byEstate[estateIndex]
        .map((count) => `<td>${format.format(count)}</td>`)
        .join("")}</tr>`;
    })
    .join("");
  const typeHeaders = scheme.flatTypes
    .map((type) => `<th scope="col">${copy[type.key]}</th>`)
    .join("");
  const typeTotals = totals.map((count) => `<td>${format.format(count)}</td>`).join("");

  return `<div class="group-sales-table-wrap"><table class="group-sales-table">
    <thead><tr><th scope="col">${copy.estateHeading}</th>${typeHeaders}</tr></thead>
    <tbody>${estateRows}</tbody>
    <tfoot><tr><th scope="row">${copy.groupTotalLabel}</th>${typeTotals}</tr></tfoot>
  </table></div>`;
}

function renderGroupSales() {
  const scheme = activeScheme();
  const copy = activeCopy();
  const format = numberFormat();

  document.querySelector("#group-sales-panels").innerHTML =
    scheme.groupSelectionCategories
      .map((category) => {
        const stats = category;
        const exclusiveLabel = copy.groupOnlySessions
          .replace("{count}", format.format(stats.exclusive.sessionCount))
          .replace("{shared}", format.format(stats.shared.sessionCount));
        const typeCounts = scheme.flatTypes
          .map((type, index) => {
            const sharedCount = stats.shared.sessionCount
              ? stats.shared.byType[index]
              : 0;
            const total = stats.sessionTotals.byType[index];
            const breakdown = stats.shared.sessionCount
              ? copy.groupTotalParts
                  .replace(
                    "{exclusive}",
                    format.format(stats.exclusive.byType[index]),
                  )
                  .replace("{shared}", format.format(sharedCount))
              : `${copy.groupOnlyShort} ${format.format(stats.exclusive.byType[index])}`;
            const approximate = stats.sessionTotals.estimated
              ? copy.approximateMarker
              : "";
            return `<span><small>${copy[type.key]}</small><strong>${approximate}${format.format(total)}${stats.shared.sessionCount ? "*" : ""}</strong><em>${copy.groupTotalShort}</em><em>${breakdown}</em></span>`;
          })
          .join("");
        const exclusiveBreakdown = stats.exclusive.sessionCount
          ? `<div class="group-sales-breakdown"><h5>${copy.groupOnlyBreakdown}</h5>${renderSalesMatrix(stats.exclusive.byEstate)}</div>`
          : `<p class="group-sales-empty">${copy.groupNoExclusive}</p>`;
        const sharedBreakdown = stats.shared.sessionCount
          ? `<details class="shared-sales-detail">
              <summary>${copy.groupSharedTitle.replace("{count}", format.format(stats.shared.sessionCount))}</summary>
              <p>${copy.groupSharedNote}</p>
              ${renderSalesMatrix(stats.shared.byEstate)}
            </details>`
          : `<p class="group-sales-empty">${copy.groupNoShared}</p>`;

        return `<details class="group-sales-card">
          <summary class="group-sales-summary">
            <span class="group-code group-category-code">${category.groupCodes.join("+")}</span>
            <span class="group-sales-name"><strong>${copy[category.id]}</strong><small>${exclusiveLabel}</small></span>
            <span class="group-sales-chevron" aria-hidden="true">⌄</span>
            <span class="group-sales-types">${typeCounts}</span>
          </summary>
          <div class="group-sales-detail">${exclusiveBreakdown}${sharedBreakdown}</div>
        </details>`;
      })
      .join("");
}

function renderSelectedSession() {
  const scheme = activeScheme();
  const copy = activeCopy();
  const selectedIndex = Number(document.querySelector("#session-select").value);
  const record = scheme.selectableSessions[selectedIndex];
  const result = document.querySelector("#calculator-result");
  const rows = document.querySelector("#stock-rows");
  const format = numberFormat();
  const emptyRow = (message) =>
    `<tr><td class="stock-empty" colspan="${scheme.flatTypes.length + 1}">${message}</td></tr>`;

  if (!record) {
    result.className = "calculator-result is-invalid";
    result.textContent = copy.stockNoSession;
    rows.innerHTML = emptyRow(copy.stockPrompt);
    return;
  }

  const sessionSummary = copy.sessionSummary
    .replace("{day}", format.format(record.day))
    .replace("{date}", formatSessionDate(record))
    .replace("{ranges}", formatQueueRanges(record, copy, format, true));
  const estimated = record.queues.some((item) => item.estimated);
  result.className = `calculator-result ${record.recorded ? "is-called" : "is-scheduled"}`;
  result.innerHTML = `${sessionSummary}<small>${record.recorded ? copy.sessionRecorded : copy.sessionScheduled}${estimated ? ` ${copy.sessionEstimate}` : ""}</small>`;

  if (!record.recorded) {
    rows.innerHTML = emptyRow(copy.stockScheduled);
    return;
  }

  rows.innerHTML = scheme.estates
    .map((estate, estateIndex) => {
      const name = language === "en" ? estate.englishName : estate.name;
      const area = language === "en" ? estate.englishArea : estate.area;
      const cells = estate.unitTypes
        .map((unitCount, typeIndex) => {
          if (unitCount === null) {
            return `<td class="stock-not-offered">—</td>`;
          }
          const index = estateIndex * scheme.flatTypes.length + typeIndex;
          const opening = record.opening[index];
          const closing = record.closing[index];
          const consumed = record.sold[index];
          const selectionLabel =
            opening === 0 && closing === 0
              ? copy.stockUnavailable
              : consumed
                ? copy.stockConsumed.replace("{count}", format.format(consumed))
                : copy.stockNoSelections;
          return `<td><div class="stock-cell-values"><strong>${format.format(opening)}</strong><span aria-hidden="true">→</span><strong>${format.format(closing)}</strong></div><small>${selectionLabel}</small></td>`;
        })
        .join("");
      return `<tr><th scope="row"><strong>${name}</strong><small>${area} · ${format.format(estate.flats)} ${copy.estateUnits}</small></th>${cells}</tr>`;
    })
    .join("");
}

function renderEstates() {
  const scheme = activeScheme();
  const copy = activeCopy();
  const format = numberFormat();
  document.querySelector("#estate-grid").innerHTML = scheme.estates
    .map((estate, index) => {
      const hasQuota =
        Number.isFinite(estate.priority) &&
        Number.isFinite(estate.family) &&
        Number.isFinite(estate.single);
      const bars = hasQuota
        ? `<div class="estate-quota-bar"><span style="width:${(estate.priority / estate.flats) * 100}%"></span><span style="width:${(estate.family / estate.flats) * 100}%"></span><span style="width:${(estate.single / estate.flats) * 100}%"></span></div>`
        : "";
      const legend = hasQuota
        ? `<div class="estate-legend"><span><i class="legend-priority"></i>${copy.estatePriority} ${format.format(estate.priority)}</span><span><i class="legend-family"></i>${copy.estateFamily} ${format.format(estate.family)}</span><span><i class="legend-single"></i>${copy.estateSingle} ${format.format(estate.single)}</span></div>`
        : "";
      return `<article class="estate-card estate-card-${index + 1}">
        <div class="estate-card-top"><span class="estate-number">0${index + 1}</span><span class="estate-area">${language === "en" ? estate.englishArea : estate.area}</span></div>
        <h3>${language === "en" ? estate.englishName : estate.name}</h3>
        <p class="estate-subtitle">${language === "en" ? estate.name : estate.englishName}</p>
        <div class="estate-count"><strong>${format.format(estate.flats)}</strong><span>${copy.estateUnits}</span></div>
        ${bars}
        ${legend}
      </article>`;
    })
    .join("");
}

function renderFlatMix() {
  const scheme = activeScheme();
  const copy = activeCopy();
  const format = numberFormat();
  document.querySelector("#mix-bar").innerHTML = scheme.flatTypes
    .map(
      (type) =>
        `<span style="width:${(type.count / scheme.sales.newFlats) * 100}%;background:${type.color}"></span>`,
    )
    .join("");
  document.querySelector("#mix-legend").innerHTML = scheme.flatTypes
    .map(
      (type) =>
        `<span><i style="background:${type.color}"></i><b>${copy[type.key]}</b><strong>${format.format(type.count)}</strong></span>`,
    )
    .join("");
}

function formatCurrency(amount) {
  return new Intl.NumberFormat(language === "en" ? "en-HK" : "zh-HK", {
    style: "currency",
    currency: "HKD",
    maximumFractionDigits: 0,
  }).format(amount);
}

function renderMortgageResults(copy = activeCopy()) {
  const form = document.querySelector("#mortgage-form");
  const result = document.querySelector("#mortgage-results");
  const inputs = [...form.querySelectorAll("input")];
  const invalidInput = inputs.find(
    (input) =>
      (input.required || input.value !== "") && !input.checkValidity(),
  );
  if (invalidInput) {
    result.classList.add("is-invalid");
    result.textContent = copy.mortgageValidationError;
    return;
  }

  const incomeInput = form.elements.income;
  const estimate = calculateMortgageEstimate({
    purchasePrice: form.elements.price.valueAsNumber,
    downPaymentPercent: form.elements.downPayment.valueAsNumber,
    annualRatePercent: form.elements.interest.valueAsNumber,
    termYears: form.elements.term.valueAsNumber,
    rateIncreasePercent: form.elements.rateIncrease.valueAsNumber,
    otherMonthlyDebt: form.elements.otherDebt.valueAsNumber,
    monthlyIncome:
      incomeInput.value === "" ? null : incomeInput.valueAsNumber,
  });
  const percentFormat = new Intl.NumberFormat(
    language === "en" ? "en-HK" : "zh-HK",
    { style: "percent", maximumFractionDigits: 1 },
  );
  const dsr = estimate.stressedDsr;
  const dsrClass = dsr !== null && dsr > 0.5 ? " is-over-limit" : "";
  const dsrValue =
    dsr === null ? copy.mortgageDsrMissing : percentFormat.format(dsr);

  result.classList.remove("is-invalid");
  result.innerHTML = `
    <div class="mortgage-result"><span>${copy.mortgageLoanResult}</span><strong>${formatCurrency(estimate.loanAmount)}</strong></div>
    <div class="mortgage-result"><span>${copy.mortgagePaymentResult}</span><strong>${formatCurrency(estimate.monthlyPayment)}</strong></div>
    <div class="mortgage-result"><span>${copy.mortgageStressResult}</span><strong>${formatCurrency(estimate.stressedMonthlyPayment)}</strong></div>
    <div class="mortgage-result"><span>${copy.mortgageIncomeResult}</span><strong>${formatCurrency(estimate.requiredMonthlyIncome)}</strong></div>
    <div class="mortgage-result${dsrClass}"><span>${copy.mortgageDsrResult}</span><strong>${dsrValue}</strong></div>`;
}

function renderMortgageCalculator() {
  const scheme = activeScheme();
  const copy = activeCopy();
  const priceRange = scheme.priceRange;
  const priceInput = document.querySelector("#mortgage-price");
  priceInput.min = priceRange.min;
  priceInput.max = priceRange.max;
  if (priceInput.value !== "") {
    const price = priceInput.valueAsNumber;
    if (price < priceRange.min) priceInput.value = String(priceRange.min);
    if (price > priceRange.max) priceInput.value = String(priceRange.max);
  }
  document.querySelector("#mortgage-price-range").textContent =
    copy.mortgagePriceRange
      .replace("{year}", String(scheme.year))
      .replace("{min}", formatCurrency(priceRange.min))
      .replace("{max}", formatCurrency(priceRange.max));
  document.querySelector("#mortgage-price-source").href =
    priceRange.source;
  renderMortgageResults(copy);
}

function renderSchemeContent(resetSessionSelection = false) {
  const scheme = activeScheme();
  const content = scheme.content[language];
  const copy = activeCopy();
  const format = numberFormat();

  Object.entries(content).forEach(([key, value]) => {
    document
      .querySelectorAll(`[data-i18n="${key}"]`)
      .forEach((element) => (element.innerHTML = value));
  });

  document.title =
    language === "en"
      ? `HOS ${selectedYear} | Flat Selection Statistics`
      : `居屋${selectedYear}｜選樓統計與叫籌分析`;
  document.querySelector("#brand-year").textContent =
    `HOS ${selectedYear} DATA ROOM`;
  document.querySelector("#footer-year").textContent =
    `HOS ${selectedYear} DATA ROOM`;
  document.querySelector("#art-year").textContent = selectedYear;
  document.querySelector('meta[name="description"]').content =
    language === "en"
      ? `HOS ${selectedYear} flat-selection statistics, queue ranges and development inventory.`
      : `居屋${selectedYear}選樓統計、叫籌範圍、屋苑戶型及數據來源。`;
  const schemeSelector = document.querySelector("#scheme-select");
  schemeSelector.setAttribute("aria-label", copy.schemeSelectAria);
  [...schemeSelector.options].forEach((option) => {
    option.textContent =
      language === "en" ? `HOS ${option.value}` : `居屋 ${option.value}`;
  });
  document.querySelector("#official-status-link").href = scheme.urls.selection;
  document.querySelector("#source-status-link").href = scheme.urls.selection;
  document.querySelector("#source-ballot-link").href = scheme.urls.ballot;
  document.querySelector("#estates-link").href = scheme.urls.scheme;
  document.querySelector("#metric-flats-value").textContent =
    format.format(scheme.sales.newFlats);
  document.querySelector("#metric-applicants-value").textContent =
    `${scheme.sales.applicationsApprox ? copy.approximateMarker : ""}${format.format(scheme.sales.applications)}`;
  document.querySelector("#metric-ratio-value").innerHTML =
    content.metricRatioValue.replace(/([:/])/g, '<span class="metric-slash">$1</span>');
  document.querySelector("#metric-ratio-note").textContent =
    content.metricRatioNote;
  document.querySelector("#metric-ratio-bar").style.setProperty(
    "--ratio-first",
    `${scheme.sales.priorityRatio || 50}`,
  );
  document.querySelector("#metric-ratio-bar").style.setProperty(
    "--ratio-second",
    `${scheme.sales.singleRatio || 50}`,
  );
  document.querySelector("#metric-outcome-value").textContent =
    content.metricOutcomeValue;
  document.querySelector("#quota-priority-value").textContent =
    format.format(scheme.sales.priorityQuota);
  document.querySelector("#quota-singles-value").textContent =
    format.format(scheme.sales.singleQuota);
  document.querySelector("#scheme-select").value = selectedYear;

  renderStockHeaders();
  renderGroups();
  renderSessionSelector(resetSessionSelection);
  renderGroupSales();
  renderEstates();
  renderFlatMix();
  renderMortgageCalculator();
}

function applyLanguage(nextLanguage) {
  language = nextLanguage;
  const copy = translations[language];
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = copy[element.dataset.i18n];
    if (value) element.innerHTML = value;
  });
  const toggle = document.querySelector("#language-toggle");
  toggle.textContent = language === "en" ? "繁" : "EN";
  toggle.setAttribute("aria-label", language === "en" ? "切換語言" : "Switch language");
  renderSchemeContent();
}

document.querySelector("#language-toggle").addEventListener("click", () => {
  applyLanguage(language === "en" ? "zh-HK" : "en");
});
document.querySelector("#scheme-select").addEventListener("change", (event) => {
  selectedYear = event.target.value;
  const url = new URL(window.location.href);
  url.searchParams.set("year", selectedYear);
  window.history.replaceState(null, "", url);
  renderSchemeContent(true);
});
document.querySelector("#session-select").addEventListener("change", renderSelectedSession);

const mortgageForm = document.querySelector("#mortgage-form");
mortgageForm.addEventListener("input", () => renderMortgageResults());
mortgageForm.addEventListener("submit", (event) => {
  event.preventDefault();
  renderMortgageResults();
});

applyLanguage(language);
