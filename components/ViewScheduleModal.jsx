'use client'

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog'
import { Calendar } from 'lucide-react'

export default function ViewScheduleModal({ open, onOpenChange, schedule }) {
  // Check if schedule exists and has days
  const hasSchedule = schedule && (
    (schedule.detailed && Object.values(schedule.detailed).some(day => day?.enabled)) ||
    (Array.isArray(schedule.days) && schedule.days.length > 0)
  )

  if (!hasSchedule) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-md">
          <DialogClose onClick={() => onOpenChange(false)} />
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-600" />
              Schedule
            </DialogTitle>
            <DialogDescription>No schedule configured</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    )
  }

  // Handle detailed schedule format (new format)
  const scheduleItems = schedule.detailed
    ? Object.entries(schedule.detailed)
        .filter(([_, dayData]) => dayData?.enabled)
        .map(([day, dayData]) => ({
          day,
          startTime: dayData.startTime || '--:--',
          endTime: dayData.endTime || '--:--',
        }))
    : // Handle old format (backward compatibility)
      (schedule.days || []).map(day => ({
        day,
        startTime: schedule.startTime || '--:--',
        endTime: schedule.endTime || '--:--',
      }))

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogClose onClick={() => onOpenChange(false)} />
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-blue-600" />
            Schedule Details
          </DialogTitle>
          <DialogDescription>View the configured schedule for this valve</DialogDescription>
        </DialogHeader>

        <div className="space-y-3 mt-4">
          {scheduleItems.map(({ day, startTime, endTime }) => (
            <div
              key={day}
              className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-transparent rounded-lg border border-blue-100 shadow-sm"
            >
              <span className="font-semibold text-gray-800">{day}</span>
              <div className="flex items-center gap-2 text-sm">
                <span className="font-medium text-blue-600 bg-white px-2 py-1 rounded">{startTime}</span>
                <span className="text-gray-400">→</span>
                <span className="font-medium text-blue-600 bg-white px-2 py-1 rounded">{endTime}</span>
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
