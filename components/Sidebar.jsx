'use client'

import { motion } from 'framer-motion'
import { Droplets, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function Sidebar({ activeTab, onTabChange }) {
  const menuItems = [
    {
      id: 'valves',
      label: 'Valves',
      icon: Settings,
    },
    {
      id: 'water-sensors',
      label: 'Water Sensors',
      icon: Droplets,
    },
  ]

  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full h-full bg-white/95 backdrop-blur-md md:border-r border-gray-200/50 shadow-sm"
    >
      <div className="flex flex-col h-full pt-4">
        <nav className="flex-1 px-3 py-4">
          <div className="relative bg-gray-100/50 rounded-xl p-1.5 space-y-1">
            {/* Animated background indicator */}
            <motion.div
              className="absolute top-1.5 left-1.5 h-[calc(50%-0.375rem)] w-[calc(100%-0.75rem)] bg-white rounded-lg shadow-sm"
              initial={false}
              animate={{
                y: activeTab === 'valves' ? 0 : 'calc(100% + 0.25rem)',
              }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
              }}
            />
            
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = activeTab === item.id

              return (
                <motion.button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={cn(
                    'relative w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200 z-10',
                    isActive
                      ? 'text-blue-600 font-semibold'
                      : 'text-gray-600 hover:text-gray-800'
                  )}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  {isActive && (
                    <motion.div
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-600 rounded-r-full"
                      layoutId="activeIndicator"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  <Icon className={cn(
                    "w-5 h-5 transition-colors",
                    isActive ? "text-blue-600" : "text-gray-500"
                  )} />
                  <span className={cn(
                    "font-medium transition-colors",
                    isActive ? "font-semibold" : "font-medium"
                  )}>{item.label}</span>
                </motion.button>
              )
            })}
          </div>
        </nav>
      </div>
    </motion.aside>
  )
}
