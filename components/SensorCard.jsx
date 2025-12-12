'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import ToggleSwitch from './ToggleSwitch'
import { Activity, Wifi, Radio, Bluetooth } from 'lucide-react'

const connectivityIcons = {
  WiFi: Wifi,
  MQTT: Radio,
  LoRa: Radio,
  Bluetooth: Bluetooth,
}

export default function SensorCard({ sensor, onToggle, index = 0 }) {
  const isActive = sensor.isActive
  const ConnectivityIcon = connectivityIcons[sensor.connectivity] || Wifi

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="group relative overflow-hidden border-0 bg-white/70 backdrop-blur-sm shadow-md hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
        {/* Glassmorphism effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <CardHeader className="relative">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <CardTitle className="text-xl font-semibold text-gray-800 mb-1">
                {sensor.name}
              </CardTitle>
              <CardDescription className="text-sm text-gray-600">
                {sensor.description}
              </CardDescription>
            </div>
          </div>
          
          <div className="flex items-center gap-2 mt-3">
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
            
            <Badge variant="outline" className="flex items-center gap-1.5 text-xs">
              <ConnectivityIcon className="w-3 h-3" />
              {sensor.connectivity}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="relative">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-gray-500">Type</span>
              <span className="text-sm font-medium text-gray-700">{sensor.type}</span>
            </div>
            
            <div className="flex flex-col items-end gap-2">
              <span className="text-xs text-gray-500">Status</span>
              <ToggleSwitch
                isOn={isActive}
                onToggle={() => onToggle(sensor.id)}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
