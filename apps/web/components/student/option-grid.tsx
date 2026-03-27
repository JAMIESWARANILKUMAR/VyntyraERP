import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  Bus,
  Calendar,
  Banknote,
  CheckSquare2,
  CreditCard,
  Hotel,
  IdCard,
  Zap,
  MessageSquare,
  Scroll,
  TicketCheck,
  User,
  DollarSign,
  Briefcase,
  Stethoscope,
  Megaphone,
  GraduationCap,
  TrendingUp
} from "lucide-react";
import type { StudentDashboardOption } from "../../lib/student-dashboard";

interface OptionGridProps {
  options: StudentDashboardOption[];
}

const iconBySlug: Record<string, LucideIcon> = {
  "student-info": User,
  "course-enrollment": GraduationCap,
  regulation: Scroll,
  attendance: CheckSquare2,
  "time-table": Calendar,
  hallticket: TicketCheck,
  results: TrendingUp,
  hostel: Hotel,
  transport: Bus,
  financials: Banknote,
  "fee-permission": DollarSign,
  "fee-card": CreditCard,
  "view-360": Zap,
  feedback: MessageSquare,
  "career-compass": Briefcase,
  wellness: Stethoscope,
  "announcements-hub": Megaphone
};

function categoryTone(category: StudentDashboardOption["category"]): string {
  if (category === "academic") {
    return "from-[#14b8a6] to-[#0d7377] text-[#a5f3fc]";
  }

  if (category === "finance") {
    return "from-[#ea6b15] to-[#d97706] text-[#fde047]";
  }

  if (category === "services") {
    return "from-[#6366f1] to-[#4f46e5] text-[#c7d2fe]";
  }

  return "from-[#ec4899] to-[#be185d] text-[#fbcfe8]";
}

export function OptionGrid({ options }: OptionGridProps) {
  return (
    <div className="grid grid-cols-2 gap-y-8 sm:grid-cols-3 sm:gap-x-10 lg:grid-cols-4 lg:gap-x-14">
      {options.map((option, idx) => (
        <Link
          key={option.slug}
          href={`/student-dashboard/${option.slug}`}
          className="group flex flex-col items-center justify-center rounded-2xl px-2 py-4 transition duration-300 hover:-translate-y-2 animate-slide-up"
          style={{ animationDelay: `${idx * 50}ms` }}
        >
          {(() => {
            const Icon = iconBySlug[option.slug] ?? IdCard;
            const categoryGradient = categoryTone(option.category);

            return (
              <div className="relative">
                {/* Premium animated background glow */}
                <div className={`absolute -inset-2 rounded-2xl bg-gradient-to-br ${categoryGradient} opacity-0 blur-xl transition duration-500 group-hover:opacity-60`} />
                
                {/* Secondary glow layer */}
                <div className={`absolute -inset-1.5 rounded-2xl bg-gradient-to-br ${categoryGradient} opacity-0 blur-lg transition duration-500 group-hover:opacity-40`} />
                
                {/* Icon container with premium gradient and animation */}
                <div className={`relative flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br ${categoryGradient} text-white shadow-2xl transition duration-500 group-hover:shadow-[0_20px_60px_rgba(20,184,166,0.4)] group-hover:scale-125`}>
                  <Icon className="h-11 w-11 animate-float" strokeWidth={1.3} />
                </div>
              </div>
            );
          })()}
          
          <div className="mt-5 text-center">
            <p className="text-base font-bold leading-snug text-white transition duration-300 group-hover:text-[#14b8a6]">
              {option.title}
            </p>
            <p className={`mt-1.5 text-[10px] font-bold uppercase tracking-[0.14em] ${categoryTone(option.category).split(" ").slice(2).join(" ")}`}>
              {option.category}
            </p>
          </div>

          {/* Premium hover indicator line with animation */}
          <div className="mt-4 h-1 w-10 rounded-full bg-gradient-to-r from-transparent via-[#14b8a6] to-transparent opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:w-12 group-hover:blur-sm" />
        </Link>
      ))}
    </div>
  );
}
