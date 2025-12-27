import { Link, useLocation } from 'react-router-dom';
import { GraduationCap, LogOut } from 'lucide-react';
import { Button } from './ui/button';

interface SidebarProps {
  userName: string;
  role: 'admin' | 'student';
  menuItems: { path: string; label: string; icon: React.ReactNode }[];
  onLogout: () => void;
}

export default function Sidebar({ userName, role, menuItems, onLogout }: SidebarProps) {
  const location = useLocation();

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col sticky top-0">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
            role === 'admin' ? 'bg-purple-100' : 'bg-blue-100'
          }`}>
            <GraduationCap className={`w-6 h-6 ${role === 'admin' ? 'text-purple-600' : 'text-blue-600'}`} />
          </div>
          <div>
            <h2 className="text-gray-900">{userName}</h2>
            <p className={`text-sm ${role === 'admin' ? 'text-purple-600' : 'text-blue-600'}`}>
              {role === 'admin' ? 'Administrator' : 'Student'}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? role === 'admin'
                    ? 'bg-purple-50 text-purple-700'
                    : 'bg-blue-50 text-blue-700'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-200">
        <Button
          onClick={onLogout}
          variant="ghost"
          className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
        >
          <LogOut className="w-5 h-5 mr-3" />
          Logout
        </Button>
      </div>
    </div>
  );
}
