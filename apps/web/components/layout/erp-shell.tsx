"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CommandBar } from "../ui/command-bar";

interface ErpShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

const navigation = [
  { href: "/", label: "Mission Control" },
  { href: "/student-dashboard", label: "Student Dashboard" },
  { href: "/admissions", label: "Admissions" },
  { href: "/fees", label: "Fees" },
  { href: "/faculty", label: "Faculty" },
  { href: "/reports", label: "Reports" }
];

export function ErpShell({ title, subtitle, children }: ErpShellProps) {
  const pathname = usePathname();

  return (
    <main className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 gap-4 p-4 md:grid-cols-12 md:p-8">
      <aside className="glass md:col-span-3 rounded-3xl p-5 md:sticky md:top-6 md:h-[calc(100vh-3rem)]">
        <p className="text-xs uppercase tracking-[0.2em] text-white/60">Vyntyra</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-wide">{title}</h1>
        <p className="mt-3 text-sm text-white/70">{subtitle}</p>
        <nav className="mt-6 space-y-2">
          {navigation.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`block rounded-xl px-3 py-2 text-sm transition ${
                  active
                    ? "bg-[#C5A059]/20 text-[#F4E6C8]"
                    : "text-white/75 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-6">
          <CommandBar />
        </div>
      </aside>

      <section className="md:col-span-9 space-y-4">{children}</section>
    </main>
  );
}
