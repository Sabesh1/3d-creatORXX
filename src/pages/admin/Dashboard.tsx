import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useData } from '../../context/DataContext';
import { Users, UserCheck, CalendarOff, FileText } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format, subDays } from 'date-fns';

export const AdminDashboard = () => {
  const { users, attendance, leaves } = useData();

  const totalEmployees = users.length;
  const todayStr = format(new Date(), 'yyyy-MM-dd');
  const presentToday = attendance.filter(a => a.date === todayStr && a.checkIn).length;
  const onLeaveToday = leaves.filter(l => l.startDate <= todayStr && l.endDate >= todayStr && l.status === 'Approved').length;
  const pendingLeaves = leaves.filter(l => l.status === 'Pending').length;

  const chartData = Array.from({ length: 7 }).map((_, i) => {
    const d = format(subDays(new Date(), 6 - i), 'MMM dd');
    return {
      name: d,
      present: Math.floor(Math.random() * 5) + 10,
      absent: Math.floor(Math.random() * 3)
    };
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Good morning, HR Manager</h1>
        <p className="text-sm text-gray-500 mt-1">Here's the overview of your organization today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
              <Users size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Total Employees</p>
              <h3 className="text-2xl font-bold text-gray-900">{totalEmployees}</h3>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-lg">
              <UserCheck size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Present Today</p>
              <h3 className="text-2xl font-bold text-gray-900">{presentToday}</h3>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
              <CalendarOff size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">On Leave</p>
              <h3 className="text-2xl font-bold text-gray-900">{onLeaveToday}</h3>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 bg-yellow-100 text-yellow-600 rounded-lg">
              <FileText size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Pending Approvals</p>
              <h3 className="text-2xl font-bold text-gray-900">{pendingLeaves}</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Attendance Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorPresent" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="present" stroke="#3b82f6" fillOpacity={1} fill="url(#colorPresent)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pending Leaves</CardTitle>
          </CardHeader>
          <CardContent className="px-0">
            <div className="divide-y">
              {leaves.filter(l => l.status === 'Pending').slice(0, 5).map(leave => {
                const user = users.find(u => u.id === leave.userId);
                return (
                  <div key={leave.id} className="p-4 flex items-center justify-between">
                    <div>
                      <p className="font-medium text-sm text-gray-900">{user?.name}</p>
                      <p className="text-xs text-gray-500">{leave.type} • {leave.days} Day(s)</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="text-xs px-2 py-1 bg-green-50 text-green-600 rounded hover:bg-green-100">Approve</button>
                      <button className="text-xs px-2 py-1 bg-red-50 text-red-600 rounded hover:bg-red-100">Reject</button>
                    </div>
                  </div>
                );
              })}
              {pendingLeaves === 0 && (
                <div className="p-6 text-center text-sm text-gray-500">No pending requests</div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="animate-slide-up">
        <CardHeader>
          <CardTitle>Recent Activity / Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {[
                  { id: 'ORD-001', customer: 'Alice Johnson', product: 'Pro Plan (Yearly)', amount: '$299.00', status: 'Completed' },
                  { id: 'ORD-002', customer: 'Bob Smith', product: 'Basic Plan (Monthly)', amount: '$29.00', status: 'Processing' },
                  { id: 'ORD-003', customer: 'Charlie Brown', product: 'Enterprise Setup', amount: '$1,500.00', status: 'Completed' },
                  { id: 'ORD-004', customer: 'Diana Prince', product: 'Pro Plan (Monthly)', amount: '$49.00', status: 'Failed' },
                  { id: 'ORD-005', customer: 'Evan Wright', product: 'Add-on: Extra Storage', amount: '$15.00', status: 'Completed' },
                ].map((order, i) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-8 w-8 flex-shrink-0">
                          <img className="h-8 w-8 rounded-full" src={`https://ui-avatars.com/api/?name=${order.customer}&background=random`} alt="" />
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">{order.customer}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{order.product}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">{order.amount}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                        ${order.status === 'Completed' ? 'bg-green-100 text-green-800' : 
                          order.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' : 
                          'bg-red-100 text-red-800'}`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
