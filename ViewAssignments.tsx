import { LayoutDashboard, FileText, Send, Award, ClipboardList, Calendar, Users } from 'lucide-react';
import Sidebar from '../Sidebar';
import { Badge } from '../ui/badge';
import { User } from '../../App';

interface ViewAssignmentsProps {
  user: User;
  onLogout: () => void;
}

export default function ViewAssignments({ user, onLogout }: ViewAssignmentsProps) {
  const menuItems = [
    { path: '/admin', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { path: '/admin/create-assignment', label: 'Create Assignment', icon: <FileText className="w-5 h-5" /> },
    { path: '/admin/assignments', label: 'View Assignments', icon: <ClipboardList className="w-5 h-5" /> },
    { path: '/admin/submissions', label: 'Submissions', icon: <Send className="w-5 h-5" /> },
    { path: '/admin/grades', label: 'Grades', icon: <Award className="w-5 h-5" /> },
  ];

  const assignments = [
    {
      id: 1,
      title: 'Data Structures Final Project',
      description: 'Implement a complete binary search tree with visualization',
      dueDate: '2025-01-15',
      submissions: 34,
      status: 'active'
    },
    {
      id: 2,
      title: 'Algorithm Analysis Essay',
      description: 'Write an analysis on sorting algorithm complexities',
      dueDate: '2025-01-10',
      submissions: 42,
      status: 'active'
    },
    {
      id: 3,
      title: 'Database Design Assignment',
      description: 'Design a normalized database schema for an e-commerce system',
      dueDate: '2025-01-05',
      submissions: 45,
      status: 'completed'
    },
    {
      id: 4,
      title: 'Web Development Project',
      description: 'Build a responsive website using React and Tailwind CSS',
      dueDate: '2025-01-20',
      submissions: 12,
      status: 'active'
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar userName={user.name} role="admin" menuItems={menuItems} onLogout={onLogout} />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl text-gray-900 mb-2">View Assignments</h1>
            <p className="text-gray-600">Manage all assignments and track submissions.</p>
          </div>

          <div className="grid gap-6">
            {assignments.map((assignment) => (
              <div key={assignment.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl text-gray-900">{assignment.title}</h3>
                      <Badge variant={assignment.status === 'active' ? 'default' : 'secondary'}>
                        {assignment.status}
                      </Badge>
                    </div>
                    <p className="text-gray-600">{assignment.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Due: {assignment.dueDate}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>{assignment.submissions} submissions</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
