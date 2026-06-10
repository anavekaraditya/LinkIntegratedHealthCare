"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

type CtaButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "pill";
  fullWidth?: boolean;
};

export function CtaButton({
  children,
  href = "#contact",
  variant = "primary",
  fullWidth = false
}: CtaButtonProps) {
  const className = `cta-button cta-button--${variant}${fullWidth ? " cta-button--full" : ""}`;

  return (
    <motion.a
      className={className}
      href={href}
      whileHover="hover"
      initial="initial"
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
    >
      <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
        {children}
        <motion.span
          variants={{
            initial: { x: 0 },
            hover: { x: 4 }
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          style={{ display: "inline-flex", alignItems: "center" }}
        >
          <ArrowRight size={16} />
        </motion.span>
      </span>
    </motion.a>
  );
}
