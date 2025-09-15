import { useState } from 'react';
import { ArrowLeft, BarChart3, Users, UserCheck, Filter, RefreshCw } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { InteractiveMap } from './InteractiveMap';
import type { Issue } from './mockData';
import { type User, hasPermission } from '../Auth/userData';

interface LiveDashboardProps {
  issues: Issue[];
  onIssueSelect: (issue: Issue) => void;
  onUpdateIssue: (issue: Issue) => void;
  onBack: () => void;
  currentUser: User;
}

export function LiveDashboard({ 
  issues, 
  onIssueSelect, 
  onUpdateIssue, 
  onBack, 
  currentUser 
}: LiveDashboardProps) {
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [refreshKey, setRefreshKey] = useState(0);

  // Filter issues based on selected filters
  const filteredIssues = issues.filter(issue => {
    if (selectedDepartment !== 'all' && issue.department !== selectedDepartment) {
      return false;
    }
    if (selectedStatus !== 'all' && issue.status !== selectedStatus) {
      return false;
    }
    return true;
  });

  // Get unique departments
  const departments = Array.from(new Set(issues.map(issue => issue.department)));

  // Calculate key metrics
  const totalIssues = filteredIssues.length;
  const pendingIssues = filteredIssues.filter(issue => issue.status === 'pending').length;
  const assignedIssues = filteredIssues.filter(issue => issue.status === 'assigned').length;
  const inProgressIssues = filteredIssues.filter(issue => issue.status === 'in-progress').length;
  const resolvedIssues = filteredIssues.filter(issue => issue.status === 'resolved').length;

  // Department statistics
  const departmentStats = departments.map(dept => {
    const deptIssues = filteredIssues.filter(issue => issue.department === dept);
    return {
      name: dept,
      total: deptIssues.length,
      pending: deptIssues.filter(issue => issue.status === 'pending').length,
      assigned: deptIssues.filter(issue => issue.status === 'assigned').length,
      inProgress: deptIssues.filter(issue => issue.status === 'in-progress').length,
      resolved: deptIssues.filter(issue => issue.status === 'resolved').length,
      avgResponseTime: Math.round(Math.random() * 24 + 1) // Mock data
    };
  });

  // Priority distribution
  const priorityStats = {
    high: filteredIssues.filter(issue => issue.priority === 'high').length,
    medium: filteredIssues.filter(issue => issue.priority === 'medium').length,
    low: filteredIssues.filter(issue => issue.priority === 'low').length
  };

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  const handleAssignIssue = (issueId: string, department: string) => {
    const issue = issues.find(i => i.id === issueId);
    if (issue) {
      const updatedIssue = {
        ...issue,
        department,
        status: 'in-progress' as const,
        updatedAt: new Date().toISOString()
      };
      onUpdateIssue(updatedIssue);
    }
  };

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onBack}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </Button>
            <div>
              <h1>Live Issue Dashboard</h1>
              <p className="text-muted-foreground">
                Real-time monitoring and management of civic issues
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              className="flex items-center space-x-2"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Refresh</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="border-b border-border p-4">
        <div className="flex items-center space-x-4">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {departments.map(dept => (
                <SelectItem key={dept} value={dept}>{dept}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="w-48">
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
          <div className="flex items-center space-x-2 ml-auto">
            <span className="text-sm text-muted-foreground">
              Showing {totalIssues} of {issues.length} issues
            </span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Map Section */}
        <div className="flex-1 relative">
          <InteractiveMap 
            issues={filteredIssues} 
            onIssueSelect={onIssueSelect}
            userRole={currentUser.role}
            currentUserDepartment={currentUser.department}
            key={refreshKey}
          />
        </div>

        {/* Side Panel */}
        <div className="w-96 border-l border-border flex flex-col">
          <Tabs defaultValue="analytics" className="flex-1 flex flex-col">
            {(() => {
              const availableTabs = ['analytics'];
              if (hasPermission(currentUser, 'manage_departments')) availableTabs.push('departments');
              if (hasPermission(currentUser, 'manage_all_issues')) availableTabs.push('assignment');
              
              const gridCols = availableTabs.length === 1 ? 'grid-cols-1' : 
                              availableTabs.length === 2 ? 'grid-cols-2' : 'grid-cols-3';
              
              return (
                <TabsList className={`grid w-full ${gridCols} m-4 mb-0`}>
                  <TabsTrigger value="analytics" className="flex items-center space-x-1">
                    <BarChart3 className="h-3 w-3" />
                    <span>Analytics</span>
                  </TabsTrigger>
                  {hasPermission(currentUser, 'manage_departments') && (
                    <TabsTrigger value="departments" className="flex items-center space-x-1">
                      <Users className="h-3 w-3" />
                      <span>Departments</span>
                    </TabsTrigger>
                  )}
                  {hasPermission(currentUser, 'manage_all_issues') && (
                    <TabsTrigger value="assignment" className="flex items-center space-x-1">
                      <UserCheck className="h-3 w-3" />
                      <span>Assignment</span>
                    </TabsTrigger>
                  )}
                </TabsList>
              );
            })()}

            <div className="flex-1 overflow-y-auto">
              <TabsContent value="analytics" className="p-4 space-y-4 m-0">
                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-3">
                  <Card>
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Total Issues</p>
                          <p className="text-lg">{totalIssues}</p>
                        </div>
                        <Badge variant="secondary">{totalIssues}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Pending</p>
                          <p className="text-lg">{pendingIssues}</p>
                        </div>
                        <Badge variant="destructive">{pendingIssues}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">In Progress</p>
                          <p className="text-lg">{inProgressIssues}</p>
                        </div>
                        <Badge variant="secondary">{inProgressIssues}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">Resolved</p>
                          <p className="text-lg">{resolvedIssues}</p>
                        </div>
                        <Badge className="bg-green-500">{resolvedIssues}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Priority Distribution */}
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">Priority Distribution</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">High Priority</span>
                      <Badge variant="destructive">{priorityStats.high}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Medium Priority</span>
                      <Badge variant="secondary">{priorityStats.medium}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Low Priority</span>
                      <Badge variant="outline">{priorityStats.low}</Badge>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {hasPermission(currentUser, 'manage_departments') && (
                <TabsContent value="departments" className="p-4 space-y-4 m-0">
                  <div className="space-y-3">
                    {departmentStats.map(dept => (
                      <Card key={dept.name}>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm">{dept.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="flex justify-between">
                              <span>Total:</span>
                              <span>{dept.total}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Pending:</span>
                              <span className="text-orange-500">{dept.pending}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Assigned:</span>
                              <span className="text-blue-500">{dept.assigned}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>In Progress:</span>
                              <span className="text-purple-500">{dept.inProgress}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Resolved:</span>
                              <span className="text-green-500">{dept.resolved}</span>
                            </div>
                          </div>
                          <div className="pt-1 border-t">
                            <div className="flex justify-between text-xs">
                              <span>Avg Response:</span>
                              <span>{dept.avgResponseTime}h</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              )}

              {hasPermission(currentUser, 'manage_all_issues') && (
                <TabsContent value="assignment" className="p-4 space-y-4 m-0">
                  <div className="space-y-3">
                    <h3 className="text-sm">Unassigned Issues</h3>
                    {filteredIssues
                      .filter(issue => issue.status === 'pending')
                      .slice(0, 10)
                      .map(issue => (
                        <Card key={issue.id} className="cursor-pointer hover:bg-accent/50" onClick={() => onIssueSelect(issue)}>
                          <CardContent className="p-3">
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-sm truncate flex-1">{issue.title}</span>
                                <Badge 
                                  variant={issue.priority === 'high' ? 'destructive' : 
                                          issue.priority === 'medium' ? 'secondary' : 'outline'}
                                  className="text-xs"
                                >
                                  {issue.priority}
                                </Badge>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-xs text-muted-foreground">
                                  {issue.type}
                                </span>
                                <Select 
                                  onValueChange={(dept) => handleAssignIssue(issue.id, dept)}
                                  defaultValue=""
                                >
                                  <SelectTrigger className="h-6 text-xs">
                                    <SelectValue placeholder="Assign" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {departments.map(dept => (
                                      <SelectItem key={dept} value={dept} className="text-xs">
                                        {dept}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </TabsContent>
              )}
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  );
}