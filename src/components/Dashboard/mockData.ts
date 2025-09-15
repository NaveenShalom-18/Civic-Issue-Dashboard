export interface Issue {
  id: string;
  referenceId: string; // Unique reference number like CT-2024-0001
  title: string;
  description: string;
  category: 'pothole' | 'streetlight' | 'trash' | 'graffiti' | 'water' | 'other';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'assigned' | 'in-progress' | 'resolved' | 'closed';
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  reportedBy: {
    name: string;
    email: string;
    phone?: string;
  };
  department?: string; // Department assigned by municipal admin (null when first reported)
  createdAt: Date;
  updatedAt: Date;
  imageUrl?: string;
  voiceRecordingUrl?: string; // URL to voice recording
  estimatedResolution?: Date;
  assignedAt?: Date; // When issue was assigned to department
  assignedBy?: string; // Admin who assigned the issue
}

export const mockIssues: Issue[] = [
  {
    id: '1',
    referenceId: 'CT-2024-0001',
    title: 'Large Pothole on Main Street',
    description: 'Deep pothole causing vehicle damage near the intersection with Oak Avenue',
    category: 'pothole',
    priority: 'high',
    status: 'in-progress',
    location: {
      lat: 40.7128,
      lng: -74.0060,
      address: '123 Main Street, Downtown'
    },
    reportedBy: {
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '(555) 123-4567'
    },
    department: 'Public Works',
    createdAt: new Date('2024-01-15T08:30:00'),
    updatedAt: new Date('2024-01-16T14:20:00'),
    assignedAt: new Date('2024-01-15T09:00:00'),
    assignedBy: 'Admin',
    estimatedResolution: new Date('2024-01-20T17:00:00'),
    imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400'
  },
  {
    id: '2',
    referenceId: 'CT-2024-0002',
    title: 'Broken Streetlight',
    description: 'Streetlight has been out for 3 days, creating safety hazard',
    category: 'streetlight',
    priority: 'medium',
    status: 'assigned',
    location: {
      lat: 40.7589,
      lng: -73.9851,
      address: '456 Elm Street, Midtown'
    },
    reportedBy: {
      name: 'Robert Chen',
      email: 'r.chen@email.com'
    },
    department: 'Public Works',
    createdAt: new Date('2024-01-14T19:45:00'),
    updatedAt: new Date('2024-01-14T19:45:00'),
    assignedAt: new Date('2024-01-14T20:00:00'),
    assignedBy: 'Admin',
    imageUrl: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400'
  },
  {
    id: '3',
    referenceId: 'CT-2024-0003',
    title: 'Overflowing Trash Bin',
    description: 'Public trash bin overflowing with waste scattered around',
    category: 'trash',
    priority: 'medium',
    status: 'resolved',
    location: {
      lat: 40.7505,
      lng: -73.9934,
      address: 'Central Park, Near 72nd Street Entrance'
    },
    reportedBy: {
      name: 'Maria Lopez',
      email: 'maria.lopez@email.com',
      phone: '(555) 987-6543'
    },
    department: 'Sanitation',
    createdAt: new Date('2024-01-12T11:20:00'),
    updatedAt: new Date('2024-01-13T09:15:00'),
    assignedAt: new Date('2024-01-12T12:00:00'),
    assignedBy: 'Admin',
    imageUrl: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400'
  },
  {
    id: '4',
    referenceId: 'CT-2024-0004',
    title: 'Graffiti on Public Building',
    description: 'Offensive graffiti on the side of the community center',
    category: 'graffiti',
    priority: 'low',
    status: 'pending',
    location: {
      lat: 40.7282,
      lng: -73.9942,
      address: '789 Community Drive, East Side'
    },
    reportedBy: {
      name: 'David Park',
      email: 'david.park@email.com'
    },
    createdAt: new Date('2024-01-17T16:30:00'),
    updatedAt: new Date('2024-01-17T16:30:00'),
    imageUrl: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400',
    voiceRecordingUrl: 'demo-voice-recording-1.mp3'
  },
  {
    id: '5',
    referenceId: 'CT-2024-0005',
    title: 'Water Main Leak',
    description: 'Large water leak flooding the sidewalk and street',
    category: 'water',
    priority: 'urgent',
    status: 'in-progress',
    location: {
      lat: 40.7614,
      lng: -73.9776,
      address: '321 Water Street, Upper East Side'
    },
    reportedBy: {
      name: 'Jennifer Adams',
      email: 'j.adams@email.com',
      phone: '(555) 456-7890'
    },
    department: 'Water & Utilities',
    createdAt: new Date('2024-01-16T06:15:00'),
    updatedAt: new Date('2024-01-16T07:30:00'),
    assignedAt: new Date('2024-01-16T06:30:00'),
    assignedBy: 'Admin',
    estimatedResolution: new Date('2024-01-17T12:00:00'),
    imageUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400'
  },
  {
    id: '6',
    referenceId: 'CT-2024-0006',
    title: 'Damaged Sidewalk',
    description: 'Cracked and uneven sidewalk creating trip hazard',
    category: 'other',
    priority: 'medium',
    status: 'assigned',
    location: {
      lat: 40.7411,
      lng: -74.0024,
      address: '567 Broadway, Tribeca'
    },
    reportedBy: {
      name: 'Lisa Thompson',
      email: 'lisa.t@email.com'
    },
    department: 'Public Works',
    createdAt: new Date('2024-01-15T14:20:00'),
    updatedAt: new Date('2024-01-15T14:20:00'),
    assignedAt: new Date('2024-01-15T15:00:00'),
    assignedBy: 'Admin'
  },
  {
    id: '7',
    referenceId: 'CT-2024-0007',
    title: 'Broken Traffic Light',
    description: 'Traffic light stuck on red, causing significant traffic delays',
    category: 'other',
    priority: 'high',
    status: 'in-progress',
    location: {
      lat: 40.7505,
      lng: -73.9934,
      address: '42nd Street & Broadway, Times Square'
    },
    reportedBy: {
      name: 'Michael Brown',
      email: 'michael.b@email.com',
      phone: '(555) 789-0123'
    },
    department: 'Transportation',
    createdAt: new Date('2024-01-16T07:45:00'),
    updatedAt: new Date('2024-01-16T08:30:00'),
    assignedAt: new Date('2024-01-16T08:00:00'),
    assignedBy: 'Admin',
    estimatedResolution: new Date('2024-01-17T15:00:00')
  },
  {
    id: '8',
    referenceId: 'CT-2024-0008',
    title: 'Suspicious Activity in Park',
    description: 'Reports of vandalism and suspicious behavior in Washington Square Park',
    category: 'other',
    priority: 'medium',
    status: 'assigned',
    location: {
      lat: 40.7308,
      lng: -73.9973,
      address: 'Washington Square Park, Greenwich Village'
    },
    reportedBy: {
      name: 'Emily Davis',
      email: 'emily.davis@email.com'
    },
    department: 'Parks & Recreation',
    createdAt: new Date('2024-01-15T20:15:00'),
    updatedAt: new Date('2024-01-15T20:15:00'),
    assignedAt: new Date('2024-01-15T21:00:00'),
    assignedBy: 'Admin'
  },
  {
    id: '9',
    referenceId: 'CT-2024-0009',
    title: 'Overflowing Dumpster',
    description: 'Commercial dumpster overflowing onto sidewalk, attracting pests',
    category: 'trash',
    priority: 'medium',
    status: 'assigned',
    location: {
      lat: 40.7589,
      lng: -73.9851,
      address: '123 Restaurant Row, Theater District'
    },
    reportedBy: {
      name: 'Tony Ricci',
      email: 'tony.ricci@email.com',
      phone: '(555) 234-5678'
    },
    department: 'Sanitation',
    createdAt: new Date('2024-01-16T11:30:00'),
    updatedAt: new Date('2024-01-16T11:30:00'),
    assignedAt: new Date('2024-01-16T12:00:00'),
    assignedBy: 'Admin',
    imageUrl: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400'
  },
  {
    id: '10',
    referenceId: 'CT-2024-0010',
    title: 'Broken Playground Equipment',
    description: 'Swing set has broken chains, safety hazard for children',
    category: 'other',
    priority: 'high',
    status: 'in-progress',
    location: {
      lat: 40.7829,
      lng: -73.9654,
      address: 'Marcus Garvey Park, East Harlem'
    },
    reportedBy: {
      name: 'Carmen Rodriguez',
      email: 'carmen.r@email.com',
      phone: '(555) 345-6789'
    },
    department: 'Parks & Recreation',
    createdAt: new Date('2024-01-14T16:45:00'),
    updatedAt: new Date('2024-01-15T09:20:00'),
    assignedAt: new Date('2024-01-14T17:00:00'),
    assignedBy: 'Admin',
    estimatedResolution: new Date('2024-01-19T14:00:00'),
    imageUrl: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400'
  },
  {
    id: '11',
    referenceId: 'CT-2024-0011',
    title: 'Water Pressure Issues',
    description: 'Low water pressure affecting entire block',
    category: 'water',
    priority: 'medium',
    status: 'assigned',
    location: {
      lat: 40.7282,
      lng: -73.9942,
      address: '456 Residential Street, Lower East Side'
    },
    reportedBy: {
      name: 'Ahmed Hassan',
      email: 'ahmed.hassan@email.com'
    },
    department: 'Water & Utilities',
    createdAt: new Date('2024-01-15T13:15:00'),
    updatedAt: new Date('2024-01-15T13:15:00'),
    assignedAt: new Date('2024-01-15T14:00:00'),
    assignedBy: 'Admin'
  },
  {
    id: '12',
    referenceId: 'CT-2024-0012',
    title: 'Blocked Storm Drain',
    description: 'Storm drain blocked causing street flooding during rain',
    category: 'water',
    priority: 'high',
    status: 'assigned',
    location: {
      lat: 40.7411,
      lng: -74.0024,
      address: '789 Downtown Avenue, Financial District'
    },
    reportedBy: {
      name: 'Jessica Kim',
      email: 'jessica.kim@email.com',
      phone: '(555) 456-7890'
    },
    department: 'Public Works',
    createdAt: new Date('2024-01-16T10:00:00'),
    updatedAt: new Date('2024-01-16T10:00:00'),
    assignedAt: new Date('2024-01-16T10:15:00'),
    assignedBy: 'Admin'
  },
  // New pending issues awaiting assignment
  {
    id: '13',
    referenceId: 'CT-2024-0013',
    title: 'Broken Fire Hydrant',
    description: 'Fire hydrant is leaking and water pressure seems low',
    category: 'water',
    priority: 'high',
    status: 'pending',
    location: {
      lat: 40.7380,
      lng: -73.9910,
      address: '234 Safety Avenue, Midtown'
    },
    reportedBy: {
      name: 'Mike Thompson',
      email: 'mike.t@email.com',
      phone: '(555) 901-2345'
    },
    createdAt: new Date('2024-01-17T14:30:00'),
    updatedAt: new Date('2024-01-17T14:30:00'),
    imageUrl: 'https://images.unsplash.com/photo-1551273163-6c77c5b8b33b?w=400',
    voiceRecordingUrl: 'demo-voice-recording-2.mp3'
  },
  {
    id: '14',
    referenceId: 'CT-2024-0014',
    title: 'Fallen Tree Branch Blocking Road',
    description: 'Large tree branch fell during storm, blocking half the road',
    category: 'other',
    priority: 'urgent',
    status: 'pending',
    location: {
      lat: 40.7450,
      lng: -73.9800,
      address: '567 Tree Lane, Central Park East'
    },
    reportedBy: {
      name: 'Anna Williams',
      email: 'anna.w@email.com'
    },
    createdAt: new Date('2024-01-17T16:45:00'),
    updatedAt: new Date('2024-01-17T16:45:00'),
    imageUrl: 'https://images.unsplash.com/photo-1544717342-6b24338a3c44?w=400'
  },
  {
    id: '15',
    referenceId: 'CT-2024-0015',
    title: 'Missing Street Sign',
    description: 'Stop sign was knocked down by vehicle, creating dangerous intersection',
    category: 'other',
    priority: 'high',
    status: 'pending',
    location: {
      lat: 40.7320,
      lng: -73.9880,
      address: 'Oak Street & Pine Avenue, Greenwich Village'
    },
    reportedBy: {
      name: 'Carlos Rivera',
      email: 'carlos.r@email.com',
      phone: '(555) 678-9012'
    },
    createdAt: new Date('2024-01-17T12:15:00'),
    updatedAt: new Date('2024-01-17T12:15:00'),
    voiceRecordingUrl: 'demo-voice-recording-3.mp3'
  }
];

export const departments = [
  'Public Works',
  'Sanitation', 
  'Water & Utilities',
  'Parks & Recreation',
  'Transportation',
  'Code Enforcement'
];

export const categoryIcons = {
  pothole: '🕳️',
  streetlight: '💡',
  trash: '🗑️',
  graffiti: '🎨',
  water: '💧',
  other: '⚠️'
};

export const priorityColors = {
  low: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-orange-100 text-orange-800',
  urgent: 'bg-red-100 text-red-800'
};

export const statusColors = {
  pending: 'bg-orange-100 text-orange-800',
  assigned: 'bg-blue-100 text-blue-800',
  'in-progress': 'bg-purple-100 text-purple-800',
  resolved: 'bg-green-100 text-green-800',
  closed: 'bg-gray-100 text-gray-800'
};