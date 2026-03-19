import { Button } from "@/components/ui/button";
import { motion, type Variants } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";

export function HeroSection({
  badge = "New Features Available",
  title = "Build Amazing User Experiences",
  description = "Create stunning, animated interfaces with our collection of production-ready components. Built with React, Framer Motion, and TailwindCSS.",
  primaryCta = "Get Started",
  secondaryCta = "View Demo",
  stats = [
    { value: "10k+", label: "Downloads" },
    { value: "50+", label: "Components" },
    { value: "100%", label: "Open Source" },
  ]
}: {
  badge?: string;
  title?: string;
  description?: string;
  primaryCta?: string;
  secondaryCta?: string;
  stats?: { value: string; label: string }[];
}) {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="flex min-h-[500px] flex-col items-center justify-center px-4 py-16 text-center"
    >
      <motion.div variants={itemVariants} className="mb-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/70">
          <Sparkles className="h-4 w-4 text-brand-blue" />
          {badge}
        </span>
      </motion.div>

      <motion.h1
        variants={itemVariants}
        className="mb-6 text-5xl font-bold tracking-tight md:text-7xl"
      >
        {title}
      </motion.h1>

      <motion.p
        variants={itemVariants}
        className="mb-8 max-w-2xl text-lg text-white/70"
      >
        {description}
      </motion.p>

      <motion.div variants={itemVariants} className="flex gap-4">
        <Button size="lg" className="gap-2 bg-brand-blue hover:bg-brand-blue/90 text-white rounded-full">
          {primaryCta}
          <ArrowRight className="h-4 w-4" />
        </Button>
        <Button size="lg" variant="outline" className="rounded-full border-white/10 hover:bg-white/5 text-white">
          {secondaryCta}
        </Button>
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="mt-12 flex items-center gap-8 text-sm text-white/60"
      >
        {stats.map((stat, i) => (
          <div key={i} className="flex items-center gap-8">
            <div>
              <div className="text-2xl font-bold text-white">
                {stat.value}
              </div>
              <div>{stat.label}</div>
            </div>
            {i < stats.length - 1 && <div className="h-8 w-px bg-white/10" />}
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}
