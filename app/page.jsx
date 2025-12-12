'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Menu, X } from 'lucide-react'
import ValveCard from '@/components/ValveCard'
import WaterSensorCard from '@/components/WaterSensorCard'
import AddValveModal from '@/components/AddValveModal'
import DeleteConfirmModal from '@/components/DeleteConfirmModal'
import ViewScheduleModal from '@/components/ViewScheduleModal'
import Sidebar from '@/components/Sidebar'
import { Button } from '@/components/ui/button'
import { sampleValves } from '@/data/valves'
import { sampleWaterSensors } from '@/data/waterSensors'

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('valves')
  const [valves, setValves] = useState(sampleValves)
  const [waterSensors, setWaterSensors] = useState(sampleWaterSensors)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingValve, setEditingValve] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  const [valveToDelete, setValveToDelete] = useState(null)
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false)
  const [selectedValveSchedule, setSelectedValveSchedule] = useState(null)

  // Valve handlers
  const handleToggleValve = (valveId) => {
    setValves(prevValves =>
      prevValves.map(valve =>
        valve.id === valveId
          ? {
              ...valve,
              isActive: !valve.isActive,
              status: valve.isActive ? 'inactive' : 'active',
            }
          : valve
      )
    )
  }

  const handleAddValve = (valveData, isEdit = false) => {
    if (isEdit) {
      setValves(prevValves =>
        prevValves.map(valve =>
          valve.id === valveData.id ? valveData : valve
        )
      )
    } else {
      setValves(prevValves => [...prevValves, valveData])
    }
    setEditingValve(null)
  }

  const handleEditValve = (valve) => {
    setEditingValve(valve)
    setIsModalOpen(true)
  }

  const handleDeleteValve = (valveId) => {
    setValveToDelete(valveId)
    setDeleteModalOpen(true)
  }

  const confirmDelete = () => {
    if (valveToDelete) {
      setValves(prevValves => prevValves.filter(valve => valve.id !== valveToDelete))
      setValveToDelete(null)
    }
  }

  const handleViewSchedule = (valve) => {
    setSelectedValveSchedule(valve.schedule)
    setScheduleModalOpen(true)
  }

  const handleOpenAddValve = () => {
    setEditingValve(null)
    setIsModalOpen(true)
  }

  // Water sensor handlers
  const handleToggleWaterSensor = (sensorId) => {
    setWaterSensors(prevSensors =>
      prevSensors.map(sensor =>
        sensor.id === sensorId
          ? {
              ...sensor,
              isActive: !sensor.isActive,
              status: sensor.isActive ? 'inactive' : 'active',
            }
          : sensor
      )
    )
  }

  const handleToggleNotifications = (sensorId) => {
    setWaterSensors(prevSensors =>
      prevSensors.map(sensor =>
        sensor.id === sensorId
          ? {
              ...sensor,
              notificationsEnabled: !sensor.notificationsEnabled,
            }
          : sensor
      )
    )
  }

  const currentItems = activeTab === 'valves' ? valves : waterSensors
  const activeItems = currentItems.filter(item => item.isActive)
  const inactiveItems = currentItems.filter(item => !item.isActive)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Sidebar - Fixed on left */}
      <div className="hidden md:block fixed left-0 top-0 h-screen w-64 z-30">
        <Sidebar activeTab={activeTab} onTabChange={(tab) => { setActiveTab(tab); setSidebarOpen(false); }} />
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-4 left-4 z-50 md:hidden bg-white p-2 rounded-lg shadow-md hover:shadow-lg transition-shadow"
      >
        {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <div className="md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 h-full w-64 bg-white z-40 shadow-xl"
            >
              <Sidebar activeTab={activeTab} onTabChange={(tab) => { setActiveTab(tab); setSidebarOpen(false); }} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="md:ml-64">
        {/* Header */}
        <header className="sticky top-0 z-20 w-full border-b bg-white/90 backdrop-blur-md shadow-sm">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between gap-4">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="flex-1"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                      IoT-Enabled Water Supply Management
                    </h1>
                    <p className="text-sm text-gray-600 mt-1">
                      {activeTab === 'valves' 
                        ? 'Monitor and manage your irrigation valves'
                        : 'Monitor water flow and turbidity sensors'
                      }
                    </p>
                  </div>
                  {activeTab === 'valves' && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                      className="flex items-center"
                    >
                      <Button
                        onClick={handleOpenAddValve}
                        className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 h-10"
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Add Valve
                      </Button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6"
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <p className="text-sm text-gray-600 mb-2 font-medium">
                Total {activeTab === 'valves' ? 'Valves' : 'Sensors'}
              </p>
              <p className="text-3xl font-bold text-gray-800">{currentItems.length}</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <p className="text-sm text-gray-600 mb-2 font-medium">
                Active {activeTab === 'valves' ? 'Valves' : 'Sensors'}
              </p>
              <p className="text-3xl font-bold text-green-600">
                {activeItems.length}
              </p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow border border-gray-100">
              <p className="text-sm text-gray-600 mb-2 font-medium">
                Inactive {activeTab === 'valves' ? 'Valves' : 'Sensors'}
              </p>
              <p className="text-3xl font-bold text-gray-600">
                {inactiveItems.length}
              </p>
            </div>
          </motion.div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {activeTab === 'valves' ? (
              valves.map((valve, index) => (
                <ValveCard
                  key={valve.id}
                  valve={valve}
                  onToggle={handleToggleValve}
                  onEdit={handleEditValve}
                  onDelete={handleDeleteValve}
                  onViewSchedule={handleViewSchedule}
                  index={index}
                />
              ))
            ) : (
              waterSensors.map((sensor, index) => (
                <WaterSensorCard
                  key={sensor.id}
                  sensor={sensor}
                  onToggle={handleToggleWaterSensor}
                  onToggleNotifications={handleToggleNotifications}
                  index={index}
                />
              ))
            )}
          </div>

          {/* Empty State */}
          {currentItems.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-gray-500 text-lg mb-4">
                No {activeTab === 'valves' ? 'valves' : 'water sensors'} found
              </p>
              {activeTab === 'valves' && (
                <Button onClick={handleOpenAddValve}>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Your First Valve
                </Button>
              )}
            </motion.div>
          )}
        </main>

        {/* Floating Action Button (Mobile) - Only for Valves */}
        {activeTab === 'valves' && (
          <motion.div
            className="fixed bottom-6 right-6 md:hidden z-50"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <Button
              onClick={handleOpenAddValve}
              size="icon"
              className="h-14 w-14 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg"
            >
              <Plus className="h-6 w-6" />
            </Button>
          </motion.div>
        )}
      </div>

      {/* Add/Edit Valve Modal */}
      <AddValveModal
        open={isModalOpen}
        onOpenChange={(open) => {
          setIsModalOpen(open)
          if (!open) setEditingValve(null)
        }}
        onAddValve={handleAddValve}
        editingValve={editingValve}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        open={deleteModalOpen}
        onOpenChange={setDeleteModalOpen}
        onConfirm={confirmDelete}
        itemName="valve"
      />

      {/* View Schedule Modal */}
      <ViewScheduleModal
        open={scheduleModalOpen}
        onOpenChange={setScheduleModalOpen}
        schedule={selectedValveSchedule}
      />
    </div>
  )
}