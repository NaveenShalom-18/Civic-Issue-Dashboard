import { useState } from 'react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { type Issue, categoryIcons, priorityColors, statusColors, departments } from './mockData';
import { Search, Filter, Eye, UserCheck, Clock, ArrowLeft } from 'lucide-react';

interface IssueListProps {
  issues: Issue[];
  onIssueSelect: (issue: Issue) => void;
  onUpdateIssue: (issue: Issue) => void;
  onBack?: () => void;
}

export function IssueList({ issues, onIssueSelect, onUpdateIssue, onBack }: IssueListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('created');

  const filteredAndSortedIssues = issues
    .filter(issue => {
      const matchesSearch = issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           issue.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           issue.location.address.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === 'all' || issue.category === filterCategory;
      const matchesStatus = filterStatus === 'all' || issue.status === filterStatus;
      const matchesPriority = filterPriority === 'all' || issue.priority === filterPriority;
      
      return matchesSearch && matchesCategory && matchesStatus && matchesPriority;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'created':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'priority':
          const priorityOrder = { urgent: 4, high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case 'status':
          return a.status.localeCompare(b.status);
        default:
          return 0;
      }
    });

  const handleStatusChange = (issue: Issue, newStatus: Issue['status']) => {
    const updatedIssue = {
      ...issue,
      status: newStatus,
      updatedAt: new Date()
    };
    onUpdateIssue(updatedIssue);
  };

  const handleAssignDepartment = (issue: Issue, department: string) => {
    const updatedIssue = {
      ...issue,
      assignedTo: {
        ...issue.assignedTo,
        department
      },
      updatedAt: new Date()
    };
    onUpdateIssue(updatedIssue);
  };

  return (
    <div className="p-6 h-screen overflow-hidden flex flex-col">
      <div className="mb-6">
        <div className="flex items-center gap-4 mb-4">
          {onBack && (
            <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
          )}
          <h2 className="mb-0">Issue Management</h2>
        </div>
        
        <div className="flex space-x-4 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search issues..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="pothole">Potholes</SelectItem>
              <SelectItem value="streetlight">Streetlights</SelectItem>
              <SelectItem value="trash">Trash</SelectItem>
              <SelectItem value="graffiti">Graffiti</SelectItem>
              <SelectItem value="water">Water</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="open">Open</SelectItem>
              <SelectItem value="in-progress">In Progress</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
              <SelectItem value="closed">Closed</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterPriority} onValueChange={setFilterPriority}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priorities</SelectItem>
              <SelectItem value="urgent">Urgent</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="created">Date Created</SelectItem>
              <SelectItem value="priority">Priority</SelectItem>
              <SelectItem value="status">Status</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Issue</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Reporter</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAndSortedIssues.map((issue) => (
              <TableRow key={issue.id} className="hover:bg-muted/50">
                <TableCell>
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{categoryIcons[issue.category]}</span>
                    <div>
                      <div className="flex items-center gap-2">
                        <div className="text-sm">{issue.title}</div>
                        <Badge variant="outline" className="text-xs">
                          {issue.referenceId}
                        </Badge>
                      </div>
                      <div className="text-xs text-muted-foreground truncate max-w-[200px]">
                        {issue.description}
                      </div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-sm">{issue.location.address}</TableCell>
                <TableCell>
                  <div className="text-sm">
                    <div>{issue.reportedBy.name}</div>
                    <div className="text-xs text-muted-foreground">{issue.reportedBy.email}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className={priorityColors[issue.priority]}>
                    {issue.priority}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Select 
                    value={issue.status} 
                    onValueChange={(value) => handleStatusChange(issue, value as Issue['status'])}
                  >
                    <SelectTrigger className="w-[120px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="open">Open</SelectItem>
                      <SelectItem value="in-progress">In Progress</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell>
                  <Select 
                    value={issue.assignedTo?.department || ''} 
                    onValueChange={(value) => handleAssignDepartment(issue, value)}
                  >
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Assign dept." />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className="text-sm">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-3 w-3" />
                    <span>{issue.createdAt.toLocaleDateString()}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onIssueSelect(issue)}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Showing {filteredAndSortedIssues.length} of {issues.length} issues
        </div>
      </div>
    </div>
  );
}