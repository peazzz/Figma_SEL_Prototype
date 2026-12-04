import { MeetingScheduleCard } from "../components/FamilyMeeting";
import FamilyDayBackdrop from "../components/FamilyDayBackdrop";
import ScheduleCard from "../components/ScheduleCard";
import { modes, useFamilyProfile } from "../FamilyProfile";
import FamilyDayBell from "../components/FamilyDayBell";
import { useContext } from "react";
import HeaderAvatar, { AccountLifecycleContext, HeaderFamilyName } from "../components/HeaderAvatar";
import { CollapsibleSection, SectionToggle } from "../components/CollapsibleSection";
import BannerCarousel from "../components/BannerCarousel";

const assetPathPrefix = `${import.meta.env.BASE_URL}assets`;
const img1 = `${assetPathPrefix}/f164d.png`;
const img = `${assetPathPrefix}/9cf24.png`;
const img3 = `${assetPathPrefix}/1aba5.png`;
const img4 = `${assetPathPrefix}/e970d.png`;
const img5 = `${assetPathPrefix}/c26d2.png`;
const img6 = `${assetPathPrefix}/0038d.png`;
const img3C = `${assetPathPrefix}/0c66b.png`;
const imgVector11 = `${assetPathPrefix}/23674.svg`;
const imgVector1 = `${assetPathPrefix}/01bd7.svg`;
export default function Component() {
  const { plan, updatePlan } = useFamilyProfile();
  const { day, start, end } = plan.schedules[plan.mode];
  const { signedOut } = useContext(AccountLifecycleContext);
  return (
    <div
      className="bg-[#f8f8f2] content-stretch flex flex-col items-start relative size-full"
      data-node-id="7:205"
      data-name="家庭首頁｜每日記錄"
    >
      <div
        className="bg-white content-stretch flex gap-[16px] items-center overflow-clip px-[40px] py-[28px] relative shrink-0 w-[1440px]"
        data-node-id="7:206"
        data-name="網站標題與帳號"
      >
        <div
          className="[word-break:break-word] content-stretch flex flex-[1_0_0] gap-[2px] items-center min-w-px overflow-clip relative text-[#315e4c]"
          data-node-id="7:207"
          data-name="品牌"
        >
          <p
            className="flex-[1_0_0] font-['Noto_Serif_JP:Bold'] font-bold leading-[1.5] min-w-px relative text-[26px]"
            data-node-id="7:208"
          >
            品格、和諧、幸福心園地
          </p>
          {!signedOut && <div
            className="flex flex-col font-['Noto_Sans_TC:Regular'] font-normal justify-center leading-[0] relative shrink-0 text-[14px] whitespace-nowrap"
            data-node-id="7:209"
          >
            <p>
              <span className="font-['Noto_Sans_TC:Light'] font-light leading-[1.55] text-black">
                目前登入家庭：
              </span>
              <HeaderFamilyName />
            </p>
          </div>}
        </div>
        <HeaderAvatar />
      </div>
      <BannerCarousel />
      <div
        className="bg-[#e8f0eb] content-stretch cursor-pointer flex h-[48px] items-start justify-center overflow-clip relative shrink-0 w-full"
        data-node-id="7:272"
        data-name="分頁主題"
      >
        <a
          className="content-stretch flex flex-col gap-[8px] items-center justify-center overflow-clip pt-[16px] px-[12px] relative shrink-0"
          data-node-id="7:273"
          data-name="每日記錄"
        >
          <p
            className="[word-break:break-word] font-['Noto_Sans_TC:Medium'] font-medium leading-none relative shrink-0 text-[#315e4c] text-[16px] text-left whitespace-nowrap"
            data-node-id="7:275"
          >
            每日記錄
          </p>
          <div className="h-0 relative shrink-0 w-full" data-node-id="7:277">
            <div className="absolute inset-[-1.5px_0]">
              <img alt="" className="block max-w-none size-full" src={imgVector11} />
            </div>
          </div>
        </a>
        <a
          className="content-stretch flex gap-[8px] items-center justify-center overflow-clip pt-[16px] px-[12px] relative shrink-0"
          data-node-id="7:278"
          data-name="本週目標"
        >
          <p
            className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#526b60] text-[16px] text-left whitespace-nowrap"
            data-node-id="I7:278;4185:3781"
          >
            本週目標
          </p>
        </a>
        <a
          className="content-stretch flex gap-[8px] items-center justify-center overflow-clip pt-[16px] px-[12px] relative shrink-0"
          data-node-id="7:279"
          data-name="行程排定"
        >
          <p
            className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#526b60] text-[16px] text-left whitespace-nowrap"
            data-node-id="I7:279;4185:3781"
          >
            行程排定
          </p>
        </a>
      </div>
      <div
        className="content-stretch flex items-start overflow-clip relative shrink-0 w-[1440px]"
        data-node-id="7:280"
        data-name="頁面主體"
      >
        <div
          className="content-stretch flex flex-col items-start justify-center relative shrink-0"
          data-node-id="7:281"
          data-name="八大主題覽"
        >
          <div
            className="bg-white content-stretch flex flex-col gap-[12px] items-start overflow-clip p-[24px] relative shrink-0 w-[264px]"
            data-node-id="7:282"
            data-name="八大主導覽"
          >
            <div
              className="bg-[#315e4c] content-stretch flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
              data-node-id="7:283"
              data-name="導覽 / 家庭首頁"
            >
              <p
                className="[word-break:break-word] font-['Noto_Sans_TC:Bold'] font-bold leading-none relative shrink-0 text-[16px] text-center text-white whitespace-nowrap"
                data-node-id="I7:283;515:8823"
              >
                家庭品格幸福儀表板
              </p>
            </div>
            <a
              className="content-stretch cursor-pointer flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
              data-node-id="7:284"
              data-name="導覽 / 家長陪伴學院"
            >
              <p
                className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#253e38] text-[16px] text-center whitespace-nowrap"
                data-node-id="I7:284;515:8823"
              >
                家長陪伴學院
              </p>
            </a>
            <a
              className="content-stretch cursor-pointer flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
              data-node-id="7:285"
              data-name="導覽 / 親子故事與閱讀館"
            >
              <p
                className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#253e38] text-[16px] text-center whitespace-nowrap"
                data-node-id="I7:285;515:8823"
              >
                親子故事與閱讀館
              </p>
            </a>
            <a
              className="content-stretch cursor-pointer flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
              data-node-id="7:286"
              data-name="導覽 / 品格影音館"
            >
              <p
                className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#253e38] text-[16px] text-center whitespace-nowrap"
                data-node-id="I7:286;515:8823"
              >
                品格影音館
              </p>
            </a>
            <a
              className="content-stretch cursor-pointer flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
              data-node-id="7:287"
              data-name="導覽 / 家庭任務館"
            >
              <p
                className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#253e38] text-[16px] text-center whitespace-nowrap"
                data-node-id="I7:287;515:8823"
              >
                家庭任務館
              </p>
            </a>
            <a
              className="content-stretch cursor-pointer flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
              data-node-id="7:288"
              data-name="導覽 / 無3C家庭日"
            >
              <p
                className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#253e38] text-[16px] text-center whitespace-nowrap"
                data-node-id="I7:288;515:8823"
              >
                無3C家庭日
              </p>
            </a>
            <a
              className="content-stretch cursor-pointer flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
              data-node-id="7:289"
              data-name="導覽 / SEL成長地圖"
            >
              <p
                className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#253e38] text-[16px] text-center whitespace-nowrap"
                data-node-id="I7:289;515:8823"
              >
                SEL成長地圖
              </p>
            </a>
            <a
              className="content-stretch cursor-pointer flex gap-[6px] h-[52px] items-center pl-[18px] pr-[8px] py-[8px] relative rounded-[12px] shrink-0 w-[216px]"
              data-node-id="7:290"
              data-name="導覽 / 資源與支持"
            >
              <p
                className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-none relative shrink-0 text-[#253e38] text-[16px] text-center whitespace-nowrap"
                data-node-id="I7:290;515:8823"
              >
                資源與支持
              </p>
            </a>
          </div>
        </div>
        <div
          className="topic-sections content-stretch flex flex-col items-start overflow-clip p-[40px] relative self-stretch shrink-0 w-[1176px]"
          data-node-id="7:293"
          data-name="家庭首頁內容"
        >
          <div
            className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-full"
            data-node-id="7:294"
            data-name="家庭首頁"
          >
            <div
              className="content-stretch flex flex-col gap-[4px] items-start overflow-clip relative shrink-0 w-[820px]"
              data-node-id="7:295"
              data-name="歡迎"
            >
              <p
                className="[word-break:break-word] font-['Noto_Sans_TC:Bold'] font-bold leading-[1.5] relative shrink-0 text-[#253e38] text-[30px] whitespace-pre"
                data-node-id="7:296"
              >{`家庭品格幸福儀表板  `}</p>
            </div>
          </div>
          <div className="h-0 relative shrink-0 w-full" data-node-id="7:299">
            <div className="absolute inset-[-0.5px_0]">
              <img alt="" className="block max-w-none size-full" src={imgVector1} />
            </div>
          </div>
          <CollapsibleSection label="每日記錄"
            className="content-stretch flex flex-col gap-[16px] items-start justify-center overflow-clip relative shrink-0 w-full"
            data-node-id="7:300"
            data-name="每日記錄"
          >
            <div
              className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full"
              data-node-id="7:301"
              data-name="每日記錄"
            >
              <p
                className="[word-break:break-word] font-['Noto_Sans_TC:Medium'] font-medium leading-[1.5] relative shrink-0 text-[#253e38] text-[23px] whitespace-nowrap"
                data-node-id="7:302"
              >
                每日記錄
              </p>
              <div
                className="[word-break:break-word] flex flex-[1_0_0] flex-col font-['Noto_Sans_TC:Regular'] font-normal justify-end leading-[0] min-w-px relative text-[#69786f] text-[14px]"
                data-node-id="7:303"
              >
                <p className="leading-[1.5]">也可以明天再開始。</p>
              </div>
              <SectionToggle />
            </div>
            <div
              className="content-stretch flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 w-full"
              data-node-id="7:306"
              data-name="今日微任務"
            >
              <div
                className="content-stretch flex flex-[1_0_0] gap-[16px] items-start min-w-px overflow-clip px-[50px] py-[30px] relative rounded-[20px]"
                data-node-id="7:307"
                data-name="今日親子微任務"
              >
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"
                  src={img3}
                />
                <div
                  className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px relative"
                  data-node-id="7:308"
                  data-name="左框架"
                >
                  <p
                    className="[word-break:break-word] font-['Noto_Sans_TC:Medium'] font-medium leading-[1.55] relative shrink-0 text-[#315e4c] text-[13px] w-[482px]"
                    data-node-id="7:309"
                  >
                    今日 5–15 分鐘親子微任務
                  </p>
                  <div
                    className="[word-break:break-word] content-stretch flex flex-col items-start leading-[1.55] pb-[10px] relative shrink-0"
                    data-node-id="7:310"
                  >
                    <p
                      className="font-['Noto_Sans_TC:Medium'] font-medium relative shrink-0 text-[#253e38] text-[clamp(24px,2.5vw,36px)] whitespace-nowrap"
                      data-node-id="7:311"
                    >
                      餐桌上的一杯咖啡與牛奶
                    </p>
                    <p
                      className="font-['Noto_Sans_TC:Regular'] font-normal relative shrink-0 text-[#64766f] text-[20px] w-[482px]"
                      data-node-id="7:312"
                    >
                      一起喝點喜歡的，輪流分享今天的一個感受。
                    </p>
                  </div>
                  <div
                    className="content-stretch cursor-pointer flex gap-[16px] items-start relative shrink-0"
                    data-node-id="7:314"
                  >
                    <a
                      className="bg-[#315e4c] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[12px] py-[14px] relative rounded-[12px] shrink-0"
                      data-node-id="7:315"
                      data-name="開始"
                    >
                      <p
                        className="[word-break:break-word] font-['Noto_Sans_TC:Medium'] font-medium leading-none relative shrink-0 text-[16px] text-left text-white whitespace-nowrap"
                        data-node-id="I7:315;4185:3781"
                      >
                        開始任務→
                      </p>
                    </a>
                    <a
                      className="bg-white border border-[#d6ded3] border-solid content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[12px] py-[14px] relative rounded-[12px] shrink-0"
                      data-node-id="7:316"
                      data-name="操作 / 查看或調整任務  →"
                    >
                      <p
                        className="[word-break:break-word] font-['Noto_Sans_TC:Medium'] font-medium leading-none relative shrink-0 text-[#315e4c] text-[16px] text-left whitespace-pre"
                        data-node-id="I7:316;4185:3781"
                      >{`查看或調整任務  →`}</p>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[50px] py-[30px] relative rounded-[20px] shrink-0 w-full"
              data-node-id="7:390"
              data-name="情緒天氣"
            >
              <img
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"
                src={img4}
              />
              <p
                className="[word-break:break-word] font-['Noto_Sans_TC:Medium'] font-medium leading-[1.55] relative shrink-0 text-[#315e4c] text-[13px] w-[482px]"
                data-node-id="7:391"
              >
                今日情緒與壓力檢核
              </p>
              <div
                className="content-stretch flex flex-col gap-[16px] items-start justify-center pb-[10px] relative shrink-0 w-full"
                data-node-id="7:392"
              >
                <div
                  className="[word-break:break-word] content-stretch flex flex-col items-start justify-center leading-[1.55] relative shrink-0 w-full"
                  data-node-id="7:393"
                  data-name="情緒天氣"
                >
                  <p
                    className="font-['Noto_Sans_TC:Medium'] font-medium min-w-full relative shrink-0 text-[#253e38] text-[clamp(24px,2.5vw,36px)] w-[min-content]"
                    data-node-id="7:394"
                  >
                    情緒天氣
                  </p>
                  <p
                    className="font-['Noto_Sans_TC:Regular'] font-normal relative shrink-0 text-[#64766f] text-[20px] whitespace-nowrap"
                    data-node-id="7:395"
                  >
                    你現在的心裡是什麼天氣？
                  </p>
                </div>
              </div>
              <a
                className="bg-[#315e4c] content-stretch cursor-pointer flex gap-[8px] items-center justify-center overflow-clip px-[12px] py-[14px] relative rounded-[12px] shrink-0 w-[80px]"
                data-node-id="7:397"
                data-name="開始"
              >
                <p
                  className="[word-break:break-word] font-['Noto_Sans_TC:Medium'] font-medium leading-none relative shrink-0 text-[16px] text-left text-white whitespace-nowrap"
                  data-node-id="I7:397;4185:3781"
                >
                  開始 →
                </p>
              </a>
            </div>
          </CollapsibleSection>
          <div className="h-0 relative shrink-0 w-full" data-node-id="7:398">
            <div className="absolute inset-[-0.5px_0]">
              <img alt="" className="block max-w-none size-full" src={imgVector1} />
            </div>
          </div>
          <CollapsibleSection label="本週目標"
            className="content-stretch flex flex-col gap-[16px] items-start justify-center overflow-clip relative shrink-0 w-full"
            data-node-id="7:399"
            data-name="本週焦點"
          >
            <div
              className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full"
              data-node-id="7:400"
            >
              <p
                className="[word-break:break-word] flex-[1_0_0] font-['Noto_Sans_TC:Medium'] font-medium leading-[1.5] min-w-px relative text-[#253e38] text-[23px]"
                data-node-id="7:401"
              >
                本週目標
              </p>
              <SectionToggle />
            </div>
            <div
              className="content-stretch flex flex-col gap-[16px] items-start overflow-clip px-[50px] py-[30px] relative rounded-[20px] shrink-0 w-full"
              data-node-id="7:454"
              data-name="本週學習計畫"
            >
              <img
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"
                src={img5}
              />
              <div
                className="[word-break:break-word] content-stretch flex flex-col items-start leading-[1.55] pb-[10px] relative shrink-0 w-full"
                data-node-id="7:457"
              >
                <p
                  className="font-['Noto_Sans_TC:Medium'] font-medium relative shrink-0 text-[#253e38] text-[clamp(24px,2.5vw,36px)] w-full"
                  data-node-id="7:458"
                >
                  親子故事與閱讀館：故事分享
                </p>
                <p
                  className="font-['Noto_Sans_TC:Regular'] font-normal relative shrink-0 text-[#64766f] text-[20px] w-full"
                  data-node-id="7:459"
                >
                  將過往閱讀到的故事分享給孩子吧~
                </p>
              </div>
              <div
                className="content-stretch cursor-pointer flex gap-[16px] items-start relative shrink-0"
                data-node-id="7:461"
              >
                <a
                  className="bg-[#315e4c] content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[12px] py-[14px] relative rounded-[12px] shrink-0"
                  data-node-id="7:462"
                  data-name="開始任務 →"
                >
                  <p
                    className="[word-break:break-word] font-['Noto_Sans_TC:Medium'] font-medium leading-none relative shrink-0 text-[16px] text-left text-white whitespace-pre"
                    data-node-id="I7:462;4185:3781"
                  >{`開始任務  →`}</p>
                </a>
                <a
                  className="bg-white border border-[#d6ded3] border-solid content-stretch flex gap-[8px] items-center justify-center overflow-clip px-[12px] py-[14px] relative rounded-[12px] shrink-0"
                  data-node-id="7:463"
                  data-name="操作 / 查看或調整任務  →"
                >
                  <p
                    className="[word-break:break-word] font-['Noto_Sans_TC:Medium'] font-medium leading-none relative shrink-0 text-[#315e4c] text-[16px] text-left whitespace-pre"
                    data-node-id="I7:463;4185:3781"
                  >{`查看或調整任務  →`}</p>
                </a>
              </div>
            </div>
            <div
              className="bg-[#dce7e3] content-stretch flex flex-col gap-[20px] items-start justify-center overflow-clip px-[50px] py-[30px] relative rounded-[24px] shrink-0 w-full"
              data-node-id="7:464"
              data-name="推薦的教材與影音"
            >
              <div
                className="content-stretch flex flex-col gap-[18px] items-start overflow-clip relative shrink-0 w-full"
                data-node-id="7:465"
                data-name="推薦的教材與影音"
              >
                <div
                  className="content-stretch flex gap-[18px] items-start relative shrink-0 w-full"
                  data-node-id="7:466"
                >
                  <p
                    className="[word-break:break-word] flex-[1_0_0] font-['Noto_Sans_TC:Medium'] font-medium leading-[1.55] min-w-px relative text-[#253e38] text-[22px]"
                    data-node-id="7:467"
                  >
                    推薦的教材與影音
                  </p>
                  <a
                    className="bg-white border border-[#315e4c] border-solid content-stretch cursor-pointer flex gap-[8px] items-center justify-center overflow-clip px-[12px] py-[14px] relative rounded-[12px] shrink-0"
                    data-node-id="7:468"
                    data-name="SEL雷達圖"
                  >
                    <p
                      className="[word-break:break-word] font-['Noto_Sans_TC:Medium'] font-medium leading-none relative shrink-0 text-[#315e4c] text-[15px] text-left whitespace-nowrap"
                      data-node-id="I7:468;4185:3781"
                    >
                      查看SEL報告
                    </p>
                  </a>
                </div>
                <p
                  className="[word-break:break-word] font-['Noto_Sans_TC:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#69786f] text-[16px] w-[580px]"
                  data-node-id="7:469"
                >
                  推薦理由
                </p>
              </div>
              <div
                className="content-stretch flex gap-[16px] items-start overflow-clip relative rounded-[20px] shrink-0 w-full"
                data-node-id="7:471"
                data-name="本週推薦資源"
              >
                <div
                  className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-w-px overflow-clip p-[22px] relative rounded-[20px]"
                  data-node-id="7:472"
                  data-name="閱讀資料"
                >
                  <img
                    alt=""
                    className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"
                    src={img6}
                  />
                  <p
                    className="[word-break:break-word] font-['Noto_Sans_TC:Medium'] font-medium leading-[1.55] relative shrink-0 text-[#315e4c] text-[13px] whitespace-nowrap"
                    data-node-id="7:473"
                  >
                    親子故事與閱讀館
                  </p>
                  <p
                    className="[word-break:break-word] font-['Noto_Sans_TC:Medium'] font-medium leading-[1.55] relative shrink-0 text-[#253e38] text-[20px] w-[310px]"
                    data-node-id="7:474"
                  >
                    關懷主題共讀
                  </p>
                  <a
                    className="bg-white border border-[#d6ded3] border-solid content-stretch cursor-pointer flex gap-[8px] items-center justify-center overflow-clip px-[12px] py-[14px] relative rounded-[12px] shrink-0"
                    data-node-id="7:476"
                    data-name="操作 / 查看推薦  →"
                  >
                    <p
                      className="[word-break:break-word] font-['Noto_Sans_TC:Medium'] font-medium leading-none relative shrink-0 text-[#315e4c] text-[16px] text-left whitespace-pre"
                      data-node-id="I7:476;4185:3781"
                    >{`查看推薦  →`}</p>
                  </a>
                </div>
                <div
                  className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-w-px overflow-clip p-[22px] relative rounded-[20px]"
                  data-node-id="7:477"
                  data-name="品格影音"
                >
                  <img
                    alt=""
                    className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full"
                    src={img1}
                  />
                  <p
                    className="[word-break:break-word] font-['Noto_Sans_TC:Medium'] font-medium leading-[1.55] relative shrink-0 text-[#315e4c] text-[13px] whitespace-nowrap"
                    data-node-id="7:478"
                  >
                    品格影音館
                  </p>
                  <p
                    className="[word-break:break-word] font-['Noto_Sans_TC:Medium'] font-medium leading-[1.55] relative shrink-0 text-[#253e38] text-[20px] w-[310px]"
                    data-node-id="7:479"
                  >
                    同理心：聽懂彼此的感受
                  </p>
                  <a
                    className="bg-white border border-[#d6ded3] border-solid content-stretch cursor-pointer flex gap-[8px] items-center justify-center overflow-clip px-[12px] py-[14px] relative rounded-[12px] shrink-0"
                    data-node-id="7:481"
                    data-name="操作 / 查看推薦  →"
                  >
                    <p
                      className="[word-break:break-word] font-['Noto_Sans_TC:Medium'] font-medium leading-none relative shrink-0 text-[#315e4c] text-[16px] text-left whitespace-pre"
                      data-node-id="I7:481;4185:3781"
                    >{`查看推薦  →`}</p>
                  </a>
                </div>
              </div>
            </div>
          </CollapsibleSection>
          <div className="h-0 relative shrink-0 w-full" data-node-id="7:506">
            <div className="absolute inset-[-0.5px_0]">
              <img alt="" className="block max-w-none size-full" src={imgVector1} />
            </div>
          </div>
          <CollapsibleSection label="行程排定"
            className="content-stretch flex flex-col gap-[16px] items-start justify-center overflow-clip relative shrink-0 w-full"
            data-node-id="7:507"
            data-name="行程排定"
          >
            <div
              className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full"
              data-node-id="7:508"
            >
              <p
                className="[word-break:break-word] flex-[1_0_0] font-['Noto_Sans_TC:Medium'] font-medium leading-[1.5] min-w-px relative text-[#253e38] text-[23px]"
                data-node-id="7:509"
              >
                行程排定
              </p>
              <SectionToggle />
            </div>
            <div
              className="grid grid-cols-2 gap-[20px] items-stretch overflow-clip relative rounded-[20px] shrink-0 w-full"
              data-node-id="7:512"
              data-name="行程排定"
            >
              <ScheduleCard title="無3C家庭日" href="#/screen-free/agreement" image={img3C} bell={<FamilyDayBell />}
                backdrop={<FamilyDayBackdrop />}
                titleControls={<div role="group" aria-label="無3C家庭日模式" className="relative z-10 flex gap-1">
                  {modes.map(mode => <button key={mode} type="button" aria-pressed={mode === plan.mode}
                    className="whitespace-nowrap rounded-lg border border-[#d6ded3] bg-white px-2 py-1 text-sm text-[#315e4c] aria-pressed:bg-[#315e4c] aria-pressed:text-white"
                    onClick={event => { event.stopPropagation(); updatePlan({ ...plan, mode }); }}>{mode}</button>)}
                </div>}
                day={day} time={`${start}–${end}`} frequency={plan.schedules[plan.mode].frequency} />
              <MeetingScheduleCard />
            </div>
          </CollapsibleSection>
        </div>
      </div>
    </div>
  );
}
