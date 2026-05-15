import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export function PastelCard({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("bg-white p-6 rounded-3xl shadow-sm border border-pastel-lavender/30", className)}
    >
      {children}
    </motion.div>
  );
}

export function SystemButton({ children, onClick, className, variant = "primary" }: { children: React.ReactNode, onClick?: () => void, className?: string, variant?: "primary" | "secondary" }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-6 py-3 rounded-2xl font-medium transition-all active:scale-95",
        variant === "primary" ? "bg-pastel-lavender text-charcoal hover:bg-opacity-80" : "bg-white border border-pastel-lavender",
        className
      )}
    >
      {children}
    </button>
  );
}
