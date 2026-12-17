"use client";
import { AdminShell } from "@/components/ui";
export default function AdminLayout({children}:{children:React.ReactNode}) {
 const titles:Record<string,string>={};
 return <AdminShell title="Gold’s Gym Management">{children}</AdminShell>;
}
