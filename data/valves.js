export const sampleValves = [
  {
    id: '1',
    name: 'Main Irrigation Valve',
    zone: 'Zone 1',
    isActive: true,
    status: 'active',
    schedule: {
      days: ['Monday', 'Wednesday', 'Friday'],
      startTime: '06:00',
      endTime: '08:00',
    },
  },
  {
    id: '2',
    name: 'Garden Sprinkler',
    zone: 'Zone 2',
    isActive: true,
    status: 'active',
    schedule: {
      days: ['Tuesday', 'Thursday'],
      startTime: '07:00',
      endTime: '09:00',
    },
  },
  {
    id: '3',
    name: 'Backyard Valve',
    zone: 'Zone 3',
    isActive: false,
    status: 'inactive',
    schedule: {
      days: ['Saturday', 'Sunday'],
      startTime: '08:00',
      endTime: '10:00',
    },
  },
]
