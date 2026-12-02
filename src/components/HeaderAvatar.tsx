import { createContext, useContext } from "react";
import { familyProfiles, useFamilyProfile } from "../FamilyProfile";

export function HeaderFamilyName() {
  const { selectedFamily, profile } = useFamilyProfile();
  return <span className="font-['Noto_Sans_TC:Bold'] font-bold leading-[1.55]">{selectedFamily ? profile.name : "無"}</span>;
}

export const switchableMembers = [
  { id: "50010902", name: "王媽", image: `${import.meta.env.BASE_URL}assets/6c914.png` },
  { id: "72016885", name: "黃哥", image: `${import.meta.env.BASE_URL}assets/45647.png` },
  { id: "72016886", name: "黃妹", image: `${import.meta.env.BASE_URL}assets/644ba.png` },
  { id: "85684410", name: "鼠鼠", image: `${import.meta.env.BASE_URL}assets/23595.png` },
];
export const demoAdmin = { id: "demo-admin", name: "管理員", image: `${import.meta.env.BASE_URL}assets/2bb3b.png` };
export const demoSessions = [...switchableMembers, demoAdmin];
export type SessionMember = (typeof switchableMembers)[number];
export function familiesForMember(member: SessionMember) {
  if (member.id === demoAdmin.id || member.id === "85684410") return [];
  if (member.id === switchableMembers[0].id) return familyProfiles;
  return familyProfiles.filter(family => family.name === "我的家庭1");
}
export const SessionMemberContext = createContext<SessionMember>(switchableMembers[0]);
export const RemovedAccountMembersContext = createContext({ ids: [] as string[], remove: (_id: string) => {} });
export const AccountLifecycleContext = createContext({ deleteAccount: () => {}, signedOut: false, openLogin: () => {} });

export default function HeaderAvatar() {
  const member = useContext(SessionMemberContext);
  const { signedOut, openLogin } = useContext(AccountLifecycleContext);
  if (signedOut) return <button type="button" aria-haspopup="dialog" onClick={event => { event.stopPropagation(); openLogin(); }} className="shrink-0 rounded-xl bg-[#315e4c] px-6 py-2.5 text-base font-medium text-white">登入</button>;
  return <button type="button" className="relative shrink-0 size-[45px] cursor-pointer rounded-full" data-name="媽媽" aria-label={`${member.name}，開啟帳號選單`} aria-haspopup="dialog">
    <img alt={`${member.name}的頭像`} className="block size-full rounded-full object-cover" src={member.image} width="45" height="45" />
  </button>;
}
