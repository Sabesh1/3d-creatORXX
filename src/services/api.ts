import { mockUsers, mockAttendance, mockLeaves, mockPayroll, mockNotifications } from '../mock/db';
import { User, LeaveRequest, AttendanceRecord } from '../types';

export const api = {
  login: async (email: string) => {
    return new Promise<User>((resolve, reject) => {
      setTimeout(() => {
        const user = mockUsers.find(u => u.email === email);
        if (user) resolve(user);
        else reject(new Error('User not found'));
      }, 500);
    });
  },
  
  getEmployees: async () => {
    return Promise.resolve([...mockUsers]);
  },
  
  getEmployeeAttendance: async (userId: string) => {
    return Promise.resolve(mockAttendance.filter(a => a.userId === userId));
  },
  
  getAllAttendance: async () => {
    return Promise.resolve([...mockAttendance]);
  },
  
  getEmployeeLeaves: async (userId: string) => {
    return Promise.resolve(mockLeaves.filter(l => l.userId === userId));
  },
  
  getAllLeaves: async () => {
    return Promise.resolve([...mockLeaves]);
  },
  
  applyLeave: async (leave: Omit<LeaveRequest, 'id' | 'status' | 'submittedAt'>) => {
    const newLeave: LeaveRequest = {
      ...leave,
      id: `LR-${Date.now()}`,
      status: 'Pending',
      submittedAt: new Date().toISOString()
    };
    mockLeaves.push(newLeave);
    return Promise.resolve(newLeave);
  }
};
