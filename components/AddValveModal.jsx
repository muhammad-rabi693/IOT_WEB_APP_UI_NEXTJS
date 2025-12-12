'use client'

import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'

const zones = ['Zone 1', 'Zone 2', 'Zone 3', 'Zone 4']
const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export default function AddValveModal({ open, onOpenChange, onAddValve, editingValve = null }) {
  const [formData, setFormData] = useState({
    name: '',
    zone: '',
    schedule: {
      days: {},
    },
  })

  const [errors, setErrors] = useState({})

  // Initialize schedule for each day
  useEffect(() => {
    if (open && editingValve) {
      const daysSchedule = {}
      // Convert old format to new format if needed
      if (editingValve.schedule?.days && Array.isArray(editingValve.schedule.days)) {
        editingValve.schedule.days.forEach(day => {
          daysSchedule[day] = {
            enabled: true,
            startTime: editingValve.schedule.startTime || '',
            endTime: editingValve.schedule.endTime || '',
          }
        })
      }
      
      setFormData({
        name: editingValve.name || '',
        zone: editingValve.zone || '',
        schedule: {
          days: daysSchedule,
        },
      })
    } else if (open && !editingValve) {
      // Initialize all days as disabled
      const daysSchedule = {}
      daysOfWeek.forEach(day => {
        daysSchedule[day] = {
          enabled: false,
          startTime: '',
          endTime: '',
        }
      })
      setFormData({
        name: '',
        zone: '',
        schedule: {
          days: daysSchedule,
        },
      })
    }
  }, [open, editingValve])

  const handleInputChange = (field, value) => {
    if (field === 'zone') {
      setFormData(prev => ({ ...prev, zone: value }))
    } else {
      setFormData(prev => ({ ...prev, [field]: value }))
    }
    
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleDayToggle = (day) => {
    setFormData(prev => ({
      ...prev,
      schedule: {
        ...prev.schedule,
        days: {
          ...prev.schedule.days,
          [day]: {
            ...prev.schedule.days[day],
            enabled: !prev.schedule.days[day]?.enabled,
          },
        },
      },
    }))
  }

  const handleDayTimeChange = (day, field, value) => {
    setFormData(prev => ({
      ...prev,
      schedule: {
        ...prev.schedule,
        days: {
          ...prev.schedule.days,
          [day]: {
            ...prev.schedule.days[day],
            [field]: value,
          },
        },
      },
    }))
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name.trim()) newErrors.name = 'Valve Name is required'
    if (!formData.zone) newErrors.zone = 'Zone is required'
    
    // Check if at least one day is enabled and has valid times
    const enabledDays = Object.entries(formData.schedule.days || {}).filter(
      ([_, dayData]) => dayData?.enabled
    )
    
    if (enabledDays.length === 0) {
      newErrors.schedule = 'At least one day must be scheduled'
    } else {
      for (const [day, dayData] of enabledDays) {
        if (!dayData.startTime) {
          newErrors[`${day}_startTime`] = `Start time required for ${day}`
        }
        if (!dayData.endTime) {
          newErrors[`${day}_endTime`] = `End time required for ${day}`
        }
      }
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    // Convert new format to old format for compatibility
    const enabledDays = Object.entries(formData.schedule.days || {})
      .filter(([_, dayData]) => dayData?.enabled)
      .map(([day]) => day)
    
    // Get start and end times from first enabled day (for backward compatibility)
    const firstDayData = enabledDays.length > 0 
      ? formData.schedule.days[enabledDays[0]]
      : null

    const valveData = {
      id: editingValve?.id || Date.now().toString(),
      name: formData.name,
      zone: formData.zone,
      isActive: editingValve?.isActive || false,
      status: editingValve?.status || 'inactive',
      schedule: {
        days: enabledDays,
        startTime: firstDayData?.startTime || '',
        endTime: firstDayData?.endTime || '',
        // Store detailed schedule for View Schedule modal
        detailed: formData.schedule.days,
      },
    }

    if (editingValve) {
      onAddValve(valveData, true)
    } else {
      onAddValve(valveData, false)
    }
    
    // Reset form
    const daysSchedule = {}
    daysOfWeek.forEach(day => {
      daysSchedule[day] = {
        enabled: false,
        startTime: '',
        endTime: '',
      }
    })
    setFormData({
      name: '',
      zone: '',
      schedule: {
        days: daysSchedule,
      },
    })
    setErrors({})
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto custom-scrollbar">
        <DialogClose onClick={() => onOpenChange(false)} />
        
        <div>
          <DialogHeader>
            <DialogTitle>{editingValve ? 'Edit Valve' : 'Add New Valve'}</DialogTitle>
            <DialogDescription>
              {editingValve ? 'Update valve settings and schedule' : 'Configure a new valve with zone and schedule'}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-6 mt-4">
            {/* Valve Name */}
            <div className="space-y-2">
              <Label htmlFor="valveName">Valve Name *</Label>
              <Input
                id="valveName"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="e.g., Main Irrigation Valve"
                className={errors.name ? 'border-red-500' : ''}
              />
              {errors.name && (
                <p className="text-sm text-red-500">{errors.name}</p>
              )}
            </div>

            {/* Zone Selection */}
            <div className="space-y-2">
              <Label htmlFor="zone">Belongs to Zone *</Label>
              <Select
                id="zone"
                value={formData.zone}
                onChange={(e) => handleInputChange('zone', e.target.value)}
                className={errors.zone ? 'border-red-500' : ''}
              >
                <option value="">Select zone</option>
                {zones.map((zone) => (
                  <option key={zone} value={zone}>
                    {zone}
                  </option>
                ))}
              </Select>
              {errors.zone && (
                <p className="text-sm text-red-500">{errors.zone}</p>
              )}
            </div>

            {/* Day-wise Schedule Section */}
            <div className="border-t pt-6">
              <h3 className="text-lg font-semibold mb-4">Day-wise Schedule</h3>
              {errors.schedule && (
                <p className="text-sm text-red-500 mb-4">{errors.schedule}</p>
              )}
              
              <div className="space-y-4">
                {daysOfWeek.map((day) => {
                  const dayData = formData.schedule.days?.[day] || { enabled: false, startTime: '', endTime: '' }
                  const isEnabled = dayData.enabled

                  return (
                    <div
                      key={day}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        isEnabled
                          ? 'border-blue-200 bg-blue-50/30'
                          : 'border-gray-200 bg-gray-50/30'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <label className="flex items-center gap-3 cursor-pointer flex-1">
                          <input
                            type="checkbox"
                            checked={isEnabled}
                            onChange={() => handleDayToggle(day)}
                            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                          />
                          <span className={`font-medium ${isEnabled ? 'text-gray-900' : 'text-gray-600'}`}>
                            {day}
                          </span>
                        </label>
                      </div>
                      
                      {isEnabled && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
                          <div className="space-y-2">
                            <Label htmlFor={`${day}_startTime`} className="text-sm">Start Time *</Label>
                            <Input
                              id={`${day}_startTime`}
                              type="time"
                              value={dayData.startTime || ''}
                              onChange={(e) => handleDayTimeChange(day, 'startTime', e.target.value)}
                              className={errors[`${day}_startTime`] ? 'border-red-500' : ''}
                            />
                            {errors[`${day}_startTime`] && (
                              <p className="text-xs text-red-500">{errors[`${day}_startTime`]}</p>
                            )}
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor={`${day}_endTime`} className="text-sm">End Time *</Label>
                            <Input
                              id={`${day}_endTime`}
                              type="time"
                              value={dayData.endTime || ''}
                              onChange={(e) => handleDayTimeChange(day, 'endTime', e.target.value)}
                              className={errors[`${day}_endTime`] ? 'border-red-500' : ''}
                            />
                            {errors[`${day}_endTime`] && (
                              <p className="text-xs text-red-500">{errors[`${day}_endTime`]}</p>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-4 border-t sticky bottom-0 bg-white pb-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                {editingValve ? 'Update Valve' : 'Save Valve'}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}