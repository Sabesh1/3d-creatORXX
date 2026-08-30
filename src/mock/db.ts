import { User, AttendanceRecord, LeaveRequest, PayrollRecord, Notification } from '../types';
import { subDays, format, startOfMonth } from 'date-fns';

const today = new Date();

export const mockUsers: User[] = [
  {
    id: 'EMP-001',
    firstName: 'Alice',
    lastName: 'Admin',
    email: 'admin@dayflow.com',
    role: 'Admin',
    department: 'Human Resources',
    position: 'HR Manager',
    joiningDate: '2020-01-15',
    status: 'Active',
    phone: '+1 234 567 8900',
    address: '123 HR Street, Business City',
    avatar: 'https://i.pravatar.cc/150?u=admin@dayflow.com'
  },
  {
    id: 'EMP-002',
    firstName: 'Bob',
    lastName: 'Smith',
    email: 'employee@dayflow.com',
    role: 'Employee',
    department: 'Engineering',
    position: 'Frontend Developer',
    joiningDate: '2022-03-10',
    status: 'Active',
    phone: '+1 234 567 8901',
    address: '456 Dev Lane, Tech Park',
    avatar: 'https://i.pravatar.cc/150?u=employee@dayflow.com'
  },
  {
    id: 'EMP-003',
    firstName: 'Charlie',
    lastName: 'Davis',
    email: 'charlie@dayflow.com',
    role: 'Employee',
    department: 'Finance',
    position: 'Accountant',
    joiningDate: '2021-06-20',
    status: 'Active',
  },
  {
    id: 'EMP-004',
    firstName: 'Diana',
    lastName: 'Prince',
    email: 'diana@dayflow.com',
    role: 'Employee',
    department: 'Marketing',
    position: 'Marketing Specialist',
    joiningDate: '2023-01-05',
    status: 'On Leave',
  }
];

export const mockAttendance: AttendanceRecord[] = [
  {
    id: 'ATT-1',
    userId: 'EMP-002',
    date: format(today, 'yyyy-MM-dd'),
    checkIn: new Date(today.setHours(9, 0, 0, 0)).toISOString(),
    checkOut: null,
    status: 'Present'
  },
  {
    id: 'ATT-2',
    userId: 'EMP-002',
    date: format(subDays(today, 1), 'yyyy-MM-dd'),
    checkIn: new Date(subDays(today, 1).setHours(8, 55, 0, 0)).toISOString(),
    checkOut: new Date(subDays(today, 1).setHours(17, 5, 0, 0)).toISOString(),
    status: 'Present'
  }
];

export const mockLeaves: LeaveRequest[] = [
  {
    id: 'LR-1',
    userId: 'EMP-004',
    type: 'Sick',
    startDate: format(today, 'yyyy-MM-dd'),
    endDate: format(today, 'yyyy-MM-dd'),
    days: 1,
    reason: 'Feeling unwell',
    status: 'Approved',
    submittedAt: format(subDays(today, 1), 'yyyy-MM-dd')
  },
  {
    id: 'LR-2',
    userId: 'EMP-002',
    type: 'Paid',
    startDate: format(today, 'yyyy-MM-dd'),
    endDate: format(today, 'yyyy-MM-dd'),
    days: 2,
    reason: 'Family event',
    status: 'Pending',
    submittedAt: format(today, 'yyyy-MM-dd')
  }
];

export const mockPayroll: PayrollRecord[] = [
  {
    id: 'PR-1',
    userId: 'EMP-002',
    month: format(startOfMonth(today), 'yyyy-MM'),
    basicSalary: 5000,
    allowances: 1000,
    deductions: 500,
    netSalary: 5500,
    status: 'Paid',
    paymentDate: format(today, 'yyyy-MM-dd')
  }
];

export const mockNotifications: Notification[] = [
  {
    id: 'NOT-1',
    userId: 'EMP-002',
    title: 'Welcome to Dayflow',
    description: 'Your account has been created successfully.',
    date: new Date().toISOString(),
    read: false,
    type: 'system'
  }
];
