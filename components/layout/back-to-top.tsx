"use client";

import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useScrolled } from "@/lib/hooks/use-scrolled";
import { useLocale } from "@/lib/i18n/LocaleContext";

export function BackToTop() {
  const visible = useScrolled(480);
  const { t } = useLocale();

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label={t.common.backToTop}
          className="glass fixed bottom-6 end-6 z-40 flex size-11 items-center justify-center rounded-full border border-border shadow-soft-lg transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          <ArrowUp className="size-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
