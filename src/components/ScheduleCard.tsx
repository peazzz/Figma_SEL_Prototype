import type { ReactNode } from "react";

export default function ScheduleCard({ title, href, image, bell, day, time, frequency, titleControls, backdrop }: {
  title: string; href: string; image: string; bell: ReactNode; day: string; time?: string; frequency: string; titleControls?: ReactNode; backdrop?: ReactNode;
}) {
  const date = new Date(day + "T12:00:00");
  return <article data-name={title} className="relative flex min-w-0 flex-col gap-2 rounded-[20px] bg-cover bg-center px-5 py-[18px]" style={{ backgroundImage: `url(${image})` }}>
    {backdrop}
    <div className="relative flex items-start justify-between gap-2"><div className="flex min-w-0 flex-wrap items-center gap-2">
      <h3 className="family-schedule-title">{title}</h3>
      {titleControls}
    </div>
      <div className="relative z-10">{bell}</div>
    </div>
    <div className="relative flex items-center justify-between gap-2">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[15px] font-medium text-[#253e38]">
        {day ? <time dateTime={day}>{date.getMonth() + 1}/{date.getDate()}（{"日一二三四五六"[date.getDay()]}）</time> : "日期未設定"}
        {time && <span className="whitespace-nowrap">{time}</span>}
        <span className="whitespace-nowrap text-[13px] font-normal text-[#64766f]">{frequency}</span>
      </div>
      <span aria-hidden="true" className="shrink-0 text-xl text-[#315e4c]">→</span>
    </div>
    <a href={href} aria-label={`前往${title}`} className="absolute inset-0 rounded-[20px] focus-visible:outline-offset-[-3px]" onClick={event => event.stopPropagation()} />
  </article>;
}
