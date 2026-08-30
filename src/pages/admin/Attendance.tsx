import React, { useState } from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useData } from '../../context/DataContext';
import { format } from 'date-fns';
import { Search, Filter, Download } from 'lucide-react';
import { downloadCSV } from '../../utils/csv';

export const AdminAttendance = () => {
  const { attendance, users } = useData();
  const [dateFilter, setDateFilter] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAttendance = attendance.filter(a => {
    const user = users.find(u => u.id === a.userId);
    const matchesDate = a.date === dateFilter;
    const matchesSearch = user?.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          user?.department.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDate && matchesSearch;
  });

  const handleExport = () => {
    const exportData = filteredAttendance.map(record => {
      const user = users.find(u => u.id === record.userId);
      let hours = 0;
      if (record.checkIn && record.checkOut) {
        const diffMs = new Date(record.checkOut).getTime() - new Date(record.checkIn).getTime();
        hours = Math.round((diffMs / (1000 * 60 * 60)) * 10) / 10;
      }
      return {
        Date: record.date,
        Employee_ID: user?.id,
        Name: user?.name,
        Department: user?.department,
        Check_In: record.checkIn ? format(new Date(record.checkIn), 'HH:mm:ss') : 'N/A',
        Check_Out: record.checkOut ? format(new Date(record.checkOut), 'HH:mm:ss') : 'N/A',
        Hours_Worked: hours,
        Status: record.status
      };
    });
    downloadCSV(exportData, `Attendance_Report_${dateFilter}.csv`);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Attendance Monitoring</h1>
          <p className="text-sm text-gray-500 mt-1">Track employee check-ins across the organization.</p>
        </div>
        <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition">
          <Download size={18} />
          Export Report
        </button>
      </div>

      <Card>
        <CardContent className="p-4 border-b bg-gray-50 flex gap-4 flex-wrap md:flex-nowrap">
          <div className="relative flex-1 min-w-[200px]">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <input 
              type="text" 
              placeholder="Search by name or department..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div>
            <input 
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="block w-full px-3 py-2 border border-gray-300 rounded-md leading-5 bg-white sm:text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-md hover:bg-gray-50">
            <Filter size={18} />
            More Filters
          </button>
        </CardContent>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-white">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Check In</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Check Out</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Working Hours</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAttendance.length > 0 ? filteredAttendance.map(record => {
                const user = users.find(u => u.id === record.userId);
                let hours = '--';
                if (record.checkIn && record.checkOut) {
                  const diffMs = new Date(record.checkOut).getTime() - new Date(record.checkIn).getTime();
                  hours = `${(diffMs / (1000 * 60 * 60)).toFixed(1)}h`;
                }
                return (
                  <tr key={record.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img className="h-8 w-8 rounded-full mr-3" src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}`} alt="" />
                        <span className="text-sm font-medium text-gray-900">{user?.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user?.department}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {record.checkIn ? format(new Date(record.checkIn), 'hh:mm a') : '--'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {record.checkOut ? format(new Date(record.checkOut), 'hh:mm a') : '--'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{hours}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusBadge status={record.status} />
                    </td>
                  </tr>
                );
              }) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                    No attendance records found for {format(new Date(dateFilter), 'MMM dd, yyyy')}.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
