"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export function AuthLayout({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="relative flex min-h-screen">
      <div className="absolute inset-0 hero-glow" />
      <div className="absolute top-1/3 left-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="absolute bottom-1/3 right-1/4 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative hidden w-1/2 flex-col justify-between bg-gradient-to-br from-blue-600/20 to-emerald-500/10 p-12 lg:flex">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-emerald-500">
            <span className="text-sm font-bold text-white">B</span>
          </div>
          <span className="text-xl font-semibold">Blumi</span>
        </Link>

        <div>
          <h2 className="text-4xl font-bold leading-tight">
            Your future starts with a single step.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Join thousands of students who discovered their path to world-class education.
          </p>
        </div>

        <p className="text-sm text-muted-foreground">
          &ldquo;Talent is universal. Opportunity is not.&rdquo;
        </p>
      </div>

      <div className="relative flex w-full flex-col justify-center px-6 py-12 lg:w-1/2 lg:px-16">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors lg:hidden"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto w-full max-w-md"
        >
          <div className="mb-8 lg:hidden">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-emerald-500">
                <span className="text-sm font-bold text-white">B</span>
              </div>
              <span className="text-xl font-semibold">Blumi</span>
            </div>
          </div>

          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="mt-2 text-muted-foreground">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </motion.div>
      </div>
    </div>
  );
}
