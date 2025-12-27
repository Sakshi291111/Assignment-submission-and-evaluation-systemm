import { LayoutDashboard, FileText, Send, Award, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import Sidebar from '../Sidebar';
import DashboardCard from '../DashboardCard';
import { User } from '../../App';

interface StudentDashboardProps {
  user: User;
  onLogout: () => void;
}

export default function StudentDashboard({ user, onLogout }: StudentDashboardProps) {
  const menuItems = [
    { path: '/student', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { path: '/student/assignments', label: 'Assignments', icon: <FileText className="w-5 h-5" /> },
    { path: '/student/grades', label: 'Grades', icon: <Award className="w-5 h-5" /> },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar userName={user.name} role="student" menuItems={menuItems} onLogout={onLogout} />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl text-gray-900 mb-2">Student Dashboard</h1>
            <p className="text-gray-600">Welcome back! Here's your assignment overview.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <DashboardCard
              title="Assigned Assignments"
              value="12"
              icon={<FileText className="w-6 h-6" />}
              color="blue"
            />
            <DashboardCard
              title="Submitted Assignments"
              value="8"
              icon={<CheckCircle className="w-6 h-6" />}
              color="green"
            />
            <DashboardCard
              title="Pending Assignments"
              value="4"
              icon={<Clock className="w-6 h-6" />}
              color="orange"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-900 mb-4">Upcoming Deadlines</h3>
              <div className="space-y-4">
                {[
                  { title: 'Data Structures Final Project', date: '2025-01-15', status: 'pending' },
                  { title: 'Web Development Project', date: '2025-01-20', status: 'pending' },
                  { title: 'Machine Learning Assignment', date: '2025-01-25', status: 'pending' },
                ].map((assignment, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <AlertCircle className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-gray-900">{assignment.title}</p>
                        <p className="text-sm text-gray-600">Due: {assignment.date}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-900 mb-4">Recent Grades</h3>
              <div className="space-y-4">
                {[
                  { assignment: 'Algorithm Analysis Essay', grade: 95, feedback: 'Excellent work!' },
                  { assignment: 'Database Design Assignment', grade: 88, feedback: 'Good effort' },
                  { assignment: 'Software Engineering Quiz', grade: 92, feedback: 'Well done!' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <p className="text-gray-900">{item.assignment}</p>
                      <p className="text-sm text-gray-600">{item.feedback}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl text-green-600">{item.grade}</p>
                      <p className="text-xs text-gray-600">/ 100</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
