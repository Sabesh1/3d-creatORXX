import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useAuth } from '../../context/AuthContext';
import { Mail, Phone, MapPin, Briefcase, Calendar, Building } from 'lucide-react';

export const EmployeeProfile = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
        <p className="text-sm text-gray-500 mt-1">View and manage your personal information.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-6">
          <Card>
            <CardContent className="p-6 flex flex-col items-center text-center">
              <img 
                src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&size=150`} 
                alt="Profile" 
                className="w-32 h-32 rounded-full border-4 border-white shadow-lg mb-4"
              />
              <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
              <p className="text-blue-600 font-medium">{user.position}</p>
              <div className="mt-4">
                <StatusBadge status={user.status} />
              </div>
              <div className="mt-6 w-full space-y-3 text-sm text-left">
                <div className="flex items-center gap-3 text-gray-600">
                  <Mail size={16} /> <span>{user.email}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Phone size={16} /> <span>{user.phone || 'Not provided'}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <MapPin size={16} /> <span>{user.address || 'Not provided'}</span>
                </div>
              </div>
              <button className="mt-6 w-full px-4 py-2 bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 rounded-md font-medium transition">
                Edit Contact Info
              </button>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Employment Details</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-500 flex items-center gap-2 mb-1"><Building size={16} /> Department</p>
                  <p className="font-medium text-gray-900">{user.department}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 flex items-center gap-2 mb-1"><Briefcase size={16} /> Employee ID</p>
                  <p className="font-medium text-gray-900">{user.id}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 flex items-center gap-2 mb-1"><Calendar size={16} /> Joining Date</p>
                  <p className="font-medium text-gray-900">{user.joiningDate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 flex items-center gap-2 mb-1"><Briefcase size={16} /> Role Type</p>
                  <p className="font-medium text-gray-900">{user.role}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Documents</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 border rounded-lg flex justify-between items-center bg-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 text-blue-600 rounded">
                      <FileText size={20} />
                    </div>
                    <div>
                      <p className="font-medium text-sm text-gray-900">Offer Letter.pdf</p>
                      <p className="text-xs text-gray-500">2.4 MB</p>
                    </div>
                  </div>
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">View</button>
                </div>
                
                <div className="p-4 border rounded-lg flex justify-between items-center bg-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 text-blue-600 rounded">
                      <FileText size={20} />
                    </div>
                    <div>
                      <p className="font-medium text-sm text-gray-900">ID Proof.pdf</p>
                      <p className="text-xs text-gray-500">1.1 MB</p>
                    </div>
                  </div>
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">View</button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

// Simple FileText icon mock if not imported from lucide-react above
const FileText = ({ size }: { size: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
);
