import { useState } from "react";
import { createPortal, flushSync } from "react-dom";
import { phoneFreePeriods, useFamilyProfile } from "../FamilyProfile";
import "./FamilyDayPrint.css";

export default function FamilyDayPrint() {
  const { selectedFamily, plan } = useFamilyProfile();
  const { day, start, end, frequency } = plan.schedules[plan.mode];
  const [printing, setPrinting] = useState(false);
  function printAgreement() {
    flushSync(() => setPrinting(true));
    window.addEventListener("afterprint", () => setPrinting(false), { once: true });
    window.print();
  }
  return <>
    <button type="button" className="rounded-xl border border-[#d6ded3] bg-white px-4 py-2 font-medium" onClick={printAgreement}>列印</button>
    {printing && createPortal(<article className="family-day-paper">
      <header>
        <h1>我們家的無3C家庭日</h1>
        <p>{selectedFamily || "我的家庭"}　·　{plan.mode}</p>
      </header>
      <section>
        <h2>家庭日時段</h2>
        <p className="family-day-paper-date">{new Date(day + "T12:00:00").toLocaleDateString("zh-TW", { year: "numeric", month: "long", day: "numeric", weekday: "long" })}</p>
        <p>{start}–{end}　·　{frequency}</p>
      </section>
      {(plan.mode === "活動版" || plan.phoneFreePeriods.length > 0) && <section>
        <h2>本次約定</h2>
        {plan.mode === "共識版" ? <ul>{phoneFreePeriods.filter(period => plan.phoneFreePeriods.includes(period)).map(period =>
          <li key={period}>{period}不使用手機。</li>)}</ul> : <>
          <p>這次想一起做什麼？</p>
          <div className="family-day-choices">{["親子共讀", "桌遊", "散步", "自訂：________________"].map(activity => <span key={activity}><i aria-hidden="true" />{activity}</span>)}</div>
        </>}
      </section>}
      <section><h2>一句家庭約定</h2><p>例如：晚餐前，大家一起把手機放到客廳充電。</p><div className="family-day-write-line" /></section>
    </article>, document.body)}
  </>;
}
