export default function Badge({ children }: { children: React.ReactNode }) {
  return <span className="rounded-md bg-brand/10 px-2 py-1 text-xs text-brand">{children}</span>;
}
