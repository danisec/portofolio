function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-body rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold whitespace-nowrap dark:border-neutral-700">
      {children}
    </span>
  );
}

export function ChipList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="flex">
          <Chip>{item}</Chip>
        </li>
      ))}
    </ul>
  );
}

export default Chip;
