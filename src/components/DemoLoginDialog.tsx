import { useEffect, useRef, useState } from "react";
import { closeDialogOnBackdrop } from "./closeDialogOnBackdrop";
import { familiesForMember, switchableMembers, type SessionMember } from "./HeaderAvatar";
import "./AccountCredentialDialog.css";

type Props = {
  members: SessionMember[];
  onClose: () => void;
  onLogin: (member: SessionMember, family: string) => void;
};

export default function DemoLoginDialog({ members, onClose, onLogin }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [step, setStep] = useState<"登入帳號" | "建立帳號" | "忘記密碼" | "選擇登入成員" | "選擇登入家庭">("登入帳號");
  const [member, setMember] = useState<SessionMember | null>(null);
  function chooseMember(person: SessionMember) {
    const families = familiesForMember(person);
    if (families.length <= 1) {
      onLogin(person, families[0]?.name ?? "");
      return;
    }
    setMember(person);
    setStep("選擇登入家庭");
  }
  const [sent, setSent] = useState(false);
  useEffect(() => {
    const element = dialog.current!;
    const overflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => { element.close(); document.body.style.overflow = overflow; };
  }, []);
  useEffect(() => { title.current?.focus(); }, [step]);
  return <dialog ref={dialog} className="account-credential-dialog account-compact-dialog demo-login" aria-labelledby="demo-login-title"
    onCancel={onClose} onClick={event => closeDialogOnBackdrop(event, onClose)}>
    <header><h2 id="demo-login-title" ref={title} tabIndex={-1}>{step}</h2>
      <button type="button" className="credential-close" aria-label="關閉登入視窗" onClick={onClose}>×</button>
    </header>
    {step === "選擇登入成員" ? <div className="credential-options">
      {members.map(person => <button type="button" className="demo-login-choice" key={person.id}
        onClick={() => chooseMember(person)}>
        <img src={person.image} alt="" /><strong>{person.name}</strong>
        {person.id === switchableMembers[0].id && <small>（帳號持有人）</small>}
      </button>)}
      {!members.length && <p>目前沒有可登入的展示成員。</p>}
    </div> : step === "選擇登入家庭" && member ? <div className="credential-options">
      {familiesForMember(member).map(family => <button type="button" className="demo-login-choice" key={family.name} onClick={() => onLogin(member, family.name)}>
        <img src={import.meta.env.BASE_URL + "assets/" + family.image} alt="" /><strong>{family.name}</strong>
      </button>)}
    </div> : <form key={step} onSubmit={event => {
      event.preventDefault();
      if (step === "忘記密碼") setSent(true);
      else setStep("選擇登入成員");
    }}>
      <label className="credential-pin">Email<input type="email" autoComplete="off" /></label>
      {step !== "忘記密碼" && <label className="credential-pin">密碼<input type="password" autoComplete="off" /></label>}
      {sent && step === "忘記密碼" && <p role="status">重設密碼信件已模擬寄送。</p>}
      <button className="credential-option credential-done" type="submit">{step === "登入帳號" ? "登入" : step === "忘記密碼" ? "寄送信件" : "建立展示帳號"}</button>
      {step === "登入帳號" ? <>
        <div className="demo-login-links"><button type="button" onClick={() => setStep("建立帳號")}>建立帳號</button>
          <button type="button" onClick={() => { setSent(false); setStep("忘記密碼"); }}>忘記密碼</button></div>
        <button type="button" className="credential-option" onClick={() => setStep("選擇登入成員")}><img alt="" width="20" height="20" src={import.meta.env.BASE_URL + "assets/account-google.png"} />Google登入</button>
      </> : <button className="demo-login-links" type="button" onClick={() => setStep("登入帳號")}>返回登入</button>}
    </form>}
  </dialog>;
}
