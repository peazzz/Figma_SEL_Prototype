import { modes, phoneFreePeriods, useFamilyProfile } from "../FamilyProfile";
import FamilyDayPrint from "../components/FamilyDayPrint";
import FamilyDayBackdrop from "../components/FamilyDayBackdrop";
import FamilyDayBell from "../components/FamilyDayBell";
import FamilyReflection from "../components/FamilyReflection";
import FamilyCalendar from "../components/FamilyCalendar";
import ScheduleFields from "../components/ScheduleFields";
import HeaderAvatar, { HeaderFamilyName } from "../components/HeaderAvatar";
import { CollapsibleSection, SectionToggle } from "../components/CollapsibleSection";

const assetPathPrefix = `${import.meta.env.BASE_URL}assets`;
const img = `${assetPathPrefix}/9cf24.png`;
const img3C = `${assetPathPrefix}/0c66b.png`;
const imgVector11 = `${assetPathPrefix}/bdd17.svg`;
const imgVector1 = `${assetPathPrefix}/01bd7.svg`;

function FamilyConsensus() {
  const { plan, updatePlan } = useFamilyProfile();
  const { mode, schedules } = plan;
  const schedule = schedules[mode];

  return (
    <section className="relative flex w-full flex-col items-start gap-[14px] overflow-hidden rounded-[20px] p-[28px] text-[#315e4c]">
      <img alt="" src={img3C} className="pointer-events-none absolute inset-0 size-full object-cover" />
      <FamilyDayBackdrop />
      <div className="relative flex w-full items-center justify-between">
        <h3 className="text-xl font-bold">無3C家庭日</h3>
        <FamilyDayBell />
      </div>
      <div role="group" aria-label="模式" className="relative flex flex-wrap items-center gap-2">
        <span>模式：</span>
        {modes.map(option => (
          <button type="button" key={option} aria-pressed={mode === option}
            className="rounded-xl border border-[#d6ded3] bg-white px-4 py-2 font-medium aria-pressed:bg-[#315e4c] aria-pressed:text-white"
            onClick={() => updatePlan({ ...plan, mode: option })}>
            {option}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="relative space-y-2 text-[#64736c]">
        {mode === "共識版" && <div role="group" aria-label="不使用手機的時段" className="flex flex-wrap items-center gap-3">
          {phoneFreePeriods.map(period => <label key={period} className="flex cursor-pointer items-center gap-1.5">
            <input type="checkbox" className="size-4 accent-[#315e4c]" checked={plan.phoneFreePeriods.includes(period)}
              onChange={event => updatePlan({ ...plan, phoneFreePeriods: event.target.checked
                ? [...plan.phoneFreePeriods, period] : plan.phoneFreePeriods.filter(item => item !== period) })} />
            {period}
          </label>)}
          <span>不使用手機</span>
        </div>}
        {mode === "活動版" && <p>以親子共讀、桌遊、烹飪、散步、家事合作、社區服務或戶外活動作為替代</p>}
      </div>
      <ScheduleFields key={mode} schedule={schedule} save={change => updatePlan({ ...plan, schedules: { ...schedules, [mode]: { ...schedule, ...change } } })}>
        <FamilyDayPrint />
      </ScheduleFields>
    </section>
  );
}

export default function Component3C() {
  return (
    <div
      className="bg-[#f8f8f2] content-stretch flex flex-col items-start relative size-full"
      data-node-id="7:1861"
      data-name="無3C家庭日"
    >
      <div
        className="bg-white content-stretch flex gap-[16px] items-center overflow-clip px-[40px] py-[28px] relative shrink-0 w-[1440px]"
        data-node-id="7:1862"
        data-name="網站標題與帳號"
      >
        <div
          className="[word-break:break-word] content-stretch flex flex-[1_0_0] gap-[2px] items-center min-w-px overflow-clip relative text-[#315e4c]"
          data-node-id="7:1863"
          data-name="品牌"
        >
          <p
            className="flex-[1_0_0] font-['Noto_Serif_JP:Bold'] font-bold leading-[1.5] min-w-px relative text-[26px]"
            data-node-id="7:1864"
          >
            品格、和諧、幸福心園地
          </p>
          <div
            className="flex flex-col font-['Noto_Sans_TC:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[14px] whitespace-nowrap"
            data-node-id="7:1865"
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
        data-node-id="7:1868"
        data-name="分頁主題"
      >
        <a
          className="content-stretch flex flex-col gap-[8px] items-center justify-center overflow-clip pt-[16px] px-[12px] relative shrink-0"
          data-node-id="7:1869"
          data-name="家庭數位共識"
        >
          <p
            className="[word-break:break-word] font-['Noto_Sans_TC:Medium'] font-medium leading-none relative shrink-0 text-[#315e4c] text-[16px] text-left whitespace-nowrap"
            data-node-id="7:1871"
          >
            家庭數位共識
          </p>
          <div className="h-0 relative shrink-0 w-full" data-node-id="7:1873">
            <div className="absolute inset-[-1.5px_0]">
              <img alt="" className="block max-w-none size-full" src={imgVector11} />
            </div>
          </div>
        </a>
        <a
          className="content-stretch flex gap-[8px] items-center justify-center overflow-clip pt-[16px] px-[12px] relative shrink-0"
          data-node-id="7:1874"
          data-name="替代活動工具包"
        >
          <p
            className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#526b60] text-[16px] text-left whitespace-nowrap"
            data-node-id="I7:1874;4185:3781"
          >
            替代活動工具包
          </p>
        </a>
        <a
          className="content-stretch flex gap-[8px] items-center justify-center overflow-clip pt-[16px] px-[12px] relative shrink-0"
          data-node-id="7:1875"
          data-name="家庭日行事曆"
        >
          <p
            className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#526b60] text-[16px] text-left whitespace-nowrap"
            data-node-id="I7:1875;4185:3781"
          >
            家庭日行事曆
          </p>
        </a>
        <a
          className="content-stretch flex gap-[8px] items-center justify-center overflow-clip pt-[16px] px-[12px] relative shrink-0"
          data-node-id="7:1876"
          data-name="實踐反思"
        >
          <p
            className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#526b60] text-[16px] text-left whitespace-nowrap"
            data-node-id="I7:1876;4185:3781"
          >
            實踐反思
          </p>
        </a>
      </div>
      <div
        className="content-stretch flex items-start overflow-clip relative shrink-0 w-[1440px]"
        data-node-id="7:1877"
        data-name="頁面主體"
      >
        <div
          className="bg-white content-stretch flex flex-col gap-[12px] items-start overflow-clip p-[24px] relative shrink-0 w-[264px]"
          data-node-id="7:1878"
          data-name="八大主導覽"
        >
          <a
            className="content-stretch cursor-pointer flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
            data-node-id="7:1879"
            data-name="導覽 / 家庭首頁"
          >
            <p
              className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#253e38] text-[16px] text-center whitespace-nowrap"
              data-node-id="I7:1879;515:8823"
            >
              家庭品格幸福儀表板
            </p>
          </a>
          <a
            className="content-stretch cursor-pointer flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
            data-node-id="7:1880"
            data-name="導覽 / 家長陪伴學院"
          >
            <p
              className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#253e38] text-[16px] text-center whitespace-nowrap"
              data-node-id="I7:1880;515:8823"
            >
              家長陪伴學院
            </p>
          </a>
          <a
            className="content-stretch cursor-pointer flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
            data-node-id="7:1881"
            data-name="導覽 / 親子故事與閱讀館"
          >
            <p
              className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#253e38] text-[16px] text-center whitespace-nowrap"
              data-node-id="I7:1881;515:8823"
            >
              親子故事與閱讀館
            </p>
          </a>
          <a
            className="content-stretch cursor-pointer flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
            data-node-id="7:1882"
            data-name="導覽 / 品格影音館"
          >
            <p
              className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#253e38] text-[16px] text-center whitespace-nowrap"
              data-node-id="I7:1882;515:8823"
            >
              品格影音館
            </p>
          </a>
          <a
            className="content-stretch cursor-pointer flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
            data-node-id="7:1883"
            data-name="導覽 / 家庭任務館"
          >
            <p
              className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#253e38] text-[16px] text-center whitespace-nowrap"
              data-node-id="I7:1883;515:8823"
            >
              家庭任務館
            </p>
          </a>
          <div
            className="bg-[#315e4c] content-stretch flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
            data-node-id="7:1884"
            data-name="導覽 / 無3C家庭日"
          >
            <p
              className="[word-break:break-word] font-['Noto_Sans_TC:Bold'] font-bold leading-none relative shrink-0 text-[16px] text-center text-white whitespace-nowrap"
              data-node-id="I7:1884;515:8823"
            >
              無3C家庭日
            </p>
          </div>
          <a
            className="content-stretch cursor-pointer flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
            data-node-id="7:1885"
            data-name="導覽 / SEL成長地圖"
          >
            <p
              className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#253e38] text-[16px] text-center whitespace-nowrap"
              data-node-id="I7:1885;515:8823"
            >
              SEL成長地圖
            </p>
          </a>
          <a
            className="content-stretch cursor-pointer flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
            data-node-id="7:1886"
            data-name="導覽 / 資源與支持"
          >
            <p
              className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#253e38] text-[16px] text-center whitespace-nowrap"
              data-node-id="I7:1886;515:8823"
            >
              資源與支持
            </p>
          </a>
        </div>
        <div
          className="topic-sections content-stretch flex flex-col items-start justify-end overflow-clip p-[40px] relative shrink-0 w-[1176px]"
          data-node-id="7:1887"
          data-name="內容"
        >
          <div
            className="content-stretch flex items-start relative shrink-0"
            data-node-id="7:1888"
            data-name="無3C家庭日"
          >
            <p
              className="[word-break:break-word] font-['Noto_Sans_TC:Bold'] font-bold leading-[1.6] relative shrink-0 text-[#253e38] text-[32px] whitespace-nowrap"
              data-node-id="7:1889"
            >
              無3C家庭日
            </p>
          </div>
          <div className="h-0 relative shrink-0 w-[1096px]" data-node-id="7:1890">
            <div className="absolute inset-[-0.5px_0]">
              <img alt="" className="block max-w-none size-full" src={imgVector1} />
            </div>
          </div>
          <CollapsibleSection label="家庭數位共識"
            className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full"
            data-node-id="7:1891"
            data-name="家庭數位共識"
          >
            <div
              className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full"
              data-node-id="7:1892"
            >
              <p
                className="[word-break:break-word] flex-[1_0_0] font-['Noto_Sans_TC:Bold'] font-bold leading-[1.6] min-w-px relative text-[#253e38] text-[23px]"
                data-node-id="7:1893"
              >
                家庭數位共識
              </p>
              <SectionToggle />
            </div>
            <FamilyConsensus />
          </CollapsibleSection>
          <div className="h-0 relative shrink-0 w-[1096px]" data-node-id="7:1940">
            <div className="absolute inset-[-0.5px_0]">
              <img alt="" className="block max-w-none size-full" src={imgVector1} />
            </div>
          </div>
          <CollapsibleSection label="替代活動工具包"
            className="content-stretch flex items-center justify-center relative shrink-0 w-full"
            data-node-id="7:1941"
            data-name="替代活動工具"
          >
            <div
              className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-w-px relative"
              data-node-id="7:1942"
            >
              <div
                className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full"
                data-node-id="7:1943"
              >
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Noto_Sans_TC:Bold'] font-bold leading-[1.6] min-w-px relative text-[#253e38] text-[23px]"
                  data-node-id="7:1944"
                >
                  替代活動工具包
                </p>
                <SectionToggle />
              </div>
              <div
                className="bg-[#ffe6e6] content-stretch flex flex-col gap-[10px] items-start overflow-clip p-[22px] relative rounded-[20px] shrink-0 w-full"
                data-node-id="7:1946"
                data-name="出版物"
              >
                <p
                  className="[word-break:break-word] font-['Noto_Sans_TC:Bold'] font-bold leading-[1.55] relative shrink-0 text-[#253e38] text-[24px] w-[310px]"
                  data-node-id="7:1947"
                >
                  出版物
                </p>
                <a
                  className="bg-white border border-[#d6ded3] border-solid content-stretch cursor-pointer flex gap-[8px] items-center justify-center overflow-clip px-[12px] py-[14px] relative rounded-[12px] shrink-0"
                  data-node-id="7:1948"
                  data-name="查看任務  →"
                >
                  <p
                    className="[word-break:break-word] font-['Noto_Sans_TC:Medium'] font-medium leading-none relative shrink-0 text-[#315e4c] text-[16px] text-left whitespace-pre"
                    data-node-id="I7:1948;4185:3781"
                  >{`前往網站  →`}</p>
                </a>
              </div>
            </div>
          </CollapsibleSection>
          <div className="h-0 relative shrink-0 w-[1096px]" data-node-id="7:1949">
            <div className="absolute inset-[-0.5px_0]">
              <img alt="" className="block max-w-none size-full" src={imgVector1} />
            </div>
          </div>
          <CollapsibleSection label="家庭日行事曆"
            className="content-stretch flex flex-col gap-[28px] items-start relative shrink-0 w-full"
            data-node-id="7:1950"
            data-name="家庭日行事曆"
          >
            <div
              className="content-stretch flex gap-[28px] items-center relative shrink-0 w-full"
              data-node-id="7:1951"
            >
              <p
                className="[word-break:break-word] flex-[1_0_0] font-['Noto_Sans_TC:Bold'] font-bold leading-[1.6] min-w-px relative text-[#253e38] text-[23px]"
                data-node-id="7:1952"
              >
                家庭日行事曆
              </p>
              <SectionToggle />
            </div>
            <FamilyCalendar />
          </CollapsibleSection>
          <div className="h-0 relative shrink-0 w-[1096px]" data-node-id="7:1978">
            <div className="absolute inset-[-0.5px_0]">
              <img alt="" className="block max-w-none size-full" src={imgVector1} />
            </div>
          </div>
          <div
            className="flex w-full flex-col items-start gap-3"
            data-node-id="7:1979"
            data-name="實踐反思"
          >
            <p
              className="[word-break:break-word] font-['Noto_Sans_TC:Bold'] font-bold leading-[1.6] relative shrink-0 text-[#253e38] text-[23px] whitespace-nowrap"
              data-node-id="7:1980"
            >
              實踐反思
            </p>
            <FamilyReflection />
          </div>
        </div>
      </div>
    </div>
  );
}
