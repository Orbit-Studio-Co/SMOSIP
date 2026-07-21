import { categories } from "@/data/categories";
import type { MenuItem } from "@/types/menu";

const GRADIENTS = [
  "linear-gradient(135deg, var(--accent-soft), var(--muted))",
  "linear-gradient(135deg, var(--muted), var(--accent-soft))",
  "linear-gradient(160deg, var(--accent-soft) 0%, var(--card) 60%, var(--muted) 100%)",
  "linear-gradient(150deg, var(--muted) 0%, var(--card) 55%, var(--accent-soft) 100%)",
];

function hashString(value: string) {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function ProductMedia({ item, className }: { item: MenuItem; className?: string }) {
  const category = categories.find((c) => c.id === item.categoryId);
  const Icon = category?.icon;
  const gradient = GRADIENTS[hashString(item.slug) % GRADIENTS.length];

  return (
    <div
      className={className}
      style={{ backgroundImage: gradient }}
      aria-hidden="true"
    >
      {Icon && <Icon className="size-9 text-accent/70" strokeWidth={1.5} />}
    </div>
  );
}
