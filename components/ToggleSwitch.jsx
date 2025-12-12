'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export default function ToggleSwitch({ isOn, onToggle, disabled = false }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOn}
      onClick={onToggle}
      disabled={disabled}
      className={cn(
        "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        isOn ? "bg-green-500" : "bg-gray-300 dark:bg-gray-600"
      )}
    >
      <motion.span
        className="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg"
        initial={false}
        animate={{
          x: isOn ? 20 : 2,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30,
        }}
      />
    </button>
  )
}
