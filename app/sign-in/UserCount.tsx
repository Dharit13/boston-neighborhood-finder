import { renderUserCountLabel } from "@/lib/userCount";

export default function UserCount({ count }: { count: number | null }) {
  const label = renderUserCountLabel(count);
  if (!label) return null;
  return (
    <p className="text-sm text-neutral-400">
      {label}
    </p>
  );
}
