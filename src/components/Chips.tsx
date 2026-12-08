const Chips = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2 list-none" aria-label="Technologies">
    {items.map((item) => (
      <li
        key={item}
        className="rounded-full border border-slate-500 px-3 py-1 text-xs text-white-100"
      >
        {item}
      </li>
    ))}
  </ul>
);

export default Chips;
