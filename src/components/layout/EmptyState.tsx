export default function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="glass flex flex-col items-start gap-3 rounded-3xl p-6 text-slate-200">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="text-sm text-slate-400">{description}</p>
      {action}
    </div>
  );
}
