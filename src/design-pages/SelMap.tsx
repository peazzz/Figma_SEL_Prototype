import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { closeDialogOnBackdrop } from "../components/closeDialogOnBackdrop";
import { useFamilyProfile } from "../FamilyProfile";
import WeeklySel from "../components/WeeklySel";
import DateField from "../components/DateField";
import TaskHistory from "../components/TaskHistory";
import HeaderAvatar, { HeaderFamilyName } from "../components/HeaderAvatar";
import { CollapsibleSection, SectionToggle } from "../components/CollapsibleSection";

const assetPathPrefix = `${import.meta.env.BASE_URL}assets`;
const img = `${assetPathPrefix}/9cf24.png`;
const imgVector11 = `${assetPathPrefix}/3c87e.svg`;
const imgVector1 = `${assetPathPrefix}/01bd7.svg`;

const reportMonthFormat = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Taipei", year: "numeric", month: "2-digit",
});
const novemberGeneratedAt = new Date("2026-11-30T20:15:00+08:00");
const novemberMonth = reportMonthFormat.format(novemberGeneratedAt);

function monthIndex(month: string) {
  const [year, number] = month.split("-").map(Number);
  return year * 12 + number;
}

const ethicsPreferenceKey = "sel-map-hide-ethics-notice";

function EthicsNotice({ onDismiss }: { onDismiss: (remember: boolean) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [remember, setRemember] = useState(false);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return createPortal(<dialog ref={ref} aria-labelledby="sel-ethics-title"
    className="fixed inset-0 m-auto max-h-[90dvh] w-[min(450px,calc(100%-24px))] overflow-y-auto overscroll-contain rounded-[28px] bg-white p-6 text-[#38483f] backdrop:bg-black/30 sm:p-8"
    onCancel={event => { event.preventDefault(); onDismiss(remember); }}
    onClick={event => closeDialogOnBackdrop(event, () => onDismiss(remember))}>
    <header className="mb-3 flex items-center justify-between border-b border-[#dce4df] pb-5">
      <h2 id="sel-ethics-title" className="text-[26px] font-bold text-[#315e4c]">倫理聲明</h2>
      <button type="button" aria-label="關閉倫理聲明" className="grid size-10 place-items-center rounded-lg text-[#66766d] hover:bg-[#f0f4f1]" onClick={() => onDismiss(remember)}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" /></svg>
      </button>
    </header>
    <div className="mb-4 rounded-xl bg-[#f7f3e8] p-2.5">
      <p className="border-l-2 border-[#d89b34] pl-2 leading-relaxed">SEL雷達圖是反思與對話工具，<strong>不是能力鑑定、人格測驗或品格排名。</strong></p>
    </div>
    <p className="leading-[1.6]">雷達圖的數值只呈現個人或家庭在特定時間、特定情境下的自我覺察與練習狀態，可能受到壓力、睡眠、家庭事件、年齡發展、文化表達與填答方式影響。因此，不能僅以雷達圖分數判定家長是否善於教養、孩子是否有好品格、家庭是否幸福，或個人是否「具備」某一項SEL能力。真正的SEL與品格能力，仍需在日常生活中透過關係互動、情緒調節、尊重差異、責任承擔、衝突修復與持續行動來實踐。</p>
    <label className="mt-5 inline-flex cursor-pointer items-center gap-2 text-sm">
      <input type="checkbox" checked={remember} onChange={event => setRemember(event.target.checked)} className="size-4 accent-[#315e4c]" />
      不再顯示
    </label>
  </dialog>, document.body);
}

export default function Sel() {
  const [noticeOpen, setNoticeOpen] = useState(() => {
    try { return localStorage.getItem(ethicsPreferenceKey) !== "true"; }
    catch { return true; }
  });
  function dismissNotice(remember: boolean) {
    if (remember) {
      try { localStorage.setItem(ethicsPreferenceKey, "true"); }
      catch { /* The current visit can continue without persistent storage. */ }
    }
    setNoticeOpen(false);
  }
  const { selectedFamily } = useFamilyProfile();
  const currentMonth = reportMonthFormat.format(new Date());
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const isNovemberReport = selectedMonth === novemberMonth;
  const [reportTimes, setReportTimes] = useState<Record<string, Date>>({});
  const reportKey = `${selectedFamily}:${currentMonth}`;
  const generatedAt = isNovemberReport ? novemberGeneratedAt : reportTimes[reportKey];
  return (
    <div
      className="bg-[#f8f8f2] content-stretch flex flex-col items-start relative size-full"
      data-node-id="7:1983"
      data-name="SEL成長地圖"
      style={noticeOpen ? { visibility: "hidden" } : undefined}
      inert={noticeOpen}
    >
      {noticeOpen && <EthicsNotice onDismiss={dismissNotice} />}
      <div
        className="bg-white content-stretch flex gap-[16px] items-center overflow-clip px-[40px] py-[28px] relative shrink-0 w-[1440px]"
        data-node-id="7:1984"
        data-name="網站標題與帳號"
      >
        <div
          className="[word-break:break-word] content-stretch flex flex-[1_0_0] gap-[2px] items-center min-w-px overflow-clip relative text-[#315e4c]"
          data-node-id="7:1985"
          data-name="品牌"
        >
          <p
            className="flex-[1_0_0] font-['Noto_Serif_JP:Bold'] font-bold leading-[1.5] min-w-px relative text-[26px]"
            data-node-id="7:1986"
          >
            品格、和諧、幸福心園地
          </p>
          <div
            className="flex flex-col font-['Noto_Sans_TC:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[14px] whitespace-nowrap"
            data-node-id="7:1987"
          >
            <p>
              <span className="font-['Noto_Sans_TC:Light'] font-light leading-[1.55] text-black">
                目前登入家庭：
              </span>
              <HeaderFamilyName />
            </p>
          </div>
        </div>
        <HeaderAvatar />
      </div>
      <div
        className="bg-[#e8f0eb] content-stretch cursor-pointer flex h-[48px] items-start justify-center overflow-clip relative shrink-0 w-full"
        data-node-id="7:1990"
        data-name="分頁主題"
      >
        <a
          className="content-stretch flex flex-col gap-[8px] items-center justify-center overflow-clip pt-[16px] px-[12px] relative shrink-0"
          data-node-id="7:1991"
          data-name="個人SEL雷達圖"
        >
          <p
            className="[word-break:break-word] font-['Noto_Sans_TC:Medium'] font-medium leading-none relative shrink-0 text-[#315e4c] text-[16px] text-left whitespace-nowrap"
            data-node-id="7:1993"
          >
            個人SEL雷達圖
          </p>
          <div className="h-0 relative shrink-0 w-full" data-node-id="7:1995">
            <div className="absolute inset-[-1.5px_0]">
              <img alt="" className="block max-w-none size-full" src={imgVector11} />
            </div>
          </div>
        </a>
        <a
          className="content-stretch flex gap-[8px] items-center justify-center overflow-clip pt-[16px] px-[12px] relative shrink-0"
          data-node-id="7:1996"
          data-name="家庭SEL練習雷達圖"
        >
          <p
            className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#526b60] text-[16px] text-left whitespace-nowrap"
            data-node-id="I7:1996;4185:3781"
          >
            家庭SEL練習雷達圖
          </p>
        </a>
        <a
          className="content-stretch flex gap-[8px] items-center justify-center overflow-clip pt-[16px] px-[12px] relative shrink-0"
          data-node-id="7:1997"
          data-name="品格任務歷程"
        >
          <p
            className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#526b60] text-[16px] text-left whitespace-nowrap"
            data-node-id="I7:1997;4185:3781"
          >
            品格任務歷程
          </p>
        </a>
        <a
          className="content-stretch flex gap-[8px] items-center justify-center overflow-clip pt-[16px] px-[12px] relative shrink-0"
          data-node-id="7:1998"
          data-name="家庭成長敘事月報"
        >
          <p
            className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#526b60] text-[16px] text-left whitespace-nowrap"
            data-node-id="I7:1998;4185:3781"
          >
            家庭成長敘事月報
          </p>
        </a>
        <a
          className="content-stretch flex gap-[8px] items-center justify-center overflow-clip pt-[16px] px-[12px] relative shrink-0"
          data-node-id="7:1999"
          data-name="自訂下一步目標"
        >
          <p
            className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#526b60] text-[16px] text-left whitespace-nowrap"
            data-node-id="I7:1999;4185:3781"
          >
            自訂下一步目標
          </p>
        </a>
      </div>
      <div
        className="content-stretch flex items-start overflow-clip relative shrink-0 w-[1440px]"
        data-node-id="7:2000"
        data-name="頁面主體"
      >
        <div
          className="bg-white content-stretch flex flex-col gap-[12px] items-start overflow-clip p-[24px] relative shrink-0 w-[264px]"
          data-node-id="7:2001"
          data-name="八大主導覽"
        >
          <a
            className="content-stretch cursor-pointer flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
            data-node-id="7:2002"
            data-name="導覽 / 家庭首頁"
          >
            <p
              className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#253e38] text-[16px] text-center whitespace-nowrap"
              data-node-id="I7:2002;515:8823"
            >
              家庭品格幸福儀表板
            </p>
          </a>
          <a
            className="content-stretch cursor-pointer flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
            data-node-id="7:2003"
            data-name="導覽 / 家長陪伴學院"
          >
            <p
              className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#253e38] text-[16px] text-center whitespace-nowrap"
              data-node-id="I7:2003;515:8823"
            >
              家長陪伴學院
            </p>
          </a>
          <a
            className="content-stretch cursor-pointer flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
            data-node-id="7:2004"
            data-name="導覽 / 親子故事與閱讀館"
          >
            <p
              className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#253e38] text-[16px] text-center whitespace-nowrap"
              data-node-id="I7:2004;515:8823"
            >
              親子故事與閱讀館
            </p>
          </a>
          <a
            className="content-stretch cursor-pointer flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
            data-node-id="7:2005"
            data-name="導覽 / 品格影音館"
          >
            <p
              className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#253e38] text-[16px] text-center whitespace-nowrap"
              data-node-id="I7:2005;515:8823"
            >
              品格影音館
            </p>
          </a>
          <a
            className="content-stretch cursor-pointer flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
            data-node-id="7:2006"
            data-name="導覽 / 家庭任務館"
          >
            <p
              className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#253e38] text-[16px] text-center whitespace-nowrap"
              data-node-id="I7:2006;515:8823"
            >
              家庭任務館
            </p>
          </a>
          <a
            className="content-stretch cursor-pointer flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
            data-node-id="7:2007"
            data-name="導覽 / 無3C家庭日"
          >
            <p
              className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#253e38] text-[16px] text-center whitespace-nowrap"
              data-node-id="I7:2007;515:8823"
            >
              無3C家庭日
            </p>
          </a>
          <div
            className="bg-[#315e4c] content-stretch flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
            data-node-id="7:2008"
            data-name="導覽 / SEL成長地圖"
          >
            <p
              className="[word-break:break-word] font-['Noto_Sans_TC:Bold'] font-bold leading-none relative shrink-0 text-[16px] text-center text-white whitespace-nowrap"
              data-node-id="I7:2008;515:8823"
            >
              SEL成長地圖
            </p>
          </div>
          <a
            className="content-stretch cursor-pointer flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
            data-node-id="7:2009"
            data-name="導覽 / 資源與支持"
          >
            <p
              className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#253e38] text-[16px] text-center whitespace-nowrap"
              data-node-id="I7:2009;515:8823"
            >
              資源與支持
            </p>
          </a>
        </div>
        <div
          className="topic-sections content-stretch flex flex-col items-start overflow-clip p-[40px] relative self-stretch shrink-0 w-[1176px]"
          data-node-id="7:2010"
          data-name="家庭首頁內容"
        >
          <p
            className="[word-break:break-word] font-['Noto_Sans_TC:Bold'] font-bold leading-[1.6] relative shrink-0 text-[#253e38] text-[32px] whitespace-nowrap"
            data-node-id="7:2011"
          >
            SEL成長地圖
          </p>
          <div className="h-0 relative shrink-0 w-[1096px]" data-node-id="7:2012">
            <div className="absolute inset-[-0.5px_0]">
              <img alt="" className="block max-w-none size-full" src={imgVector1} />
            </div>
          </div>
          <CollapsibleSection label="個人 SEL 雷達圖"
            className="content-stretch flex flex-col gap-[28px] items-start relative shrink-0 w-full"
            data-node-id="7:2013"
            data-name="個人SEL雷達圖"
          >
            <div
              className="content-stretch flex gap-[28px] items-center relative shrink-0 w-full"
              data-node-id="7:2014"
            >
              <p
                className="[word-break:break-word] flex-[1_0_0] font-['Noto_Sans_TC:Bold'] font-bold leading-[1.6] min-w-px relative text-[#253e38] text-[23px]"
                data-node-id="7:2015"
              >
                個人 SEL 雷達圖
              </p>
              <SectionToggle />
            </div>
            <WeeklySel />
          </CollapsibleSection>
          <div className="h-0 relative shrink-0 w-[1096px]" data-node-id="7:2058">
            <div className="absolute inset-[-0.5px_0]">
              <img alt="" className="block max-w-none size-full" src={imgVector1} />
            </div>
          </div>
          <div
            className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full"
            data-node-id="7:2059"
            data-name="家庭SEL練習雷達圖"
          >
            <div
              className="[word-break:break-word] content-stretch flex gap-[16px] items-center leading-[1.6] relative shrink-0 w-full whitespace-nowrap"
              data-node-id="7:2060"
            >
              <p
                className="font-['Noto_Sans_TC:Bold'] font-bold relative shrink-0 text-[#253e38] text-[23px]"
                data-node-id="7:2061"
              >
                家庭 SEL 練習雷達圖
              </p>
              <p
                className="font-['Noto_Sans_TC:Regular'] font-normal relative shrink-0 text-[#69786f] text-[14px]"
                data-node-id="7:2062"
              >
                彙整家庭成員本週的素材探索紀錄
              </p>
            </div>
            <WeeklySel family />
          </div>
          <div className="h-0 relative shrink-0 w-[1096px]" data-node-id="7:2098">
            <div className="absolute inset-[-0.5px_0]">
              <img alt="" className="block max-w-none size-full" src={imgVector1} />
            </div>
          </div>
          <CollapsibleSection label="品格任務歷程"
            className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full"
            data-node-id="7:2099"
            data-name="品格任務歷程"
          >
            <div
              className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full"
              data-node-id="7:2100"
            >
              <p
                className="[word-break:break-word] flex-[1_0_0] font-['Noto_Sans_TC:Bold'] font-bold leading-[1.6] min-w-px relative text-[#253e38] text-[23px]"
                data-node-id="7:2101"
              >
                品格任務歷程
              </p>
              <SectionToggle />
            </div>
            <TaskHistory />
          </CollapsibleSection>
          <div className="h-0 relative shrink-0 w-[1096px]" data-node-id="7:2167">
            <div className="absolute inset-[-0.5px_0]">
              <img alt="" className="block max-w-none size-full" src={imgVector1} />
            </div>
          </div>
          <CollapsibleSection label="家庭成長敘事月報"
            className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full"
            data-node-id="7:2168"
            data-name="家庭成長敘事月報"
          >
            <div
              className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full"
              data-node-id="7:2169"
            >
              <p
                className="[word-break:break-word] flex-[1_0_0] font-['Noto_Sans_TC:Bold'] font-bold leading-[1.6] min-w-px relative text-[#253e38] text-[23px]"
                data-node-id="7:2170"
              >
                家庭成長敘事月報
              </p>
              <SectionToggle />
            </div>
            <div
              className="content-stretch flex gap-[16px] items-center relative shrink-0"
              data-node-id="7:2172"
              data-name="Frame"
            >
              <label htmlFor="sel-report-month"
                className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#315e4c] text-[16px] whitespace-nowrap"
                data-node-id="7:2173"
              >
                月份：
              </label>
              <span className="inline-flex rounded-[5px] border border-[#a8b8af] bg-white text-[#293d35]">
                <DateField id="sel-report-month" type="month" value={selectedMonth}
                  min={novemberMonth < currentMonth ? novemberMonth : currentMonth}
                  max={currentMonth}
                  step={Math.max(1, monthIndex(currentMonth) - monthIndex(novemberMonth))}
                  onChange={event => {
                    const month = event.currentTarget.value;
                    if (month && event.currentTarget.validity.valid) setSelectedMonth(month);
                  }}
                />
              </span>
            </div>
            <div
              className="[word-break:break-word] bg-[#eaf2f7] content-stretch flex flex-col font-['Noto_Sans_TC:Regular'] font-normal gap-[10px] min-h-[460px] items-end justify-center p-[22px] relative rounded-[20px] shrink-0 w-full"
              data-node-id="7:2176"
              data-name="家庭成長敘事月報"
            >
              {generatedAt ? <>
              <div
                className="mx-auto flex w-full max-w-[42em] flex-1 flex-col justify-center text-[16px] leading-[1.8] font-normal text-[#34483f] sm:text-[17px]"
                data-node-id="7:2177"
              >
                <ul className="list-disc space-y-3 ps-5 marker:text-[#698275]">
                  {isNovemberReport ? <>
                    <li>十一月，我們一家練習了<strong className="font-medium">「傾聽」與「表達感受」</strong>。</li>
                    <li>家庭會議時，我們輪流分享一件開心的事和一件煩惱的事。聽完再問一句「你希望我怎麼幫忙？」，讓大家更敢開口。</li>
                    <li>這個月有兩次晚餐，我們把手機留在客廳。下個月想讓孩子輪流出題，挑一個全家都想聊的話題。</li>
                  </> : <>
                  <li>
                    本月我們一家最常練習的是<strong className="font-medium">「自我管理」與「人際關係」</strong>。
                  </li>
                  <li>
                    我們一起看了「汪汪在哪裡？」的影片，我們也慢慢在手足衝突中，學會使用「先命名情緒，再討論規則」的策略。
                  </li>
                  <li>
                    我們家「無3C家庭日」已進行兩次！第一次好困難呀（自我評分僅有３分），但第二次我們一起以桌遊與炒菜替代手機使用了！下個月我們也想要繼續試試看！
                  </li>
                  </>}
                </ul>
              </div>
              <time dateTime={generatedAt.toISOString()}
                className="shrink-0 text-right text-[13px] leading-normal text-[#586c62]"
                data-node-id="7:2178"
              >
                生成時間：{generatedAt.toLocaleString("zh-TW", { timeZone: "Asia/Taipei", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })}
              </time>
              </> : <button
                type="button"
                className="self-center w-[220px] max-w-full rounded-[10px] bg-[#315e4c] py-3 text-white"
                onClick={() => {
                  const now = new Date();
                  setReportTimes(previous => ({ ...previous, [reportKey]: now }));
                }}
              >生成月報</button>}
            </div>
          </CollapsibleSection>
          <div className="h-0 relative shrink-0 w-[1096px]" data-node-id="7:2179">
            <div className="absolute inset-[-0.5px_0]">
              <img alt="" className="block max-w-none size-full" src={imgVector1} />
            </div>
          </div>
          <CollapsibleSection label="自訂下一步目標" empty
            className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full"
            data-node-id="7:2180"
          >
            <p
              className="[word-break:break-word] flex-[1_0_0] font-['Noto_Sans_TC:Bold'] font-bold leading-[1.6] min-w-px relative text-[#253e38] text-[23px]"
              data-node-id="7:2181"
            >
              自訂下一步目標
            </p>
            <SectionToggle />
          </CollapsibleSection>
        </div>
      </div>
    </div>
  );
}
