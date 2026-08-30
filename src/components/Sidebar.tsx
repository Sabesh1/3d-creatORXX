import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Clock, 
  Calendar, 
  DollarSign, 
  BarChart2, 
  Bell, 
  Settings, 
  LogOut,
  Briefcase
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

import { X } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export const Sidebar = ({ isOpen, setIsOpen }: SidebarProps) => {
  const { user, logout } = useAuth();
  
  const adminLinks = [
    { name: 'Dashboard', to: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Employees', to: '/admin/employees', icon: Users },
    { name: 'Attendance', to: '/admin/attendance', icon: Clock },
    { name: 'Leave', to: '/admin/leave', icon: Calendar },
    { name: 'Payroll', to: '/admin/payroll', icon: DollarSign },
    { name: 'Reports', to: '/admin/reports', icon: BarChart2 },
  ];

  const employeeLinks = [
    { name: 'Dashboard', to: '/employee/dashboard', icon: LayoutDashboard },
    { name: 'Profile', to: '/employee/profile', icon: Users },
    { name: 'Attendance', to: '/employee/attendance', icon: Clock },
    { name: 'Leave', to: '/employee/leave', icon: Calendar },
    { name: 'Payroll', to: '/employee/payroll', icon: DollarSign },
  ];

  const commonLinks = [
    { name: 'Notifications', to: `/${user?.role === 'Admin' ? 'admin' : 'employee'}/notifications`, icon: Bell },
    { name: 'Settings', to: '/settings', icon: Settings },
  ];

  const links = user?.role === 'Admin' ? adminLinks : employeeLinks;

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-gray-900/50 backdrop-blur-sm transition-opacity md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      {/* Sidebar container */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white border-r h-full flex flex-col justify-between transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div>
          <div className="h-16 flex items-center justify-between px-6 border-b text-blue-600 font-bold text-xl">
            <div className="flex items-center gap-2">
              <Briefcase size={24} />
              <span>Dayflow</span>
            </div>
            <button 
              className="md:hidden text-gray-500 hover:text-gray-700"
              onClick={() => setIsOpen(false)}
            >
              <X size={20} />
            </button>
          </div>
          <nav className="p-4 space-y-1 overflow-y-auto">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive 
                      ? 'bg-blue-50 text-blue-700' 
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                  }`
                }
              >
                <link.icon size={18} />
                {link.name}
              </NavLink>
            ))}
            <div className="my-4 border-t pt-4">
              {commonLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive 
                        ? 'bg-blue-50 text-blue-700' 
                        : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                    }`
                  }
                >
                  <link.icon size={18} />
                  {link.name}
                </NavLink>
              ))}
            </div>
          </nav>
        </div>
        <div className="p-4 border-t">
          <button
            onClick={() => {
              setIsOpen(false);
              logout();
            }}
            className="flex w-full items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>
    </>
  );
};
