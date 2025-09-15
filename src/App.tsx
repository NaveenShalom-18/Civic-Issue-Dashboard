import { useState } from 'react';
import { Sidebar } from './components/Dashboard/Sidebar';
import { MapView } from './components/Dashboard/MapView';
import { IssueList } from './components/Dashboard/IssueList';
import { Analytics } from './components/Dashboard/Analytics';
import { DepartmentManagement } from './components/Dashboard/DepartmentManagement';
import { IssueModal } from './components/Dashboard/IssueModal';
import { Notifications } from './components/Dashboard/Notifications';
import { Settings } from './components/Dashboard/Settings';
import { IssueAssignment } from './components/Dashboard/IssueAssignment';
import { LiveDashboard } from './components/Dashboard/LiveDashboard';
import { Login } from './components/Auth/Login';
import { mockIssues, type Issue } from './components/Dashboard/mockData';
import { type User, hasPermission } from './components/Auth/userData';
import { Toaster } from './components/ui/sonner';

export type ViewType = 'map' | 'issues' | 'analytics' | 'departments' | 'notifications' | 'settings' | 'issue-assignment' | 'live-dashboard';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewType>('live-dashboard');
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [issues, setIssues] = useState<Issue[]>(mockIssues);

  // Filter issues based on user role and department
  const getFilteredIssues = () => {
    if (!currentUser) return [];
    
    if (currentUser.role === 'admin') {
      return issues; // Admin sees all issues
    } else {
      // Staff only sees issues from their department
      return issues.filter(issue => issue.department === currentUser.department);
    }
  };

  const filteredIssues = getFilteredIssues();

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('live-dashboard');
    setSelectedIssue(null);
  };

  const handleUpdateIssue = (updatedIssue: Issue) => {
    setIssues(prev => prev.map(issue => 
      issue.id === updatedIssue.id ? updatedIssue : issue
    ));
    setSelectedIssue(updatedIssue);
  };

  const handleBackToDashboard = () => {
    setCurrentView('live-dashboard');
  };

  const renderMainContent = () => {
    if (!currentUser) return null;

    switch (currentView) {
      case 'map':
        return <MapView issues={filteredIssues} onIssueSelect={setSelectedIssue} currentUser={currentUser} />;
      case 'live-dashboard':
        return <LiveDashboard 
          issues={issues} 
          onIssueSelect={setSelectedIssue} 
          onUpdateIssue={handleUpdateIssue} 
          onBack={handleBackToDashboard}
          currentUser={currentUser}
        />;
      case 'issues':
        return <IssueList issues={filteredIssues} onIssueSelect={setSelectedIssue} onUpdateIssue={handleUpdateIssue} onBack={handleBackToDashboard} />;
      case 'analytics':
        return hasPermission(currentUser, 'view_analytics') || hasPermission(currentUser, 'view_department_analytics') 
          ? <Analytics issues={filteredIssues} onBack={handleBackToDashboard} /> 
          : <div className="p-6"><h2>Access Denied</h2><p>You don't have permission to view analytics.</p></div>;
      case 'departments':
        return hasPermission(currentUser, 'manage_departments') 
          ? <DepartmentManagement issues={issues} onUpdateIssue={handleUpdateIssue} onBack={handleBackToDashboard} />
          : <div className="p-6"><h2>Access Denied</h2><p>You don't have permission to manage departments.</p></div>;
      case 'issue-assignment':
        return hasPermission(currentUser, 'manage_all_issues') 
          ? <IssueAssignment issues={issues} onUpdateIssue={handleUpdateIssue} onBack={handleBackToDashboard} />
          : <div className="p-6"><h2>Access Denied</h2><p>You don't have permission to manage issue assignments.</p></div>;
      case 'notifications':
        return <Notifications issues={filteredIssues} onIssueSelect={setSelectedIssue} onBack={handleBackToDashboard} />;
      case 'settings':
        return <Settings currentUser={currentUser} onLogout={handleLogout} onBack={handleBackToDashboard} />;
      default:
        return <LiveDashboard 
          issues={issues} 
          onIssueSelect={setSelectedIssue} 
          onUpdateIssue={handleUpdateIssue} 
          onBack={handleBackToDashboard}
          currentUser={currentUser}
        />;
    }
  };

  // Show login page if not authenticated
  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar 
        currentView={currentView} 
        onViewChange={setCurrentView}
        currentUser={currentUser}
        filteredIssuesCount={filteredIssues.length}
      />
      <main className="flex-1 overflow-hidden">
        {renderMainContent()}
      </main>
      {selectedIssue && (
        <IssueModal 
          issue={selectedIssue} 
          onClose={() => setSelectedIssue(null)}
          onUpdate={handleUpdateIssue}
        />
      )}
      <Toaster />
    </div>
  );
}