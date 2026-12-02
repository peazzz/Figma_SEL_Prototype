import { useFamilyProfile } from "../FamilyProfile";

export default function FamilyDayBell() {
  const { reminderEnabled, toggleReminder } = useFamilyProfile();
  return <button type="button" className="grid size-6 shrink-0 place-items-center" aria-label="無3C家庭日提醒"
    aria-pressed={reminderEnabled} title={reminderEnabled ? "關閉提醒" : "開啟提醒"}
    onClick={event => { event.stopPropagation(); toggleReminder(); }}>
    <img alt="" width="18" height="22" src={import.meta.env.BASE_URL + "assets/" + (reminderEnabled ? "1f374.svg" : "5e678.svg")} />
  </button>;
}
