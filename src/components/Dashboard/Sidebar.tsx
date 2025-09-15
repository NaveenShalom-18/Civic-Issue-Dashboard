import { MapPin, List, BarChart3, Users, Bell, Settings, UserCheck, Monitor } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import type { ViewType } from '../../App';
import { type User, hasPermission } from '../Auth/userData';

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  currentUser: User;
  filteredIssuesCount: number;
}

export function Sidebar({ currentView, onViewChange, currentUser, filteredIssuesCount }: SidebarProps) {
  const menuItems = [
    { 
      id: 'live-dashboard' as ViewType, 
      label: 'Live Dashboard', 
      icon: Monitor, 
      badge: filteredIssuesCount.toString(),
      permission: 'view_department_issues'
    },
    { 
      id: 'map' as ViewType, 
      label: 'Map View', 
      icon: MapPin, 
      badge: filteredIssuesCount.toString(),
      permission: 'view_department_issues'
    },
    { 
      id: 'issues' as ViewType, 
      label: currentUser.role === 'admin' ? 'All Issues' : 'My Issues', 
      icon: List, 
      badge: filteredIssuesCount.toString(),
      permission: 'view_department_issues'
    },
    { 
      id: 'analytics' as ViewType, 
      label: currentUser.role === 'admin' ? 'Analytics' : 'Department Analytics', 
      icon: BarChart3,
      permission: 'view_analytics'
    },
    ...(currentUser.role === 'admin' ? [
      { 
        id: 'departments' as ViewType, 
        label: 'Departments', 
        icon: Users,
        permission: 'manage_departments'
      },
      { 
        id: 'issue-assignment' as ViewType, 
        label: 'Issue Assignment', 
        icon: UserCheck,
        permission: 'manage_all_issues'
      }
    ] : [])
  ].filter(item => 
    hasPermission(currentUser, item.permission) || 
    (item.permission === 'view_analytics' && hasPermission(currentUser, 'view_department_analytics'))
  );

  return (
    <div className="w-64 bg-card border-r border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <h1 className="text-xl text-primary">CivicTracker</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {currentUser.role === 'admin' ? 'Admin Dashboard' : `${currentUser.department} Portal`}
        </p>
        {currentUser.role === 'staff' && (
          <Badge variant="secondary" className="mt-2 text-xs">
            {currentUser.department}
          </Badge>
        )}
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <Button
              key={item.id}
              variant={isActive ? "secondary" : "ghost"}
              className={`w-full justify-start ${isActive ? 'bg-primary text-primary-foreground' : ''}`}
              onClick={() => onViewChange(item.id)}
            >
              <Icon className="mr-3 h-4 w-4" />
              {item.label}
              {item.badge && (
                <Badge variant="secondary" className="ml-auto">
                  {item.badge}
                </Badge>
              )}
            </Button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border space-y-2">
        <Button 
          variant="ghost" 
          className={`w-full justify-start ${currentView === 'notifications' ? 'bg-primary text-primary-foreground' : ''}`}
          onClick={() => onViewChange('notifications')}
        >
          <Bell className="mr-3 h-4 w-4" />
          Notifications
          <Badge variant="destructive" className="ml-auto">
            3
          </Badge>
        </Button>
        <Button 
          variant="ghost" 
          className={`w-full justify-start ${currentView === 'settings' ? 'bg-primary text-primary-foreground' : ''}`}
          onClick={() => onViewChange('settings')}
        >
          <Settings className="mr-3 h-4 w-4" />
          Settings
        </Button>
      </div>

      <div className="p-4 border-t border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <span className="text-primary-foreground">
              {currentUser.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm">{currentUser.name}</p>
            <p className="text-xs text-muted-foreground">
              {currentUser.role === 'admin' ? 'System Administrator' : `${currentUser.department} Staff`}
            </p>
            <p className="text-xs text-muted-foreground">{currentUser.employeeId}</p>
          </div>
        </div>
      </div>
    </div>
  );
}