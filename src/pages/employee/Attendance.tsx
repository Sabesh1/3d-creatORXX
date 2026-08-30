import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { format, subDays, startOfWeek, addDays, isSameDay } from 'date-fns';
import { Clock, Calendar as CalendarIcon, CheckCircle, XCircle } from 'lucide-react';

export const EmployeeAttendance = () => {
  const { user } = useAuth();
  const { attendance, setAttendance } = useData();
  const [isCheckedIn, setIsCheckedIn] = useState(false);

  const today = new Date();
  const todayStr = format(today, 'yyyy-MM-dd');
  const myAttendance = attendance.filter(a => a.userId === user?.id).sort((a, b) => b.date.localeCompare(a.date));
  const todaysRecord = myAttendance.find(a => a.date === todayStr);

  const handleCheckIn = () => {
    const newRecord = {
      id: `ATT-${Date.now()}`,
      userId: user?.id || '',
      date: todayStr,
      checkIn: new Date().toISOString(),
      checkOut: null,
      status: 'Present' as const
    };
    setAttendance([newRecord, ...attendance]);
    setIsCheckedIn(true);
  };

  const handleCheckOut = () => {
    setAttendance(attendance.map(a => 
      (a.id === todaysRecord?.id) ? { ...a, checkOut: new Date().toISOString() } : a
    ));
    setIsCheckedIn(false);
  };

  const weekStart = startOfWeek(today, { weekStartsOn: 1 });
  const weekDays = Array.from({ length: 5 }).map((_, i) => addDays(weekStart, i));

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Attendance</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your daily check-ins and view attendance history.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Today's Status</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center py-8">
            <div className={`w-32 h-32 rounded-full flex items-center justify-center border-4 ${
              !todaysRecord ? 'border-gray-200 text-gray-400' : 
              !todaysRecord.checkOut ? 'border-green-500 text-green-500' : 'border-blue-500 text-blue-500'
            }`}>
              <Clock size={48} />
            </div>
            <p className="mt-4 font-medium text-lg">
              {!todaysRecord ? 'Not Checked In' : !todaysRecord.checkOut ? 'Currently Working' : 'Shift Completed'}
            </p>
            <div className="mt-6 flex gap-4 w-full">
              {!todaysRecord ? (
                <button 
                  onClick={handleCheckIn}
                  className="w-full py-2 px-4 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
                >
                  Check In
                </button>
              ) : !todaysRecord.checkOut ? (
                <button 
                  onClick={handleCheckOut}
                  className="w-full py-2 px-4 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
                >
                  Check Out
                </button>
              ) : (
                <button disabled className="w-full py-2 px-4 bg-gray-300 text-gray-500 rounded-md cursor-not-allowed">
                  Completed
                </button>
              )}
            </div>
            <div className="mt-4 w-full text-sm text-gray-600 space-y-2">
              <div className="flex justify-between border-b pb-2">
                <span>Check In</span>
                <span className="font-medium">{todaysRecord?.checkIn ? format(new Date(todaysRecord.checkIn), 'hh:mm a') : '--:--'}</span>
              </div>
              <div className="flex justify-between">
                <span>Check Out</span>
                <span className="font-medium">{todaysRecord?.checkOut ? format(new Date(todaysRecord.checkOut), 'hh:mm a') : '--:--'}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>This Week</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-5 gap-2">
              {weekDays.map(day => {
                const isToday = isSameDay(day, today);
                const record = myAttendance.find(a => a.date === format(day, 'yyyy-MM-dd'));
                let statusColor = 'bg-gray-100 border-gray-200';
                if (record?.status === 'Present') statusColor = 'bg-green-50 border-green-200';
                if (record?.status === 'Absent') statusColor = 'bg-red-50 border-red-200';
                
                return (
                  <div key={day.toString()} className={`border rounded-lg p-3 text-center flex flex-col items-center justify-center min-h-[120px] ${statusColor} ${isToday ? 'ring-2 ring-blue-500' : ''}`}>
                    <p className="text-xs text-gray-500 uppercase font-semibold">{format(day, 'EEE')}</p>
                    <p className="text-xl font-bold text-gray-900 my-1">{format(day, 'd')}</p>
                    {record ? (
                      <CheckCircle size={20} className="text-green-500" />
                    ) : (day < today && !isToday) ? (
                      <XCircle size={20} className="text-red-500" />
                    ) : (
                      <span className="text-gray-300">-</span>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Attendance History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Check In</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Check Out</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Working Hours</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {myAttendance.map(record => {
                  let hours = '--';
                  if (record.checkIn && record.checkOut) {
                    const diffMs = new Date(record.checkOut).getTime() - new Date(record.checkIn).getTime();
                    const diffHrs = (diffMs / (1000 * 60 * 60)).toFixed(1);
                    hours = `${diffHrs}h`;
                  }
                  return (
                    <tr key={record.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {format(new Date(record.date), 'MMM dd, yyyy')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {record.checkIn ? format(new Date(record.checkIn), 'hh:mm a') : '--'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {record.checkOut ? format(new Date(record.checkOut), 'hh:mm a') : '--'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{hours}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <StatusBadge status={record.status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
