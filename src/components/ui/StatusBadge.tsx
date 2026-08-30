import React from 'react';

type StatusType = 'Present' | 'Absent' | 'Half-day' | 'Leave' | 'Pending' | 'Approved' | 'Rejected' | 'Active' | 'Resigned' | 'On Leave';

export const StatusBadge = ({ status }: { status: StatusType }) => {
  const getColors = () => {
    switch (status) {
      case 'Present':
      case 'Approved':
      case 'Active':
        return 'bg-green-100 text-green-800';
      case 'Absent':
      case 'Rejected':
      case 'Resigned':
        return 'bg-red-100 text-red-800';
      case 'Half-day':
        return 'bg-orange-100 text-orange-800';
      case 'Leave':
      case 'On Leave':
        return 'bg-blue-100 text-blue-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getColors()}`}>
      {status}
    </span>
  );
};
