import { LayoutDashboard, FileText, Send, Award, ClipboardList } from 'lucide-react';
import Sidebar from '../Sidebar';
import { User } from '../../App';

interface AdminGradesProps {
  user: User;
  onLogout: () => void;
}

export default function AdminGrades({ user, onLogout }: AdminGradesProps) {
  const menuItems = [
    { path: '/admin', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { path: '/admin/create-assignment', label: 'Create Assignment', icon: <FileText className="w-5 h-5" /> },
    { path: '/admin/assignments', label: 'View Assignments', icon: <ClipboardList className="w-5 h-5" /> },
    { path: '/admin/submissions', label: 'Submissions', icon: <Send className="w-5 h-5" /> },
    { path: '/admin/grades', label: 'Grades', icon: <Award className="w-5 h-5" /> },
  ];

  const grades = [
    {
      studentName: 'John Doe',
      assignmentName: 'Data Structures Final Project',
      grade: 'N/A',
      status: 'Pending'
    },
    {
      studentName: 'Alice Johnson',
      assignmentName: 'Algorithm Analysis Essay',
      grade: '95',
      status: 'Graded'
    },
    {
      studentName: 'Bob Smith',
      assignmentName: 'Database Design Assignment',
      grade: '88',
      status: 'Graded'
    },
    {
      studentName: 'Carol White',
      assignmentName: 'Web Development Project',
      grade: 'N/A',
      status: 'Pending'
    },
    {
      studentName: 'David Lee',
      assignmentName: 'Algorithm Analysis Essay',
      grade: '92',
      status: 'Graded'
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar userName={user.name} role="admin" menuItems={menuItems} onLogout={onLogout} />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl text-gray-900 mb-2">Grades Overview</h1>
            <p className="text-gray-600">View all student grades and performance.</p>
          </div>

          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-gray-900">Student Name</th>
                    <th className="px-6 py-3 text-left text-gray-900">Assignment Name</th>
                    <th className="px-6 py-3 text-left text-gray-900">Grade</th>
                    <th className="px-6 py-3 text-left text-gray-900">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {grades.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-gray-900">{item.studentName}</td>
                      <td className="px-6 py-4 text-gray-700">{item.assignmentName}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded text-sm ${
                          item.status === 'Graded'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {item.grade}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          item.status === 'Pending'
                            ? 'bg-orange-100 text-orange-700'
                            : 'bg-green-100 text-green-700'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
