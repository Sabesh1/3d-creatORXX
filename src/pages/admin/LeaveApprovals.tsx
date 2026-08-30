import React from 'react';
import { Card, CardContent } from '../../components/ui/Card';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useData } from '../../context/DataContext';
import { format } from 'date-fns';
import { Check, X } from 'lucide-react';

export const AdminLeaveApprovals = () => {
  const { leaves, setLeaves, users } = useData();
  const pendingLeaves = leaves.filter(l => l.status === 'Pending').sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
  const historyLeaves = leaves.filter(l => l.status !== 'Pending').sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());

  const handleAction = (id: string, action: 'Approved' | 'Rejected') => {
    setLeaves(leaves.map(l => l.id === id ? { ...l, status: action } : l));
    // In a real app, we'd open a modal for a rejection reason
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Leave Approvals</h1>
        <p className="text-sm text-gray-500 mt-1">Review and manage employee leave requests.</p>
      </div>

      <div>
        <h2 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
          Pending Requests 
          <span className="bg-yellow-100 text-yellow-800 text-xs py-1 px-2 rounded-full">{pendingLeaves.length}</span>
        </h2>
        
        {pendingLeaves.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pendingLeaves.map(leave => {
              const user = users.find(u => u.id === leave.userId);
              return (
                <Card key={leave.id} className="border-l-4 border-l-yellow-400">
                  <CardContent className="p-5">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <img src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name}`} alt="" className="w-10 h-10 rounded-full" />
                        <div>
                          <p className="font-medium text-gray-900">{user?.name}</p>
                          <p className="text-xs text-gray-500">{user?.department}</p>
                        </div>
                      </div>
                      <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-medium">{leave.type}</span>
                    </div>
                    
                    <div className="bg-gray-50 p-3 rounded text-sm mb-4">
                      <div className="flex justify-between mb-1">
                        <span className="text-gray-500">Duration</span>
                        <span className="font-medium text-gray-900">{leave.days} Day(s)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Dates</span>
                        <span className="text-gray-900">{format(new Date(leave.startDate), 'MMM dd')} - {format(new Date(leave.endDate), 'MMM dd')}</span>
                      </div>
                    </div>
                    
                    <div className="mb-6">
                      <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Reason</p>
                      <p className="text-sm text-gray-700 italic">"{leave.reason}"</p>
                    </div>

                    <div className="flex gap-3">
                      <button 
                        onClick={() => handleAction(leave.id, 'Approved')}
                        className="flex-1 flex justify-center items-center gap-2 bg-green-50 text-green-700 hover:bg-green-100 py-2 rounded-md font-medium transition"
                      >
                        <Check size={18} /> Approve
                      </button>
                      <button 
                        onClick={() => handleAction(leave.id, 'Rejected')}
                        className="flex-1 flex justify-center items-center gap-2 bg-red-50 text-red-700 hover:bg-red-100 py-2 rounded-md font-medium transition"
                      >
                        <X size={18} /> Reject
                      </button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center text-gray-500">
              <Check className="mx-auto h-12 w-12 text-green-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900">All caught up!</h3>
              <p>There are no pending leave requests to review.</p>
            </CardContent>
          </Card>
        )}
      </div>

      <div>
        <h2 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h2>
        <Card>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Leave Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dates</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {historyLeaves.slice(0, 10).map(leave => {
                  const user = users.find(u => u.id === leave.userId);
                  return (
                    <tr key={leave.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{user?.name}</div>
                        <div className="text-sm text-gray-500">{user?.department}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{leave.type} ({leave.days}d)</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {format(new Date(leave.startDate), 'MMM dd')} - {format(new Date(leave.endDate), 'MMM dd')}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <StatusBadge status={leave.status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};
