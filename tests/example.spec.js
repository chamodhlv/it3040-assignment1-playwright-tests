import { test, expect } from "@playwright/test";

const INPUT = 'textarea[placeholder="Input Your Singlish Text Here."]';
const OUTPUT = "div.whitespace-pre-wrap.overflow-y-auto.bg-slate-50";

test.beforeEach(async ({ page }) => {
  await page.goto("https://www.swifttranslator.com/");
});

//TESTS CASES ARRAY

const cases = [
  {
    id: "Pos_Fun_0001",
    input: "mama gedhara vaeda karanavaa",
    expected: "මම ගෙදර වැඩ කරනවා",
  },
  {
    id: "Pos_Fun_0002",
    input: "api heta kadee yamu",
    expected: "අපි හෙට කඩේ යමු",
  },
  {
    id: "Pos_Fun_0003",
    input: "oya iiyee gedhara giyaadha?",
    expected: "ඔය ඊයේ ගෙදර ගියාද?",
  },
  {
    id: "Pos_Fun_0004",
    input: "oyaata adha velaava thiyenavadha?",
    expected: "ඔයාට අද වෙලාව තියෙනවද?",
  },
  {
    id: "Pos_Fun_0005",
    input: "poddak issarahata  enna",
    expected: "පොඩ්ඩක් ඉස්සරහට එන්න",
  },
  {
    id: "Pos_Fun_0006",
    input: "mata adha yanna baehae",
    expected: "මට අද යන්න බැහැ",
  },
  {
    id: "Pos_Fun_0007",
    input: "karuNaakaralaa eeka balanna puluvandha?",
    expected: "කරුණාකරලා ඒක බලන්න පුලුවන්ද?",
  },
  {
    id: "Pos_Fun_0008",
    input: "mehema karapan dhaenvath",
    expected: "මෙහෙම කරපන් දැන්වත්",
  },
  {
    id: "Pos_Fun_0009",
    input: "suba dhavasak veevaa!",
    expected: "සුබ දවසක් වේවා!",
  },
  {
    id: "Pos_Fun_0010",
    input: "mata podi nidhi mathaka aavaa",
    expected: "මට පොඩි නිදි මතක ආවා",
  },
  {
    id: "Pos_Fun_0011",
    input: "adha Zoom meeting ekak thiyenavaa",
    expected: "අද Zoom meeting එකක් තියෙනවා",
  },
  {
    id: "Pos_Fun_0012",
    input: "yaaluva Colombo enna hadhannee",
    expected: "යාලුව Colombo එන්න හදන්නේ",
  },
  {
    id: "Pos_Fun_0013",
    input: "mataparakkuvenavaa",
    expected: "මටපරක්කුවෙනවා",
  },
  {
    id: "Pos_Fun_0014",
    input: "oyaalaa monavadha karanne",
    expected: "ඔයාලා මොනවද කරන්නේ",
  },
  {
    id: "Pos_Fun_0015",
    input: "bus eka kohedha yannea?",
    expected: "bus එක කොහෙද යන්නේ?",
  },
  {
    id: "Pos_Fun_0016",
    input: "magee bill eka Rs. 2450",
    expected: "මගේ bill එක Rs. 2450",
  },
  {
    id: "Pos_Fun_0017",
    input: "class eka 8.30 AM patan gannavaa",
    expected: "class එක 8.30 AM පටන් ගන්නවා",
  },
  {
    id: "Pos_Fun_0018",
    input: "exam eka 2026-02-10 thiyenne",
    expected: "exam එක 2026-02-10 තියෙන්නෙ",
  },
  {
    id: "Pos_Fun_0019",
    input: "hari hari lassanayi",
    expected: "හරි හරි ලස්සනයි",
  },
  {
    id: "Pos_Fun_0020",
    input: "mama dhaen vaedata yanavaa, haebaeyi passe enavaa",
    expected: "මම දැන් වැඩට යනවා, හැබැයි පස්සෙ එනවා",
  },
  {
    id: "Pos_Fun_0021",
    input: "oya enne naethnam mama yanne naehae",
    expected: "ඔය එන්නෙ නැත්නම් මම යන්නෙ නැහැ",
  },
  {
    id: "Pos_Fun_0022",
    input: "mama dhaenan hitiye naee machan",
    expected: "මම දැනන් හිටියෙ නෑ මචන්",
  },
  {
    id: "Pos_Fun_0023",
    input:
      "adha udhee idhala vaessa vahina nisaa api gamana yanne nathuva inna balanne",
    expected: "අද උදේ ඉදල වැස්ස වහින නිසා අපි ගමන යන්නෙ නතුව ඉන්න බලන්නෙ",
  },
  {
    id: "Pos_Fun_0024",
    input: "mama dhaen yanna oone\noyath ekka passe kathaa karannam",
    expected: "මම දැන් යන්න ඕනෙ\nඔයත් එක්ක පස්සෙ කතා කරන්නම්",
  },
  {
    id: "Neg_Fun_0001",
    input: "mamahetaudheemagedharayanavaa",
    expected: "මමහෙටඋදේමගෙදරයනවා",
  },
  {
    id: "Neg_Fun_0002",
    input: "adooo bn eka siraavata patta",
    expected: "අඩෝ බන් එක සිරාවට පට්ට",
  },
  {
    id: "Neg_Fun_0003",
    input: "MAMA gedhara paeththe yanavaa",
    expected: "මම ගෙදර පැත්තෙ යනවා",
  },
  {
    id: "Neg_Fun_0004",
    input: "pleasemama adha officeedhdhi latevenavaa",
    expected: "pleaseමම අද officeඑද්දි lateවෙනවා",
  },
  {
    id: "Neg_Fun_0005",
    input: "mama heta giyaa",
    expected: "මම හෙට යනවා",
  },
  {
    id: "Neg_Fun_0006",
    input: "Kohomadha eeka balanna puluvan",
    expected: "කොහොමද ඒක බලන්න පුලුවන්",
  },
  {
    id: "Neg_Fun_0007",
    input: "otp eka sms ekakin asap evanna",
    expected: "otp එක sma එකකින් asap එවන්න",
  },
  {
    id: "Neg_Fun_0008",
    input: "hmm eeka thamayi",
    expected: "හ්ම් එක තමයි",
  },
  {
    id: "Neg_Fun_0009",
    input: "yanavaa mama paQQthi",
    expected: "මම පංති යනවා",
  },
  {
    id: "Neg_Fun_0010",
    input: "mama gedhara giya nisaa adha enne na",
    expected: "මම ගෙදර ගිය නිසා අද එන්නෙ නෑ",
  },
];

for (const c of cases) {
  test(c.id, async ({ page }) => {
    await page.fill(INPUT, c.input);

    await expect(page.locator(OUTPUT)).not.toHaveText("", { timeout: 5000 });

    await expect(page.locator(OUTPUT)).toContainText(c.expected);
  });
}

//UI TEST — CHECK WEATHER THE OUTPUT IS READ ONLY

test("Pos_UI_0001 — output field is read-only", async ({ page }) => {
  await page.fill(INPUT, "mama gedhara yanavaa");
  const outputBox = page.locator(OUTPUT);
  await expect(outputBox).not.toHaveText("", { timeout: 5000 });

  //going to fail because it's a div
  const isEditable = await outputBox.evaluate((el) => el.isContentEditable);
  expect(isEditable).toBe(false);
});
