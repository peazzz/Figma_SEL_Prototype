import { createContext, useContext, useState, type ReactNode } from "react";

// Current prototype family profiles; replace with member API data when available.
export const familyProfiles = [
  { name: "我的家庭1", adults: ["媽媽", "爸爸"], members: ["妹妹", "哥哥"], image: "family-choice-home.png" },
  { name: "王家", adults: ["王1", "王5"], members: ["王2", "王3", "王4", "王6", "王7", "王8", "王9", "王10"], image: "family-choice-wang.png" },
];
export const modes = ["共識版", "活動版"] as const;
export const phoneFreePeriods = ["用餐時", "睡前30分鐘"] as const;
const defaultPlan = {
  phoneFreePeriods: [...phoneFreePeriods],
  mode: "共識版" as typeof modes[number],
  schedules: {
    共識版: { day: "2026-10-29", start: "18:00", end: "19:00", frequency: "每月一次" },
    活動版: { day: "2026-11-06", start: "20:00", end: "21:00", frequency: "每週一次" },
  },
};
const FamilyContext = createContext<{
  plan: typeof defaultPlan;
  updatePlan: (plan: typeof defaultPlan) => void;
  selectedFamily: string;
  reminderEnabled: boolean;
  toggleReminder: () => void;
  relations: Record<string, Record<string, string>>;
  setRelation: (viewer: string, relative: string, value: string) => void;
  setSelectedFamily: (name: string) => void;
}>({ plan: defaultPlan, updatePlan: () => {}, selectedFamily: familyProfiles[0].name, setSelectedFamily: () => {}, relations: {}, setRelation: () => {}, reminderEnabled: true, toggleReminder: () => {} });

export function FamilyProvider({ children }: { children: ReactNode }) {
  const [selectedFamily, setSelectedFamily] = useState(familyProfiles[0].name);
  const [relations, setRelations] = useState<Record<string, Record<string, string>>>({});
  function setRelation(viewer: string, relative: string, value: string) {
    setRelations(current => ({ ...current, [viewer]: { ...current[viewer], [relative]: value } }));
  }
  const [reminders, setReminders] = useState<Record<string, boolean>>({});
  const reminderEnabled = reminders[selectedFamily] ?? true;
  function toggleReminder() {
    setReminders(current => ({ ...current, [selectedFamily]: !(current[selectedFamily] ?? true) }));
  }
  const [plans, setPlans] = useState<Record<string, typeof defaultPlan>>({});
  const plan = plans[selectedFamily] ?? defaultPlan;
  function updatePlan(next: typeof defaultPlan) {
    setPlans(current => ({ ...current, [selectedFamily]: next }));
  }
  return <FamilyContext.Provider value={{ plan, updatePlan, selectedFamily, setSelectedFamily, relations, setRelation, reminderEnabled, toggleReminder }}>{children}</FamilyContext.Provider>;
}
export function useFamilyProfile() {
  const context = useContext(FamilyContext);
  return { ...context, profile: familyProfiles.find((family) => family.name === context.selectedFamily) ?? familyProfiles[0] };
}
