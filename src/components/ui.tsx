"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { CalendarDays, LogOut, MessageCircle, Megaphone, Settings, Dumbbell, LayoutDashboard } from "lucide-react";
import { useGymStore } from "@/store/gym-store";

const nav = [
  ["/admin", "Dashboard", LayoutDashboard],
  ["/admin/pt/new", "Schedule PT", CalendarDays],
  ["/admin/pt", "PT Management", Dumbbell],
  ["/admin/automation", "WhatsApp Automation", MessageCircle],
  ["/admin/campaigns", "Campaigns", Megaphone],
  ["/admin/settings", "Settings & Reports", Settings]
] as const;

export function AdminShell({ children, title }: { children: React.ReactNode; title: string }) {
  const path = usePathname(); const router = useRouter();
  const role = useGymStore(s => s.role); const branch = useGymStore(s => s.selectedBranch);
  const branches = useGymStore(s => s.branches); const setBranch = useGymStore(s => s.setBranch);
  const setRole = useGymStore(s => s.setRole);
  return <div className="min-h-screen md:flex">
    <aside className="w-full bg-navy p-5 text-white md:fixed md:inset-y-0 md:w-64">
      <div className="mb-7"><div className="inline-flex rounded-xl bg-white p-2"><img src="/golds-gym-india-logo.webp" alt="Gold’s Gym logo" className="h-auto w-full max-w-[150px]"/></div><p className="mt-2 text-xs tracking-wide text-slate-300">MEMBER ENGAGEMENT PLATFORM</p></div>
      <nav className="grid grid-cols-2 gap-2 md:grid-cols-1">{nav.map(([href, label, Icon]) => <Link key={href} href={href} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm ${path === href ? "bg-white/15 text-gold" : "text-slate-200 hover:bg-white/10"}`}><Icon size={18}/>{label}</Link>)}</nav>
      <button className="mt-6 flex w-full items-center gap-2 rounded-xl px-3 py-3 text-sm text-slate-300 hover:bg-white/10" onClick={() => { setRole("Owner"); router.push("/login"); }}><LogOut size={17}/>Exit demo</button>
      <p className="mt-8 text-xs text-slate-400">Frontend demo · Fictional data only</p>
    </aside>
    <main className="min-w-0 flex-1 p-4 md:ml-64 md:p-8">
      <header className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><p className="text-xs font-semibold uppercase tracking-widest text-amber-700">Gold’s Gym management</p><h1 className="mt-1 text-2xl font-bold text-navy">{title}</h1></div><div className="flex flex-wrap items-center gap-2"><select className="field min-w-56" value={branch} onChange={e => setBranch(e.target.value)}>{branches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}</select><span className="badge bg-amber-100 text-amber-900">{role} demo</span></div></header>
      {children}
    </main>
  </div>;
}
export function PageTitle({ title, subtitle }: { title: string; subtitle: string }) {
 return <div className="mb-5"><h2 className="text-xl font-bold text-navy">{title}</h2><p className="mt-1 text-sm text-slate-500">{subtitle}</p></div>;
}
export function Stat({ label, value, note }: { label: string; value: string | number; note: string }) {
 return <div className="card"><p className="text-sm text-slate-500">{label}</p><p className="mt-2 text-3xl font-bold text-navy">{value}</p><p className="mt-2 text-xs text-slate-400">{note}</p></div>;
}
export function Status({ value }: { value: string }) {
 const good = value.includes("Completed") || value.includes("Sent") || value.includes("Active");
 return <span className={`badge ${good ? "bg-emerald-100 text-emerald-700" : value.includes("Cancelled") || value.includes("Failed") ? "bg-rose-100 text-rose-700" : "bg-amber-100 text-amber-800"}`}>{value}</span>;
}
export function Table({ headers, children }: { headers: string[]; children: React.ReactNode }) {
 return <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white"><table className="w-full min-w-[650px] text-left text-sm"><thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr>{headers.map(h => <th key={h} className="px-4 py-3 font-semibold">{h}</th>)}</tr></thead><tbody className="divide-y divide-slate-100">{children}</tbody></table></div>;
}
