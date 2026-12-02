import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type Dispatch, type SetStateAction, type ReactNode, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { useFamilyProfile } from "../FamilyProfile";
import { memberAvatars } from "../memberAvatars";
import "./DigitalContract.css";
import ScheduleFields from "./ScheduleFields";
import ScheduleCard from "./ScheduleCard";
import "./FamilyMeeting.css";

const prompts = [
  { key: "appreciation", title: "1. 先說一件感謝的事", hint: "這週想感謝誰？對方做了什麼，讓你有什麼感受？" },
  { key: "review", title: "2. 回顧上次的約定", hint: "哪些做到了？哪裡需要幫忙？第一次開會可略過。" },
  { key: "topic", title: "3. 今天想討論的事情", hint: "先選一件具體的事，例如用餐滑手機、睡前收裝置或週末活動。" },
  { key: "voices", title: "4. 聽聽每個人的想法", hint: "輪流說自己的感受與需要，先聽完，不急著反駁或給答案。" },
  { key: "decision", title: "5. 我們的共同決定", hint: "寫清楚何時、在哪裡、怎麼做。若還沒共識，記下待討論的問題。" },
] as const;
const meetingSteps = ["家庭與會議日期", "先說一件感謝的事", "回顧上次的約定", "聽聽每個人的想法", "共同決定與分工行動"] as const;
const promptSteps = { appreciation: 1, review: 2, topic: 2, voices: 3, decision: 4 };

type Notes = Record<typeof prompts[number]["key"], string>;
type MemberPromptKey = "appreciation" | "voices";
function isMemberPrompt(key: keyof Notes): key is MemberPromptKey {
  return key === "appreciation" || key === "voices";
}
type Action = { id: number; task: string; owners: string[] };

const meetingHistory = [
  { date: "2026-11-16", topic: "晚餐時先把手機放在客廳，一起聊聊今天發生的事。" },
  { date: "2026-11-09", topic: "睡前半小時收起裝置，選一本書一起閱讀。" },
  { date: "2026-11-02", topic: "週末安排一次全家戶外活動，輪流提議想去的地方。" },
];

function ReviewHeading() {
  const [expanded, setExpanded] = useState(false);
  const heading = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!expanded) return;
    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !heading.current?.contains(event.target)) setExpanded(false);
    }
    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setExpanded(false);
      heading.current?.querySelector("button")?.focus();
    }
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [expanded]);
  return <div className="meeting-history-heading" ref={heading}>
      <span>{meetingSteps[2]}</span>
      <button type="button" aria-label="歷史紀錄" title="歷史紀錄" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 4v5h5 M3.5 9a9 9 0 1 1-.3 5 M12 7v5l3 2" />
        </svg>
      </button>
      {expanded && <section aria-label="過往會議討論事項" className="meeting-history-list" tabIndex={0}>{meetingHistory.map((meeting) => <article key={meeting.date}><time dateTime={meeting.date}>{meeting.date}</time><p>{meeting.topic}</p></article>)}</section>}
  </div>;
}

function newMeeting(members: string[]) {
  return {
    participants: members, nextDate: "", date: "2026-10-11", host: "", reminder: false,
    frequency: "每週一次",
    notes: { appreciation: "", review: "", topic: "", voices: "", decision: "" } as Notes,
    memberNotes: { appreciation: {}, voices: {} } as Record<MemberPromptKey, Record<string, string>>,
    actions: [] as Action[],
  };
}
type Meeting = ReturnType<typeof newMeeting>;
type Meetings = Record<string, Meeting>;
const MeetingContext = createContext<[Meetings, Dispatch<SetStateAction<Meetings>>] | null>(null);
export function MeetingProvider({ children }: { children: ReactNode }) {
  const state = useState<Meetings>({});
  return <MeetingContext.Provider value={state}>{children}</MeetingContext.Provider>;
}

function useMeeting() {
  const { profile, selectedFamily } = useFamilyProfile();
  const members = [...profile.adults, ...profile.members];
  const [meetings, setMeetings] = useContext(MeetingContext)!;
  const meeting = meetings[selectedFamily] ?? newMeeting(members);
  function field<K extends keyof Meeting>(key: K): [Meeting[K], Dispatch<SetStateAction<Meeting[K]>>] {
    return [meeting[key], value => setMeetings(previous => {
      const current = previous[selectedFamily] ?? newMeeting(members);
      const next = typeof value === "function" ? value(current[key]) : value;
      return { ...previous, [selectedFamily]: { ...current, [key]: next } };
    })];
  }
  return { profile, selectedFamily, members, field };
}

function MeetingBell() {
  const { field } = useMeeting();
  const [reminder, setReminder] = field("reminder");
  return <button type="button" className="meeting-card-bell grid size-6 place-items-center" aria-label="家庭會議提醒" aria-pressed={reminder} onClick={event => {
    event.stopPropagation();
    setReminder(value => !value);
  }}><img alt="" width="18" height="22" src={import.meta.env.BASE_URL + "assets/" + (reminder ? "1f374.svg" : "5e678.svg")} /></button>;
}


