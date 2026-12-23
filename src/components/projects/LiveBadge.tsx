/** Marks work that is running in production right now. */
export default function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[15px] font-semibold text-emerald-700">
      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-600" />
      Live in production
    </span>
  );
}
