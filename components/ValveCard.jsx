'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import ToggleSwitch from './ToggleSwitch'
import { Edit, Trash2, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function ValveCard({ valve, onToggle, onEdit, onDelete, onViewSchedule, index = 0 }) {
  const isActive = valve.isActive

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="group relative overflow-hidden border-0 bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-lg transition-all duration-300 hover:scale-[1.01] rounded-2xl">
        {/* Glassmorphism effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <CardHeader className="relative pb-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <CardTitle className="text-xl font-semibold text-gray-800 mb-1">
                {valve.name}
              </CardTitle>
              <p className="text-sm text-gray-600 font-medium">
                {valve.zone}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Badge 
              variant={isActive ? "success" : "secondary"}
              className="flex items-center gap-1.5"
            >
              <motion.div
                className={`w-2 h-2 rounded-full ${
                  isActive ? 'bg-green-400' : 'bg-gray-400'
                }`}
                animate={{
                  scale: isActive ? [1, 1.2, 1] : 1,
                  opacity: isActive ? [1, 0.7, 1] : 1,
                }}
                transition={{
                  duration: 2,
                  repeat: isActive ? Infinity : 0,
                  ease: "easeInOut",
                }}
              />
              <span className="text-xs font-medium">
                {isActive ? 'Active' : 'Inactive'}
              </span>
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="relative pt-0">
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              size="sm"
              className="text-xs h-8 gap-2 text-blue-600 border-blue-200 hover:bg-blue-50 hover:border-blue-300"
              onClick={() => onViewSchedule(valve)}
            >
              <Calendar className="h-3.5 w-3.5" />
              View Schedule
            </Button>
            
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                onClick={() => onEdit(valve)}
              >
                <Edit className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 text-red-600 hover:text-red-700 hover:bg-red-50"
                onClick={() => onDelete(valve.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
              <div className="flex flex-col items-end gap-1 ml-2">
                <span className="text-xs text-gray-500">Status</span>
                <ToggleSwitch
                  isOn={isActive}
                  onToggle={() => onToggle(valve.id)}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
