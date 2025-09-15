import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';
import { 
  ArrowLeft, 
  Search, 
  Filter, 
  UserCheck, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  MapPin,
  Play,
  Image,
  Calendar
} from 'lucide-react';
import { type Issue, statusColors, priorityColors, categoryIcons, departments } from './mockData';
import { toast } from 'sonner';

interface IssueAssignmentProps {
  issues: Issue[];
  onUpdateIssue: (issue: Issue) => void;
  onBack: () => void;
}

export function IssueAssignment({ issues, onUpdateIssue, onBack }: IssueAssignmentProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedPriority, setSelectedPriority] = useState<string>('all');

  // Filter issues based on search and filters
  const filteredIssues = issues.filter(issue => {
    const matchesSearch = issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         issue.referenceId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'all' || issue.department === selectedDepartment;
    const matchesStatus = selectedStatus === 'all' || issue.status === selectedStatus;
    const matchesPriority = selectedPriority === 'all' || issue.priority === selectedPriority;
    
    return matchesSearch && matchesDepartment && matchesStatus && matchesPriority;
  });

  const handleAssignIssue = (issueId: string, newDepartment: string) => {
    const issue = issues.find(i => i.id === issueId);
    if (!issue) return;

    const updatedIssue = {
      ...issue,
      department: newDepartment,
      status: 'assigned' as const,
      assignedAt: new Date(),
      assignedBy: 'Admin', // In a real app, this would be the current user
      updatedAt: new Date()
    };

    onUpdateIssue(updatedIssue);
    toast.success(`Issue ${issue.referenceId} assigned to ${newDepartment}`);
  };

  const handleStatusChange = (issueId: string, newStatus: string) => {
    const issue = issues.find(i => i.id === issueId);
    if (!issue) return;

    const updatedIssue = {
      ...issue,
      status: newStatus as Issue['status'],
      updatedAt: new Date()
    };

    onUpdateIssue(updatedIssue);
    toast.success(`Issue ${issue.referenceId} status updated to ${newStatus}`);
  };

  const handlePriorityChange = (issueId: string, newPriority: string) => {
    const issue = issues.find(i => i.id === issueId);
    if (!issue) return;

    const updatedIssue = {
      ...issue,
      priority: newPriority as Issue['priority'],
      updatedAt: new Date()
    };

    onUpdateIssue(updatedIssue);
    toast.success(`Issue ${issue.referenceId} priority updated to ${newPriority}`);
  };

  // Statistics
  const pendingIssues = issues.filter(issue => issue.status === 'pending');
  const assignedIssues = issues.filter(issue => issue.status === 'assigned');
  const overdueIssues = issues.filter(issue => 
    issue.estimatedResolution && new Date(issue.estimatedResolution) < new Date() && 
    issue.status !== 'resolved' && issue.status !== 'closed'
  );

  return (
    <div className="p-6 h-screen overflow-y-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-4 mb-4">
          <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
          <Separator orientation="vertical" className="h-6" />
          <div>
            <h2 className="mb-1">Issue Assignment & Management</h2>
            <p className="text-muted-foreground">Assign citizen-reported issues to departments and manage their progress</p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Issues</p>
                  <p className="text-2xl">{issues.length}</p>
                </div>
                <RefreshCw className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Assignment</p>
                  <p className="text-2xl text-orange-600">{pendingIssues.length}</p>
                </div>
                <UserCheck className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Assigned</p>
                  <p className="text-2xl text-blue-600">{assignedIssues.length}</p>
                </div>
                <Clock className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Resolved</p>
                  <p className="text-2xl text-green-600">{issues.filter(i => i.status === 'resolved').length}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <div className="space-y-2">
                <Label>Search Issues</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by title or ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Department</Label>
                <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    {departments.map(dept => (
                      <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="assigned">Assigned</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Priority</Label>
                <Select value={selectedPriority} onValueChange={setSelectedPriority}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Priorities</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>&nbsp;</Label>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedDepartment('all');
                    setSelectedStatus('all');
                    setSelectedPriority('all');
                  }}
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Clear Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Issues List */}
      <Card>
        <CardHeader>
          <CardTitle>Citizen-Reported Issues ({filteredIssues.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredIssues.map((issue) => (
              <div key={issue.id} className="border rounded-lg p-4 hover:bg-muted/50">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                  {/* Issue Info */}
                  <div className="lg:col-span-5">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{categoryIcons[issue.category]}</span>
                      <div className="space-y-2">
                        <div>
                          <h4 className="text-sm">{issue.title}</h4>
                          <Badge variant="outline" className="text-xs mt-1">
                            {issue.referenceId}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-2">{issue.description}</p>
                        
                        {/* Submission details */}
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            <span>{issue.location.address}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span>{issue.createdAt.toLocaleDateString()}</span>
                          </div>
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
                      </div>
                    </div>
                  </div>

                  {/* Reporter Info */}
                  <div className="lg:col-span-2">
                    <div className="text-xs text-muted-foreground mb-1">Reported By</div>
                    <div className="text-sm">{issue.reportedBy.name}</div>
                    <div className="text-xs text-muted-foreground">{issue.reportedBy.email}</div>
                    {issue.reportedBy.phone && (
                      <div className="text-xs text-muted-foreground">{issue.reportedBy.phone}</div>
                    )}
                  </div>

                  {/* Current Assignment */}
                  <div className="lg:col-span-2">
                    <div className="text-xs text-muted-foreground mb-1">Assignment</div>
                    <Badge variant={issue.department ? "secondary" : "outline"}>
                      {issue.department || "Unassigned"}
                    </Badge>
                    {issue.assignedAt && (
                      <div className="text-xs text-muted-foreground mt-1">
                        Assigned {issue.assignedAt.toLocaleDateString()}
                      </div>
                    )}
                  </div>

                  {/* Status & Priority */}
                  <div className="lg:col-span-1">
                    <div className="space-y-2">
                      <Badge className={statusColors[issue.status]} variant="outline">
                        {issue.status}
                      </Badge>
                      <Badge className={priorityColors[issue.priority]} variant="outline">
                        {issue.priority}
                      </Badge>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="lg:col-span-2">
                    <div className="space-y-2">
                      {issue.status === 'pending' && (
                        <Select
                          onValueChange={(value) => handleAssignIssue(issue.id, value)}
                        >
                          <SelectTrigger className="text-xs">
                            <SelectValue placeholder="Assign to Department" />
                          </SelectTrigger>
                          <SelectContent>
                            {departments.map(dept => (
                              <SelectItem key={dept} value={dept}>
                                <span className="text-xs">{dept}</span>
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                      
                      {issue.department && (
                        <div className="grid grid-cols-2 gap-1">
                          <Select
                            value={issue.status}
                            onValueChange={(value) => handleStatusChange(issue.id, value)}
                          >
                            <SelectTrigger className="text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="assigned">Assigned</SelectItem>
                              <SelectItem value="in-progress">In Progress</SelectItem>
                              <SelectItem value="resolved">Resolved</SelectItem>
                              <SelectItem value="closed">Closed</SelectItem>
                            </SelectContent>
                          </Select>

                          <Select
                            value={issue.priority}
                            onValueChange={(value) => handlePriorityChange(issue.id, value)}
                          >
                            <SelectTrigger className="text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="low">Low</SelectItem>
                              <SelectItem value="medium">Medium</SelectItem>
                              <SelectItem value="high">High</SelectItem>
                              <SelectItem value="urgent">Urgent</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {filteredIssues.length === 0 && (
              <div className="text-center py-8">
                <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg mb-2">No Issues Found</h3>
                <p className="text-muted-foreground">Try adjusting your search criteria or filters.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}