import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { InteractiveMap } from './InteractiveMap';
import { type Issue, categoryIcons, priorityColors, statusColors } from './mockData';
import type { User } from '../Auth/userData';
import { 
  Filter, 
  MapPin, 
  Clock, 
  User as UserIcon, 
  ArrowLeft, 
  Settings,
  Image,
  Play,
  AlertTriangle
} from 'lucide-react';

interface MapViewProps {
  issues: Issue[];
  onIssueSelect: (issue: Issue) => void;
  onBack?: () => void;
  currentUser?: User;
}

export function MapView({ issues, onIssueSelect, onBack, currentUser }: MapViewProps) {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [mapView, setMapView] = useState<'all' | 'pending' | 'assigned' | 'mine'>('all');

  // Filter issues based on current user role and selected filters
  const getFilteredIssues = () => {
    let filtered = issues;

    // Apply role-based filtering first
    if (currentUser?.role === 'staff') {
      filtered = filtered.filter(issue => issue.department === currentUser.department);
    }

    // Apply map view filter
    switch (mapView) {
      case 'pending':
        filtered = filtered.filter(issue => issue.status === 'pending');
        break;
      case 'assigned':
        filtered = filtered.filter(issue => issue.status === 'assigned' || issue.status === 'in-progress');
        break;
      case 'mine':
        if (currentUser?.role === 'staff') {
          filtered = filtered.filter(issue => issue.department === currentUser.department);
        } else {
          filtered = filtered.filter(issue => !issue.department); // Unassigned for admin
        }
        break;
    }

    // Apply additional filters
    if (filterCategory !== 'all') {
      filtered = filtered.filter(issue => issue.category === filterCategory);
    }
    if (filterStatus !== 'all') {
      filtered = filtered.filter(issue => issue.status === filterStatus);
    }
    if (filterPriority !== 'all') {
      filtered = filtered.filter(issue => issue.priority === filterPriority);
    }

    return filtered;
  };

  const filteredIssues = getFilteredIssues();

  // Statistics for current user
  const getStatistics = () => {
    const userIssues = currentUser?.role === 'admin' 
      ? issues 
      : issues.filter(issue => issue.department === currentUser?.department);

    return {
      total: userIssues.length,
      pending: userIssues.filter(issue => issue.status === 'pending').length,
      assigned: userIssues.filter(issue => issue.status === 'assigned').length,
      inProgress: userIssues.filter(issue => issue.status === 'in-progress').length,
      urgent: userIssues.filter(issue => issue.priority === 'urgent').length
    };
  };

  const stats = getStatistics();

  return (
    <div className="flex h-screen">
      <div className="flex-1 p-6">
        <div className="mb-6">
          <div className="flex items-center gap-4 mb-4">
            {onBack && (
              <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Button>
            )}
            <div>
              <h2 className="mb-0">Live Issue Map</h2>
              <p className="text-muted-foreground text-sm">
                {currentUser?.role === 'admin' 
                  ? 'Municipal administrator view - All departments' 
                  : `${currentUser?.department} department view`
                }
              </p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
            <Card>
              <CardContent className="p-3">
                <div className="text-center">
                  <div className="text-lg">{stats.total}</div>
                  <div className="text-xs text-muted-foreground">Total</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3">
                <div className="text-center">
                  <div className="text-lg text-orange-600">{stats.pending}</div>
                  <div className="text-xs text-muted-foreground">Pending</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3">
                <div className="text-center">
                  <div className="text-lg text-blue-600">{stats.assigned}</div>
                  <div className="text-xs text-muted-foreground">Assigned</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3">
                <div className="text-center">
                  <div className="text-lg text-purple-600">{stats.inProgress}</div>
                  <div className="text-xs text-muted-foreground">In Progress</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-3">
                <div className="text-center">
                  <div className="text-lg text-red-600">{stats.urgent}</div>
                  <div className="text-xs text-muted-foreground">Urgent</div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Map View Selector */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-2">
              <label className="text-sm">Map View:</label>
              <Select value={mapView} onValueChange={(value: any) => setMapView(value)}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Issues</SelectItem>
                  {currentUser?.role === 'admin' && (
                    <SelectItem value="pending">Pending Assignment</SelectItem>
                  )}
                  <SelectItem value="assigned">Active Issues</SelectItem>
                  <SelectItem value="mine">
                    {currentUser?.role === 'admin' ? 'Unassigned' : 'My Department'}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Filters */}
          <div className="flex space-x-4 mb-4">
            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="pothole">Potholes</SelectItem>
                <SelectItem value="streetlight">Streetlights</SelectItem>
                <SelectItem value="trash">Trash</SelectItem>
                <SelectItem value="graffiti">Graffiti</SelectItem>
                <SelectItem value="water">Water Issues</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="assigned">Assigned</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterPriority} onValueChange={setFilterPriority}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>

            <Button 
              variant="outline" 
              onClick={() => {
                setFilterCategory('all');
                setFilterStatus('all');
                setFilterPriority('all');
                setMapView('all');
              }}
            >
              <Filter className="h-4 w-4 mr-2" />
              Clear
            </Button>
          </div>
        </div>

        <div className="flex-1 h-[calc(100vh-280px)]">
          <InteractiveMap
            issues={filteredIssues}
            onIssueSelect={onIssueSelect}
            userRole={currentUser?.role || 'staff'}
            currentUserDepartment={currentUser?.department}
          />
        </div>
      </div>

      <div className="w-80 p-6 border-l border-border overflow-y-auto">
        <h3 className="mb-4">
          Issues on Map ({filteredIssues.length})
          {currentUser?.role === 'admin' && mapView === 'pending' && (
            <Badge variant="outline" className="ml-2 text-xs">
              <AlertTriangle className="h-3 w-3 mr-1" />
              Needs Assignment
            </Badge>
          )}
        </h3>
        
        <div className="space-y-4">
          {filteredIssues.slice(0, 15).map((issue) => (
            <Card key={issue.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => onIssueSelect(issue)}>
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-sm">{issue.title}</CardTitle>
                    <Badge variant="outline" className="text-xs mt-1">
                      {issue.referenceId}
                    </Badge>
                  </div>
                  <Badge className={priorityColors[issue.priority]}>
                    {issue.priority}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-3 w-3" />
                    <span>{issue.location.address}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>{issue.createdAt.toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <UserIcon className="h-3 w-3" />
                    <span>{issue.reportedBy.name}</span>
                  </div>
                  
                  {/* Media indicators */}
                  <div className="flex items-center gap-2">
                    {issue.imageUrl && (
                      <Badge variant="outline" className="text-xs">
                        <Image className="h-3 w-3 mr-1" />
                        Photo
                      </Badge>
                    )}
                    {issue.voiceRecordingUrl && (
                      <Badge variant="outline" className="text-xs">
                        <Play className="h-3 w-3 mr-1" />
                        Voice
                      </Badge>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className={statusColors[issue.status]}>
                      {issue.status}
                    </Badge>
                    {issue.department && (
                      <Badge variant="secondary" className="text-xs">
                        {issue.department}
                      </Badge>
                    )}
                    <span className="text-lg">{categoryIcons[issue.category]}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          
          {filteredIssues.length === 0 && (
            <div className="text-center py-8">
              <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h4 className="text-lg mb-2">No Issues Found</h4>
              <p className="text-muted-foreground text-sm">
                Try adjusting your filters or map view selection.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}