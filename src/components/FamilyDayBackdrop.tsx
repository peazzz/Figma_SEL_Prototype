import { useFamilyProfile } from "../FamilyProfile";

export default function FamilyDayBackdrop() {
  const { plan } = useFamilyProfile();
  return <div aria-hidden="true" className={`pointer-events-none absolute inset-0 rounded-[inherit] bg-linear-to-br from-amber-50/95 via-orange-100/90 to-amber-200/80 transition-opacity duration-500 ease-in-out motion-reduce:transition-none ${plan.mode === "活動版" ? "opacity-100" : "opacity-0"}`} />;
}
