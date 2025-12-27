import { LayoutDashboard, FileText, Send, Award, Users, ClipboardList } from 'lucide-react';
import Sidebar from '../Sidebar';
import DashboardCard from '../DashboardCard';
import { User } from '../../App';

interface AdminDashboardProps {
  user: User;
  onLogout: () => void;
}

export default function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const menuItems = [
    { path: '/admin', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { path: '/admin/create-assignment', label: 'Create Assignment', icon: <FileText className="w-5 h-5" /> },
    { path: '/admin/assignments', label: 'View Assignments', icon: <ClipboardList className="w-5 h-5" /> },
    { path: '/admin/submissions', label: 'Submissions', icon: <Send className="w-5 h-5" /> },
    { path: '/admin/grades', label: 'Grades', icon: <Award className="w-5 h-5" /> },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar userName={user.name} role="admin" menuItems={menuItems} onLogout={onLogout} />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl text-gray-900 mb-2">Admin Dashboard</h1>
            <p className="text-gray-600">Welcome back! Here's an overview of your system.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <DashboardCard
              title="Total Assignments"
              value="12"
              icon={<FileText className="w-6 h-6" />}
              color="purple"
            />
            <DashboardCard
              title="Total Students"
              value="45"
              icon={<Users className="w-6 h-6" />}
              color="blue"
            />
            <DashboardCard
              title="Pending Submissions"
              value="8"
              icon={<Send className="w-6 h-6" />}
              color="orange"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-900 mb-4">Recent Assignments</h3>
              <div className="space-y-4">
                {[
                  { title: 'Data Structures Final Project', date: '2025-01-15', submissions: 34 },
                  { title: 'Algorithm Analysis Essay', date: '2025-01-10', submissions: 42 },
                  { title: 'Database Design Assignment', date: '2025-01-05', submissions: 45 },
                ].map((assignment, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-gray-900">{assignment.title}</p>
                      <p className="text-sm text-gray-600">Due: {assignment.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-purple-600">{assignment.submissions}</p>
                      <p className="text-xs text-gray-600">submissions</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-900 mb-4">Grading Queue</h3>
              <div className="space-y-4">
                {[
                  { student: 'Alice Johnson', assignment: 'Web Dev Project', submitted: '2 hours ago' },
                  { student: 'Bob Smith', assignment: 'React Assignment', submitted: '5 hours ago' },
                  { student: 'Carol White', assignment: 'API Integration', submitted: '1 day ago' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="text-gray-900">{item.student}</p>
                      <p className="text-sm text-gray-600">{item.assignment}</p>
                    </div>
                    <p className="text-xs text-gray-500">{item.submitted}</p>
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
