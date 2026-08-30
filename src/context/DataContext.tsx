import React, { createContext, useContext, useState, ReactNode } from 'react';
import { mockUsers, mockAttendance, mockLeaves, mockPayroll, mockNotifications } from '../mock/db';
import { User, AttendanceRecord, LeaveRequest, PayrollRecord, Notification } from '../types';

interface DataContextType {
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  attendance: AttendanceRecord[];
  setAttendance: React.Dispatch<React.SetStateAction<AttendanceRecord[]>>;
  leaves: LeaveRequest[];
  setLeaves: React.Dispatch<React.SetStateAction<LeaveRequest[]>>;
  payroll: PayrollRecord[];
  setPayroll: React.Dispatch<React.SetStateAction<PayrollRecord[]>>;
  notifications: Notification[];
  setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(mockAttendance);
  const [leaves, setLeaves] = useState<LeaveRequest[]>(mockLeaves);
  const [payroll, setPayroll] = useState<PayrollRecord[]>(mockPayroll);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

  return (
    <DataContext.Provider value={{
      users, setUsers,
      attendance, setAttendance,
      leaves, setLeaves,
      payroll, setPayroll,
      notifications, setNotifications
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
