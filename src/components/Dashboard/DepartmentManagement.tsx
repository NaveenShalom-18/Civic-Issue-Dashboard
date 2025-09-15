import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Input } from '../ui/input';
import { type Issue, departments, categoryIcons, priorityColors, statusColors } from './mockData';
import { Users, Clock, CheckCircle, AlertCircle, UserCheck, Search, ArrowLeft } from 'lucide-react';

interface DepartmentManagementProps {
  issues: Issue[];
  onUpdateIssue: (issue: Issue) => void;
  onBack?: () => void;
}

export function DepartmentManagement({ issues, onUpdateIssue, onBack }: DepartmentManagementProps) {
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Calculate department statistics
  const departmentStats = departments.map(dept => {
    const deptIssues = issues.filter(issue => issue.department === dept);
    const resolved = deptIssues.filter(issue => issue.status === 'resolved').length;
    const inProgress = deptIssues.filter(issue => issue.status === 'in-progress').length;
    const assigned = deptIssues.filter(issue => issue.status === 'assigned').length;
    const urgent = deptIssues.filter(issue => issue.priority === 'urgent').length;
    
    return {
      name: dept,
      total: deptIssues.length,
      resolved,
      inProgress,
      assigned,
      urgent,
      resolutionRate: deptIssues.length > 0 ? Math.round((resolved / deptIssues.length) * 100) : 0
    };
  });

  // Unassigned issues
  const unassignedIssues = issues.filter(issue => !issue.department);

  // Filter issues for selected department
  const filteredIssues = selectedDepartment === 'All' 
    ? issues 
    : selectedDepartment === 'Unassigned'
    ? unassignedIssues
    : issues.filter(issue => issue.department === selectedDepartment);

  const searchFilteredIssues = filteredIssues.filter(issue =>
    issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    issue.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAssignDepartment = (issue: Issue, department: string) => {
    const updatedIssue = {
      ...issue,
      assignedTo: {
        department,
        officer: issue.assignedTo?.officer
      },
      status: issue.status === 'Open' ? 'In-progress' as const : issue.status,
      updatedAt: new Date()
    };
    onUpdateIssue(updatedIssue);
  };

  const handleAssignOfficer = (issue: Issue, officer: string) => {
    const updatedIssue = {
      ...issue,
      assignedTo: {
        ...issue.assignedTo!,
        officer
      },
      updatedAt: new Date()
    };
    onUpdateIssue(updatedIssue);
  };

  return (
    <div className="p-6 h-screen overflow-y-auto">
      <div className="mb-6">
        <div className="flex items-center gap-4 mb-4">
          {onBack && (
            <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
          )}
          <div>
            <h2 className="mb-2">Department Management</h2>
            <p className="text-muted-foreground">Manage issue assignments and department performance</p>
          </div>
        </div>
      </div>

      {/* Department Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {departmentStats.map((dept) => (
          <Card key={dept.name} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedDepartment(dept.name)}>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{dept.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Total Issues</span>
                  <Badge variant="secondary">{dept.total}</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Resolution Rate</span>
                  <Badge className={dept.resolutionRate >= 70 ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'}>
                    {dept.resolutionRate}%
                  </Badge>
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="text-center">
                    <div className="text-green-600">{dept.resolved}</div>
                    <div className="text-muted-foreground">Resolved</div>
                  </div>
                  <div className="text-center">
                    <div className="text-blue-600">{dept.inProgress}</div>
                    <div className="text-muted-foreground">In Progress</div>
                  </div>
                  <div className="text-center">
                    <div className="text-orange-600">{dept.assigned}</div>
                    <div className="text-muted-foreground">Assigned</div>
                  </div>
                </div>
                {dept.urgent > 0 && (
                  <div className="flex items-center justify-center mt-2">
                    <Badge variant="destructive" className="text-xs">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      {dept.urgent} Urgent
                    </Badge>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Unassigned Issues Card */}
        <Card className="border-dashed border-2 border-orange-200 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedDepartment('unassigned')}>
          <CardHeader className="pb-2">
            <CardTitle className="text-base text-orange-800">Unassigned Issues</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-3xl text-orange-600 mb-2">{unassignedIssues.length}</div>
              <p className="text-sm text-muted-foreground">Issues awaiting assignment</p>
              {unassignedIssues.length > 0 && (
                <Badge variant="outline" className="mt-2 text-orange-600 border-orange-200">
                  Needs attention
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Issue List */}
      <div className="space-y-4">
        <div className="flex space-x-4">
          <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Select department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Departments</SelectItem>
              <SelectItem value="Unassigned">Unassigned</SelectItem>
              {departments.map((dept) => (
                <SelectItem key={dept} value={dept}>{dept}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search issues..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="grid gap-4">
          {searchFilteredIssues.map((issue) => (
            <Card key={issue.id}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <span className="text-2xl">{categoryIcons[issue.category]}</span>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="text-base">{issue.title}</h4>
                        <Badge className={priorityColors[issue.priority]}>
                          {issue.priority}
                        </Badge>
                        <Badge className={statusColors[issue.status]}>
                          {issue.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{issue.description}</p>
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <span>📍 {issue.location.address}</span>
                        <span>👤 {issue.reportedBy.name}</span>
                        <span>📅 {issue.createdAt.toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col space-y-2 min-w-[200px]">
                    <Select 
                      value={issue.assignedTo?.department || ''} 
                      onValueChange={(value) => handleAssignDepartment(issue, value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Assign department" />
                      </SelectTrigger>
                      <SelectContent>
                        {departments.map((dept) => (
                          <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    
                    {issue.assignedTo?.department && (
                      <Input
                        placeholder="Assign officer"
                        value={issue.assignedTo?.officer || ''}
                        onChange={(e) => handleAssignOfficer(issue, e.target.value)}
                        className="text-sm"
                      />
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {searchFilteredIssues.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            No issues found for the selected criteria.
          </div>
        )}
      </div>
    </div>
  );
}