export function useMeetingSchedule() {
  const { field } = useMeeting();
  const [date] = field("date");
  const [frequency] = field("frequency");
  return { date, frequency };
}

export function MeetingScheduleCard() {
  const { date, frequency } = useMeetingSchedule();
  return <ScheduleCard title="家庭會議" image={import.meta.env.BASE_URL + "assets/24391.png"} href="#/academy/family-meeting"
    bell={<MeetingBell />} day={date} frequency={frequency} />;
}

export default function FamilyMeeting() {
  const { profile, selectedFamily, members, field } = useMeeting();
  const [participants, setParticipants] = field("participants");
  const [nextDate, setNextDate] = field("nextDate");
  const [date, setDate] = field("date");
  const [host, setHost] = field("host");
  const [notes, setNotes] = field("notes");
  const [memberNotes, setMemberNotes] = field("memberNotes");
  const [actions, setActions] = field("actions");
  const [frequency, setFrequency] = field("frequency");
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(false);
  const [step, setStep] = useState(0);
  const [memberPage, setMemberPage] = useState(0);
  const assignmentList = useRef<HTMLDivElement>(null);
  const [pendingAction, setPendingAction] = useState<number | null>(null);
  const [compact, setCompact] = useState(() => window.matchMedia("(max-width: 680px), (max-height: 600px)").matches);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 680px), (max-height: 600px)");
    const resize = () => { setCompact(media.matches); setMemberPage(0); };
    media.addEventListener("change", resize);
    return () => media.removeEventListener("change", resize);
  }, []);
  const pageSize = compact ? 2 : step === 0 ? 6 : 4;
  const roster = step === 0 ? members : participants;
  const pageCount = Math.ceil(roster.length / pageSize);
  const page = Math.min(memberPage, Math.max(0, pageCount - 1));
  const visibleMembers = roster.slice(page * pageSize, (page + 1) * pageSize);
  useLayoutEffect(() => {
    const list = assignmentList.current;
    if (!list) return;
    const active = list.querySelector<HTMLElement>('[data-editing="true"]');
    if (active) list.scrollTop = active.offsetTop;
  }, [actions.length, pendingAction, step, open, preview]);
  const memberPager = pageCount > 1 && <nav className="meeting-pager" aria-label="成員分頁">
    <button type="button" disabled={!page} onClick={() => setMemberPage(page - 1)}>上一組</button>
    <span>{page + 1} / {pageCount}</span>
    <button type="button" disabled={page + 1 === pageCount} onClick={() => setMemberPage(page + 1)}>下一組</button>
  </nav>;
  const dialog = useRef<HTMLDialogElement>(null);
  const stepArea = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const area = stepArea.current;
    const form = area?.querySelector("form");
    if (!area || !form) return;
    function fit() {
      if (area && form && form.offsetHeight) {
        area.style.setProperty("--meeting-scale", String(Math.min(1, area.clientHeight / form.offsetHeight)));
      }
    }
    const observer = new ResizeObserver(fit);
    observer.observe(area);
    observer.observe(form);
    fit();
    return () => observer.disconnect();
  }, [open, preview, step, page, compact, actions.length, pendingAction]);
  const trigger = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (!open) { trigger.current?.focus({ preventScroll: true }); return; }
    const element = dialog.current!;
    const overflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => { element.close(); document.body.style.overflow = overflow; };
  }, [open]);
  useEffect(() => {
    if (open) { dialog.current?.scrollTo(0, 0); heading.current?.focus({ preventScroll: true }); }
  }, [open, preview, step]);
  function selectMember(name: string) {
    setParticipants((current) => current.includes(name) ? current.filter((item) => item !== name) : [...current, name]);
    if (participants.includes(name)) {
      if (host === name) setHost("");
      setActions((current) => current.map((action) => ({ ...action, owners: action.owners.filter(member => member !== name) })));
    }
  }
  function updateAction(id: number, key: "task", value: string) {
    setActions((current) => current.map((action) => action.id === id ? { ...action, [key]: value } : action));
  }
  function generate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < meetingSteps.length - 1) { setMemberPage(0); setStep((current) => current + 1); return; }
    setPreview(true);
  }
  return (
    <div className="digital-contract-entry family-meeting-entry" style={{ background: `url(${import.meta.env.BASE_URL}assets/24391.png) center / cover`, borderRadius: 20 }} onClick={event => event.stopPropagation()}>
      <div className="flex items-center justify-between w-full"><h3>家庭會議</h3>
        <MeetingBell />
      </div>
      <ScheduleFields key={selectedFamily} schedule={{ day: date, frequency }} save={({ day, frequency }) => {
        if (day) setDate(day);
        if (frequency) setFrequency(frequency);
      }} />
      <div className="flex flex-wrap items-center gap-2">
        <button ref={trigger} type="button" className="contract-primary" aria-haspopup="dialog" onClick={() => setOpen(true)}>開始</button>
      </div>
      {open && createPortal(
        <dialog ref={dialog} className="digital-contract-dialog family-meeting-dialog" aria-labelledby="family-meeting-title" onCancel={() => setOpen(false)}
          onClick={(event) => { event.stopPropagation(); if (event.target === event.currentTarget) { const r = event.currentTarget.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) setOpen(false); } }}>
          <header className="contract-dialog-header"><div className="contract-title-row"><h2 ref={heading} tabIndex={-1} id="family-meeting-title">{preview ? "家庭會議紀錄預覽" : "家庭會議模板"}</h2>{!preview && <p className="meeting-step-progress" role="status">步驟 {step + 1} / {meetingSteps.length}：{meetingSteps[step]}</p>}</div><button type="button" aria-label="關閉家庭會議" onClick={() => setOpen(false)}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg></button></header>
          {preview ? <>
            <div className="contract-actions"><button type="button" onClick={() => setPreview(false)}>返回編輯</button><button type="button" className="contract-primary" onClick={() => window.print()}>列印會議紀錄／儲存 PDF</button></div>
            <article className="digital-contract-paper" aria-label="家庭會議紀錄">
              <header><h2>{selectedFamily ? `${selectedFamily}的家庭會議紀錄` : "家庭會議紀錄"}</h2></header>
              <dl className="contract-meta"><div><dt>會議日期</dt><dd>{date || "未填寫"}</dd></div><div><dt>參與成員</dt><dd>{participants.join("、") || "未指定"}</dd></div><div><dt>主持人</dt><dd>{host || "未指定"}</dd></div></dl>
              {prompts.map((prompt) => <section key={prompt.key}><h3>{prompt.title}</h3>{isMemberPrompt(prompt.key) ? participants.map((name) => <div key={name} className="meeting-member-summary"><h4>{name}</h4><p>{memberNotes[prompt.key as MemberPromptKey][name]?.trim() || "（會議時共同填寫）"}</p></div>) : <p>{notes[prompt.key].trim() || "（會議時共同填寫）"}</p>}</section>)}
              <section><h3>6. 行動分工</h3>{actions.length ? <div className="meeting-action-summary">{actions.map((action) => <div key={action.id}><p><strong>任務：</strong>{action.task || "（待補充任務）"}</p><p>負責人：{action.owners.join("、") || "未指定"}</p><p>追蹤：□ 已完成　□ 進行中　□ 需要協助</p></div>)}</div> : <p>尚未安排分工，會議後可再補充。</p>}</section>
              <section><h3>7. 下次一起追蹤</h3><p>追蹤日期：{nextDate || "________________"}</p><p>下次回顧：做得好的地方、遇到的困難，以及需要調整的約定。</p></section>
            </article>
          </> : <div className="meeting-step-area" ref={stepArea}><form className="contract-form" onSubmit={generate}>
            {step === 0 && <fieldset><legend>家庭與會議日期</legend>
              <div className="contract-family-identity">{selectedFamily && <img src={import.meta.env.BASE_URL + "assets/" + profile.image} alt="" width="56" height="56" />}<p>{selectedFamily || "無"}</p></div>
              <div className="contract-field-grid">
                <label className="contract-field">會議日期<DateField type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
                <label className="contract-field">下次追蹤日期（選填）<DateField type="date" min={date} value={nextDate} onChange={(event) => setNextDate(event.target.value)} /></label>
              </div>
              <div className="contract-member-group" role="group" aria-label="會議參與成員">
                <p>參與成員（可複選）</p>
                <div className="contract-member-options">
                  {visibleMembers.map(name => (
                    <div key={name} className="contract-member-option meeting-member-row" data-selected={participants.includes(name)}>
                      <label className="meeting-attendee">
                        <input type="checkbox" checked={participants.includes(name)} onChange={() => selectMember(name)} />
                        <img src={import.meta.env.BASE_URL + "assets/" + memberAvatars[name]} alt="" width="44" height="44" />
                        <span>{name}</span>
                      </label>
                      {(!host || host === name) && <button type="button" className="meeting-host" disabled={!participants.includes(name)}
                        aria-label={name + "擔任主持人"} aria-pressed={host === name}
                        onClick={() => setHost(host === name ? "" : name)}>主持人</button>}
                    </div>
                  ))}
                </div>
                {memberPager}
              </div>
            </fieldset>
            }
            {step > 0 && <fieldset><legend className={step === 2 ? "meeting-review-legend" : undefined}>{step === 2 ? <ReviewHeading /> : meetingSteps[step]}</legend>{prompts.filter((prompt) => promptSteps[prompt.key] === step).map((prompt) => {
              const key = prompt.key;
              return isMemberPrompt(key) ? <section key={key} className="meeting-member-prompt" aria-label={prompt.title}>
                <p className="contract-note">{prompt.hint}</p>
                {participants.length ? <div className="meeting-member-grid">{visibleMembers.map((name) => <label className="contract-field meeting-member-editor" key={name}>{name}
                  <textarea aria-label={`${prompt.title}：${name}`} rows={2} maxLength={1500} value={memberNotes[key][name] ?? ""}
                    onChange={(event) => setMemberNotes((current) => ({ ...current, [key]: { ...current[key], [name]: event.target.value } }))} />
                </label>)}</div> : <p className="contract-note">請先選擇參與成員。</p>}
                {memberPager}
              </section> : <div key={key} className="meeting-member-prompt">
                <label className="contract-field">{key === "review" ? "本次回顧" : key === "topic" ? "今天想討論的事情" : null}<span className="contract-note">{prompt.hint}</span><textarea aria-label={key === "topic" ? "今天想討論的事情" : prompt.title} rows={3} maxLength={1500} value={notes[key]} onChange={(event) => setNotes((current) => ({ ...current, [key]: event.target.value }))} /></label>
              </div>;
            })}
            {step === 4 && <>
              <div ref={assignmentList} role="region" aria-label="分工行動清單" className="meeting-assignment-list" tabIndex={actions.length > 3 ? 0 : undefined}>
              {actions.map(action => (
                <div className="meeting-assignment" data-editing={pendingAction === action.id} key={action.id}>
                  {pendingAction !== action.id ? <>
                    <div><p className="meeting-assignment-label">任務名稱</p><p className="meeting-task-name">{action.task || "未命名任務"}</p></div>
                    <div role="group" aria-label="已選負責人">
                      <p className="meeting-assignment-label">負責人</p>
                      <div className="meeting-assignees">
                      {action.owners.map(name => <span className="meeting-avatar-name" key={name}><img alt="" src={import.meta.env.BASE_URL + "assets/" + memberAvatars[name]} />{name}</span>)}
                      {!action.owners.length && <span className="contract-note">未指定負責人</span>}
                      </div>
                    </div>
                    <div className="meeting-row-controls"><button type="button" disabled={pendingAction !== null} aria-label="編輯這項分工" title="編輯分工" onClick={() => setPendingAction(action.id)}>⚙</button></div>
                  </> : <>
                  <label className="contract-field"><span className="meeting-assignment-label">任務名稱</span><input maxLength={300} value={action.task} onChange={event => updateAction(action.id, "task", event.target.value)} /></label>
                  <div role="group" aria-label="負責人">
                      <p className="meeting-assignment-label">負責人（可複選）</p>
                      <div className="meeting-assignees">
                        {participants.map(name => {
                          const selected = action.owners.includes(name);
                          return <button key={name} type="button" title={name} aria-label={name} aria-pressed={selected} onClick={() => {
                            setActions(current => current.map(item => item.id !== action.id ? item : {
                              ...item, owners: selected ? item.owners.filter(member => member !== name) : [...item.owners, name],
                            }));
                          }}><img alt="" src={import.meta.env.BASE_URL + "assets/" + memberAvatars[name]} /><span>{name}</span></button>;
                        })}
                        {!participants.length && <span className="contract-note">尚無參與成員</span>}
                      </div>
                    </div>
                  <div className="meeting-row-controls">
                    <button type="button" className="meeting-confirm" aria-label="確認這項分工" title="確認分工" onClick={() => setPendingAction(null)}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m4 12 5 5L20 6" /></svg></button>
                    <button type="button" className="meeting-remove" aria-label="移除這項分工" title="移除分工" onClick={() => {
                      setActions(current => current.filter(item => item.id !== action.id));
                      if (pendingAction === action.id) setPendingAction(null);
                    }}><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18" /></svg></button>
                  </div>
                  </>}
                </div>
              ))}
              </div>
              <div className="meeting-pager">
                {pendingAction === null && <button type="button" onClick={() => {
                  const action: Action = { id: Math.max(0, ...actions.map(item => item.id)) + 1, task: "", owners: [] };
                  setPendingAction(action.id);
                  setActions(current => [...current, action]);
                }}>＋新增分工行動</button>}
              </div>
            </>}
            </fieldset>}
            <div className="contract-actions">{step > 0 && <button type="button" onClick={() => { setMemberPage(0); setStep((current) => current - 1); }}>上一步</button>}<button type="submit" className="contract-primary">{step === 4 ? "產生會議紀錄預覽" : "下一步"}</button></div>
          </form></div>}
        </dialog>, document.body)}
    </div>
  );
}
import DateField from ".//DateField";
