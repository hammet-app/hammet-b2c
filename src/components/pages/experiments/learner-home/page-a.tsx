"use client";

import { useMemo } from "react";
import { motion } from "motion/react";
import { GlowingMagicSparkle } from "@/components/ui/vibrant-ai-icons";

import { useAuth } from "@/lib/auth/auth-context";

export default function LearnerHomePage() {
  const { user } = useAuth();

  const greeting = useMemo(() => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good Morning,";
    if (hour < 17) return "Good Afternoon,";
    return "Good Evening,";
  }, []);

  const firstName = user?.fullName?.split(" ")[0] ?? "there";

  return (
    <div className="px-5 pb-28 pt-8 sm:px-7 sm:pt-10 lg:px-10 lg:pb-12 lg:pt-10">
      <div className="mx-auto max-w-[1280px]">
        {/* Greeting */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8"
        >
          <p className="mb-2 text-sm font-medium text-purple-600 dark:text-cyan-400">
            Your learning space
          </p>

          <h1 className="text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-4xl dark:text-white">
            {greeting} {firstName}.
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 dark:text-slate-400">
            Your learning journey starts here.
          </p>
        </motion.section>

        {/* Learning hero */}
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="relative mb-10 overflow-hidden rounded-[28px] bg-[#24134F] p-7 text-white shadow-[0_24px_80px_rgba(76,29,149,0.18)] sm:p-9 lg:p-11"
        >
          {/* Ambient light */}
          <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-96 w-96 rounded-full bg-purple-500/25 blur-3xl" />

          {/* Decorative geometry */}
          <div className="pointer-events-none absolute right-12 top-10 hidden h-36 w-36 rotate-12 rounded-[32px] border border-white/10 bg-white/[0.03] lg:block" />
          <div className="pointer-events-none absolute right-28 top-24 hidden h-24 w-24 -rotate-12 rounded-[24px] border border-cyan-300/10 lg:block" />

          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-purple-100">
                <GlowingMagicSparkle size="xs" />
                Your first learning journey
              </div>

              <h2 className="max-w-xl text-3xl font-semibold tracking-[-0.045em] sm:text-4xl lg:text-5xl">
                School of AI Foundations
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-6 text-purple-100/75 sm:text-base">
                Build your foundation for understanding and working with AI,
                from the fundamentals to practical everyday use.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs text-white/80">
                  4 courses
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs text-white/80">
                  Beginner → Intermediate
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs text-white/80">
                  Practical projects
                </span>
              </div>
            </div>

            <div className="flex lg:justify-end">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-cyan-200">
                <span className="h-2 w-2 rounded-full bg-cyan-300" />
                Coming soon
              </div>
            </div>
          </div>
        </motion.section>


      </div>
    </div>
  );
}
