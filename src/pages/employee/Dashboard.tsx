import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { format } from 'date-fns';
import { Clock, Calendar, DollarSign, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

export const EmployeeDashboard = () => {
  const { user } = useAuth();
  const { attendance, leaves, payroll } = useData();
  
  const today = format(new Date(), 'yyyy-MM-dd');
  const todaysAttendance = attendance.find(a => a.userId === user?.id && a.date === today);
  const myLeaves = leaves.filter(l => l.userId === user?.id);
  const myPayroll = payroll.filter(p => p.userId === user?.id);

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Good morning, {user?.name.split(' ')[0]}</h1>
        <p className="text-sm text-gray-500 mt-1">Here's what's happening with your workday.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Time</p>
              <h3 className="text-xl font-bold text-gray-900">{format(currentTime, 'hh:mm a')}</h3>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-lg">
              <Calendar size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Leave Balance</p>
              <h3 className="text-xl font-bold text-gray-900">12 Days</h3>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-yellow-100 text-yellow-600 rounded-lg">
              <DollarSign size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Last Pay</p>
              <h3 className="text-xl font-bold text-gray-900">${myPayroll[0]?.netSalary || 0}</h3>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
              <Activity size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Status</p>
              <h3 className="text-xl font-bold text-gray-900">
                {todaysAttendance ? todaysAttendance.status : 'Not Checked In'}
              </h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Today's Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center py-4">
              <div>
                <p className="text-sm text-gray-500">Check In</p>
                <p className="font-semibold text-lg">
                  {todaysAttendance?.checkIn ? format(new Date(todaysAttendance.checkIn), 'hh:mm a') : '--:--'}
                </p>
              </div>
              <div className="h-10 w-px bg-gray-200"></div>
              <div>
                <p className="text-sm text-gray-500">Check Out</p>
                <p className="font-semibold text-lg">
                  {todaysAttendance?.checkOut ? format(new Date(todaysAttendance.checkOut), 'hh:mm a') : '--:--'}
                </p>
              </div>
              <div className="h-10 w-px bg-gray-200"></div>
              <div>
                <button 
                  className={`px-6 py-2 rounded-md font-medium text-white ${
                    !todaysAttendance 
                      ? 'bg-blue-600 hover:bg-blue-700' 
                      : !todaysAttendance.checkOut 
                        ? 'bg-orange-500 hover:bg-orange-600'
                        : 'bg-gray-400 cursor-not-allowed'
                  }`}
                >
                  {!todaysAttendance ? 'Check In' : !todaysAttendance.checkOut ? 'Check Out' : 'Done'}
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link to="/employee/profile" className="block w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-md text-sm font-medium text-gray-700 transition">View Profile</Link>
            <Link to="/employee/leave" className="block w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-md text-sm font-medium text-gray-700 transition">Apply Leave</Link>
            <Link to="/employee/payroll" className="block w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-md text-sm font-medium text-gray-700 transition">View Payslip</Link>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Leave Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Days</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {myLeaves.length > 0 ? (
                  myLeaves.map(leave => (
                    <tr key={leave.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{leave.type}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {leave.startDate} to {leave.endDate}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{leave.days}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <StatusBadge status={leave.status} />
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-4 text-center text-sm text-gray-500">No leave requests found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
