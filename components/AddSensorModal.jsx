'use client'

import { useState } from 'react'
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

const sensorCategories = ['Temperature', 'Humidity', 'Motion', 'Gas', 'Light', 'Custom']
const connectivityOptions = ['WiFi', 'MQTT', 'LoRa']

export default function AddSensorModal({ open, onOpenChange, onAddSensor }) {
  const [formData, setFormData] = useState({
    thingName: '',
    thingType: '',
    category: '',
    deviceId: '',
    mqttTopic: '',
    shadowDocument: '',
    connectivity: 'WiFi',
    description: '',
  })

  const [errors, setErrors] = useState({})

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.thingName.trim()) newErrors.thingName = 'Thing Name is required'
    if (!formData.thingType.trim()) newErrors.thingType = 'Thing Type is required'
    if (!formData.category) newErrors.category = 'Sensor Category is required'
    if (!formData.deviceId.trim()) newErrors.deviceId = 'Device ID is required'
    if (!formData.mqttTopic.trim()) newErrors.mqttTopic = 'MQTT Topic is required'
    if (!formData.shadowDocument.trim()) newErrors.shadowDocument = 'Shadow Document Name is required'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    const newSensor = {
      id: Date.now().toString(),
      name: formData.thingName,
      type: formData.thingType,
      category: formData.category,
      description: formData.description || `${formData.category} sensor`,
      isActive: false,
      status: 'inactive',
      deviceId: formData.deviceId,
      mqttTopic: formData.mqttTopic,
      shadowDocument: formData.shadowDocument,
      connectivity: formData.connectivity,
      thingType: formData.thingType,
    }

    onAddSensor(newSensor)
    
    // Reset form
    setFormData({
      thingName: '',
      thingType: '',
      category: '',
      deviceId: '',
      mqttTopic: '',
      shadowDocument: '',
      connectivity: 'WiFi',
      description: '',
    })
    setErrors({})
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogClose onClick={() => onOpenChange(false)} />
        
        <div>
              <DialogHeader>
                <DialogTitle>Add New Sensor - AWS IoT Core</DialogTitle>
                <DialogDescription>
                  Create a new IoT Thing and configure sensor settings
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="space-y-6 mt-4">
                {/* Thing Name */}
                <div className="space-y-2">
                  <Label htmlFor="thingName">Thing Name *</Label>
                  <Input
                    id="thingName"
                    value={formData.thingName}
                    onChange={(e) => handleInputChange('thingName', e.target.value)}
                    placeholder="e.g., Temperature-Sensor-001"
                    className={errors.thingName ? 'border-red-500' : ''}
                  />
                  {errors.thingName && (
                    <p className="text-sm text-red-500">{errors.thingName}</p>
                  )}
                </div>

                {/* Thing Type */}
                <div className="space-y-2">
                  <Label htmlFor="thingType">Thing Type *</Label>
                  <Input
                    id="thingType"
                    value={formData.thingType}
                    onChange={(e) => handleInputChange('thingType', e.target.value)}
                    placeholder="e.g., TemperatureSensor"
                    className={errors.thingType ? 'border-red-500' : ''}
                  />
                  {errors.thingType && (
                    <p className="text-sm text-red-500">{errors.thingType}</p>
                  )}
                </div>

                {/* Sensor Category */}
                <div className="space-y-2">
                  <Label htmlFor="category">Sensor Category *</Label>
                  <Select
                    id="category"
                    value={formData.category}
                    onChange={(e) => handleInputChange('category', e.target.value)}
                    className={errors.category ? 'border-red-500' : ''}
                  >
                    <option value="">Select category</option>
                    {sensorCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </Select>
                  {errors.category && (
                    <p className="text-sm text-red-500">{errors.category}</p>
                  )}
                </div>

                {/* AWS IoT Core Attributes Section */}
                <div className="border-t pt-4">
                  <h3 className="text-lg font-semibold mb-4">AWS IoT Core Attributes</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Device ID */}
                    <div className="space-y-2">
                      <Label htmlFor="deviceId">Device ID *</Label>
                      <Input
                        id="deviceId"
                        value={formData.deviceId}
                        onChange={(e) => handleInputChange('deviceId', e.target.value)}
                        placeholder="e.g., DEV-001"
                        className={errors.deviceId ? 'border-red-500' : ''}
                      />
                      {errors.deviceId && (
                        <p className="text-sm text-red-500">{errors.deviceId}</p>
                      )}
                    </div>

                    {/* MQTT Topic */}
                    <div className="space-y-2">
                      <Label htmlFor="mqttTopic">MQTT Topic *</Label>
                      <Input
                        id="mqttTopic"
                        value={formData.mqttTopic}
                        onChange={(e) => handleInputChange('mqttTopic', e.target.value)}
                        placeholder="e.g., sensors/temperature/001"
                        className={errors.mqttTopic ? 'border-red-500' : ''}
                      />
                      {errors.mqttTopic && (
                        <p className="text-sm text-red-500">{errors.mqttTopic}</p>
                      )}
                    </div>
                  </div>

                  {/* Shadow Document */}
                  <div className="space-y-2 mt-4">
                    <Label htmlFor="shadowDocument">Shadow Document Name *</Label>
                    <Input
                      id="shadowDocument"
                      value={formData.shadowDocument}
                      onChange={(e) => handleInputChange('shadowDocument', e.target.value)}
                      placeholder="e.g., temperature-sensor-001"
                      className={errors.shadowDocument ? 'border-red-500' : ''}
                    />
                    {errors.shadowDocument && (
                      <p className="text-sm text-red-500">{errors.shadowDocument}</p>
                    )}
                  </div>
                </div>

                {/* Connectivity Options */}
                <div className="space-y-2">
                  <Label htmlFor="connectivity">Connectivity Options *</Label>
                  <Select
                    id="connectivity"
                    value={formData.connectivity}
                    onChange={(e) => handleInputChange('connectivity', e.target.value)}
                  >
                    {connectivityOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </Select>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Enter sensor description..."
                    rows={3}
                    className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end gap-3 pt-4 border-t">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => onOpenChange(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                    Save Sensor
                  </Button>
                </div>
              </form>
        </div>
      </DialogContent>
    </Dialog>
  )
}
