import { Bell, ChevronDown, Home, LogOut, Settings, CheckCircle2 } from "lucide-react";

interface StudentTopbarProps {
  studentName?: string;
  notificationCount?: number;
}

export function StudentTopbar({ studentName = "Student", notificationCount = 0 }: StudentTopbarProps) {
  return (
    <header className="glass-elevated mb-8 flex min-h-16 flex-wrap items-center justify-between gap-4 rounded-2xl px-6 py-3.5 animate-slide-up">
      {/* Workspace Label */}
      <div className="flex items-center gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#14b8a6] to-[#0d7377] shadow-lg animate-glow-pulse">
          <GraduationCapIcon className="h-6 w-6 text-white" />
        </div>
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-gray-400">Learning Portal</p>
          <p className="mt-0.5 text-sm font-semibold text-white">Student Dashboard</p>
        </div>
      </div>

      {/* Center Navigation Icons */}
      <div className="flex items-center gap-3">
        <div className="glass-accent flex items-center gap-2 rounded-xl p-2">
          <NavButton icon={Home} aria-label="Home" tooltip="Dashboard" />
          <NavButton icon={Settings} aria-label="Settings" tooltip="Preferences" />
          <div className="w-px h-6 bg-gradient-to-b from-[#14b8a6]/20 to-transparent" />
          <NotificationButton count={notificationCount} />
        </div>
      </div>

      {/* Right Side - Profile & Actions */}
      <div className="flex items-center gap-3">
        <div className="glass flex items-center gap-3 rounded-xl px-4 py-2.5 transition hover:gap-4">
          <div className="flex flex-col items-end">
            <p className="text-sm font-bold text-white">{studentName}</p>
            <p className="text-[10px] text-gray-400">Active • On Campus</p>
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#14b8a6] to-[#0d7377] text-[12px] font-bold text-white shadow-md animate-glow-pulse">
            {studentName.slice(0, 2).toUpperCase()}
          </div>
          <CheckCircle2 className="h-4 w-4 text-[#14b8a6] animate-float" />
          <ChevronDown className="h-4 w-4 text-gray-500 transition group-hover:rotate-180" />
        </div>

        <button className="glass rounded-xl p-3 text-gray-400 transition hover:text-white hover:bg-white/5">
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}

function GraduationCapIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L2 7v4c0 4.5 3.3 8.5 8 9.7 4.7-1.2 8-5.2 8-9.7V7l-10-5zm0 18c-3.3-1-6-4.3-6-7.3v-2.5L12 5.8l6 3.4v2.5c0 3-2.7 6.3-6 7.3z" />
    </svg>
  );
}

function NavButton({ icon: Icon, ...props }: { icon: React.ComponentType<React.SVGProps<SVGSVGElement>> } & React.ButtonHTMLAttributes<HTMLButtonElement> & { tooltip?: string }) {
  return (
    <button
      {...props}
      className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
    >
      <Icon className="h-4 w-4" />
    </button>
  );
}

function NotificationButton({ count }: { count: number }) {
  return (
    <div className="relative">
      <button className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white">
        <Bell className="h-4 w-4" />
      </button>
      {count > 0 && (
        <span className="absolute top-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br from-[#ea6b15] to-[#d97706] text-[10px] font-bold text-white">
          {count > 9 ? "9+" : count}
        </span>
      )}
    </div>
  );
}
