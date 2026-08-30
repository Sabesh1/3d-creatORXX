export type Role = 'Admin' | 'Employee';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: Role;
  avatar?: string;
  department: string;
  position: string;
  joiningDate: string;
  status: 'Active' | 'On Leave' | 'Resigned';
  phone?: string;
  address?: string;
}

export interface AttendanceRecord {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  checkIn: string | null; // ISO string
  checkOut: string | null; // ISO string
  status: 'Present' | 'Absent' | 'Half-day' | 'Leave';
}

export interface LeaveRequest {
  id: string;
  userId: string;
  type: 'Paid' | 'Sick' | 'Unpaid';
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  submittedAt: string;
  rejectionReason?: string;
}

export interface PayrollRecord {
  id: string;
  userId: string;
  month: string; // e.g., '2026-08'
  basicSalary: number;
  allowances: number;
  deductions: number;
  netSalary: number;
  status: 'Paid' | 'Pending';
  paymentDate: string | null;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  description: string;
  date: string;
  read: boolean;
  type: 'leave' | 'attendance' | 'payroll' | 'system';
}
