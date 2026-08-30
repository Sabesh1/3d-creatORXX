import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Download, FileText, DollarSign } from 'lucide-react';

export const EmployeePayroll = () => {
  const { user } = useAuth();
  const { payroll } = useData();
  const myPayroll = payroll.filter(p => p.userId === user?.id).sort((a, b) => b.month.localeCompare(a.month));

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Payroll</h1>
        <p className="text-sm text-gray-500 mt-1">View your salary slips and payment history.</p>
      </div>

      {myPayroll.length > 0 && (
        <Card className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg overflow-hidden relative">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white opacity-10"></div>
          <CardContent className="p-8">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-blue-100 text-sm uppercase tracking-wider font-semibold mb-1">Latest Payslip</p>
                <h2 className="text-3xl font-bold mb-4">{myPayroll[0].month}</h2>
                <div className="flex gap-8">
                  <div>
                    <p className="text-blue-200 text-xs uppercase">Net Salary</p>
                    <p className="text-2xl font-bold">${myPayroll[0].netSalary}</p>
                  </div>
                  <div>
                    <p className="text-blue-200 text-xs uppercase">Status</p>
                    <div className="mt-1">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-400 text-green-900">
                        {myPayroll[0].status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <button className="flex items-center gap-2 bg-white text-blue-700 hover:bg-blue-50 px-4 py-2 rounded-md font-medium transition shadow-sm">
                <Download size={18} />
                Download PDF
              </button>
            </div>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Payment History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Month</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Basic Salary</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Allowances</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Deductions</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Net Salary</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {myPayroll.length > 0 ? myPayroll.map(pay => (
                  <tr key={pay.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{pay.month}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${pay.basicSalary}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">+${pay.allowances}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600">-${pay.deductions}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">${pay.netSalary}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        pay.status === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {pay.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900 flex items-center gap-1 justify-end w-full">
                        <FileText size={16} /> View
                      </button>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-8 text-center text-sm text-gray-500">
                      No payroll records found.
                    </td>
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
