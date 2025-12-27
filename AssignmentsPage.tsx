import { LayoutDashboard, FileText, Award, Calendar, Upload } from 'lucide-react';
import { Link } from 'react-router-dom';
import Sidebar from '../Sidebar';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { User } from '../../App';

interface AssignmentsPageProps {
  user: User;
  onLogout: () => void;
}

export default function AssignmentsPage({ user, onLogout }: AssignmentsPageProps) {
  const menuItems = [
    { path: '/student', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { path: '/student/assignments', label: 'Assignments', icon: <FileText className="w-5 h-5" /> },
    { path: '/student/grades', label: 'Grades', icon: <Award className="w-5 h-5" /> },
  ];

  const assignments = [
    {
      id: 1,
      title: 'Data Structures Final Project',
      description: 'Implement a complete binary search tree with visualization. Include unit tests and documentation.',
      dueDate: '2025-01-15',
      status: 'Not Submitted',
      isPending: true
    },
    {
      id: 2,
      title: 'Algorithm Analysis Essay',
      description: 'Write an analysis on sorting algorithm complexities including Big-O notation.',
      dueDate: '2025-01-10',
      status: 'Submitted',
      isPending: false
    },
    {
      id: 3,
      title: 'Database Design Assignment',
      description: 'Design a normalized database schema for an e-commerce system with ER diagrams.',
      dueDate: '2025-01-05',
      status: 'Submitted',
      isPending: false
    },
    {
      id: 4,
      title: 'Web Development Project',
      description: 'Build a responsive website using React and Tailwind CSS with proper state management.',
      dueDate: '2025-01-20',
      status: 'Not Submitted',
      isPending: true
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar userName={user.name} role="student" menuItems={menuItems} onLogout={onLogout} />
      
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl text-gray-900 mb-2">My Assignments</h1>
            <p className="text-gray-600">View and submit your assignments.</p>
          </div>

          <div className="grid gap-6">
            {assignments.map((assignment) => (
              <div key={assignment.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl text-gray-900">{assignment.title}</h3>
                      <Badge variant={assignment.isPending ? 'default' : 'secondary'}>
                        {assignment.status}
                      </Badge>
                    </div>
                    <p className="text-gray-600 mb-4">{assignment.description}</p>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>Due: {assignment.dueDate}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  {assignment.isPending ? (
                    <Link to={`/student/submit/${assignment.id}`}>
                      <Button className="bg-blue-600 hover:bg-blue-700">
                        <Upload className="w-4 h-4 mr-2" />
                        Submit Assignment
                      </Button>
                    </Link>
                  ) : (
                    <Button variant="outline" disabled>
                      Submitted
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
