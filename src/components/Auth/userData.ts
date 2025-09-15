export interface User {
  id: string;
  employeeId: string;
  password: string;
  name: string;
  email: string;
  role: 'admin' | 'staff';
  department: string;
  permissions: string[];
  avatar?: string;
}

export interface Department {
  id: string;
  name: string;
  staffId: string;
  icon: string;
  issueCount: number;
  description: string;
}

export const departments: Department[] = [
  {
    id: 'public_works',
    name: 'Public Works',
    staffId: 'PW-001',
    icon: '🔧',
    issueCount: 8,
    description: 'Roads, sidewalks, and infrastructure maintenance'
  },
  {
    id: 'sanitation',
    name: 'Sanitation',
    staffId: 'SAN-001',
    icon: '🗑️',
    issueCount: 5,
    description: 'Waste management and cleanliness'
  },
  {
    id: 'water_utilities',
    name: 'Water & Utilities',
    staffId: 'WU-001',
    icon: '💧',
    issueCount: 3,
    description: 'Water supply and utility services'
  },
  {
    id: 'parks_recreation',
    name: 'Parks & Recreation',
    staffId: 'PR-001',
    icon: '🌳',
    issueCount: 4,
    description: 'Parks, green spaces, and recreational facilities'
  },
  {
    id: 'transportation',
    name: 'Transportation',
    staffId: 'TR-001',
    icon: '🚦',
    issueCount: 2,
    description: 'Traffic management and public transport'
  },
  {
    id: 'safety_security',
    name: 'Safety & Security',
    staffId: 'SS-001',
    icon: '🛡️',
    issueCount: 1,
    description: 'Public safety and security concerns'
  }
];

export const users: User[] = [
  // Main Administrator
  {
    id: 'admin-1',
    employeeId: 'ADMIN-001',
    password: 'admin123',
    name: 'Vetrimaaran Kumar',
    email: 'vetrimaaran@municipality.gov',
    role: 'admin',
    department: 'Administration',
    permissions: [
      'view_all_issues',
      'manage_all_issues',
      'view_analytics',
      'manage_departments',
      'manage_users',
      'system_settings',
      'notifications',
      'data_export'
    ]
  },
  
  // Department Staff
  {
    id: 'staff-1',
    employeeId: 'PW-001',
    password: 'staff123',
    name: 'Rajesh Patel',
    email: 'rajesh.patel@municipality.gov',
    role: 'staff',
    department: 'Public Works',
    permissions: [
      'view_department_issues',
      'manage_department_issues',
      'view_department_analytics',
      'notifications'
    ]
  },
  {
    id: 'staff-2',
    employeeId: 'SAN-001',
    password: 'staff123',
    name: 'Priya Sharma',
    email: 'priya.sharma@municipality.gov',
    role: 'staff',
    department: 'Sanitation',
    permissions: [
      'view_department_issues',
      'manage_department_issues',
      'view_department_analytics',
      'notifications'
    ]
  },
  {
    id: 'staff-3',
    employeeId: 'WU-001',
    password: 'staff123',
    name: 'Arun Singh',
    email: 'arun.singh@municipality.gov',
    role: 'staff',
    department: 'Water & Utilities',
    permissions: [
      'view_department_issues',
      'manage_department_issues',
      'view_department_analytics',
      'notifications'
    ]
  },
  {
    id: 'staff-4',
    employeeId: 'PR-001',
    password: 'staff123',
    name: 'Meera Joshi',
    email: 'meera.joshi@municipality.gov',
    role: 'staff',
    department: 'Parks & Recreation',
    permissions: [
      'view_department_issues',
      'manage_department_issues',
      'view_department_analytics',
      'notifications'
    ]
  },
  {
    id: 'staff-5',
    employeeId: 'TR-001',
    password: 'staff123',
    name: 'Kumar Reddy',
    email: 'kumar.reddy@municipality.gov',
    role: 'staff',
    department: 'Transportation',
    permissions: [
      'view_department_issues',
      'manage_department_issues',
      'view_department_analytics',
      'notifications'
    ]
  },
  {
    id: 'staff-6',
    employeeId: 'SS-001',
    password: 'staff123',
    name: 'Anita Verma',
    email: 'anita.verma@municipality.gov',
    role: 'staff',
    department: 'Safety & Security',
    permissions: [
      'view_department_issues',
      'manage_department_issues',
      'view_department_analytics',
      'notifications'
    ]
  }
];

// Helper function to get department by staff ID
export const getDepartmentByStaffId = (staffId: string): Department | undefined => {
  return departments.find(dept => dept.staffId === staffId);
};

// Helper function to get user permissions
export const hasPermission = (user: User, permission: string): boolean => {
  return user.permissions.includes(permission);
};

// Helper function to filter issues by user department
export const canAccessIssue = (user: User, issueDepartment: string): boolean => {
  if (user.role === 'admin') return true;
  return user.department === issueDepartment;
};