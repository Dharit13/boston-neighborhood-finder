import { renderUserCountLabel } from "@/lib/userCount";

export default function UserCount({ count }: { count: number | null }) {
  const label = renderUserCountLabel(count);
  if (!label) return null;
  return (
    <p className="mt-4 font-mono text-[11px] text-[#524F49]">
      {label}
    </p>
  );
}
