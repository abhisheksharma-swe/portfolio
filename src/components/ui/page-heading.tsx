export function PageHeading({ lead, accent, note }: { lead: string; accent: string; note?: string }) {
  return (
    <div className="text-center mb-10">
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
        <span className="text-zinc-100">{lead} </span>
        <span className="text-droid-500">{accent}</span>
      </h2>
      {note && <p className="mt-3 text-zinc-400 text-sm max-w-xl mx-auto">{note}</p>}
    </div>
  );
}
