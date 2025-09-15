import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Input } from '../ui/input';
import { type Issue, categoryIcons, priorityColors, statusColors, departments } from './mockData';
import { 
  MapPin, 
  User, 
  Phone, 
  Mail, 
  Calendar, 
  Clock, 
  MessageSquare, 
  Camera, 
  Play, 
  Image,
  UserCheck
} from 'lucide-react';
import { toast } from 'sonner';

interface IssueModalProps {
  issue: Issue;
  onClose: () => void;
  onUpdate: (issue: Issue) => void;
}

export function IssueModal({ issue, onClose, onUpdate }: IssueModalProps) {
  const [status, setStatus] = useState(issue.status);
  const [department, setDepartment] = useState(issue.department || 'unassigned');
  const [priority, setPriority] = useState(issue.priority);
  const [notes, setNotes] = useState('');
  const [estimatedResolution, setEstimatedResolution] = useState(
    issue.estimatedResolution ? issue.estimatedResolution.toISOString().split('T')[0] : ''
  );

  const handleUpdate = () => {
    const updatedIssue: Issue = {
      ...issue,
      status,
      priority,
      department: department === 'unassigned' ? undefined : department,
      estimatedResolution: estimatedResolution ? new Date(estimatedResolution) : undefined,
      updatedAt: new Date(),
      // Add assignment info if department is being set for the first time
      ...(department && department !== 'unassigned' && !issue.department && {
        assignedAt: new Date(),
        assignedBy: 'Admin' // In real app, this would be current user
      })
    };
    onUpdate(updatedIssue);
    toast.success(`Issue ${issue.referenceId} has been updated`);
    onClose();
  };

  const daysOld = Math.floor((new Date().getTime() - issue.createdAt.getTime()) / (1000 * 60 * 60 * 24));

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{categoryIcons[issue.category]}</span>
              <span>{issue.title}</span>
            </div>
            <Badge variant="outline" className="text-xs">
              {issue.referenceId}
            </Badge>
          </DialogTitle>
          <DialogDescription>
            View and manage citizen-reported issue details, assignment, and resolution status.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Status and Priority */}
          <div className="flex space-x-4">
            <Badge className={priorityColors[issue.priority]} variant="secondary">
              {issue.priority} priority
            </Badge>
            <Badge className={statusColors[issue.status]} variant="outline">
              {issue.status}
            </Badge>
            <Badge variant="outline">
              {daysOld} {daysOld === 1 ? 'day' : 'days'} old
            </Badge>
            {issue.department && (
              <Badge variant="secondary">
                <UserCheck className="h-3 w-3 mr-1" />
                {issue.department}
              </Badge>
            )}
          </div>

          {/* Description */}
          <div>
            <h4 className="mb-2">Description</h4>
            <p className="text-muted-foreground text-sm bg-muted p-3 rounded-lg">
              {issue.description}
            </p>
          </div>

          {/* Submitted Media */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {issue.imageUrl && (
              <div>
                <h4 className="mb-3 flex items-center gap-2">
                  <Image className="h-4 w-4" />
                  Photo Evidence
                </h4>
                <div className="border rounded-lg p-4 bg-muted/50">
                  <div className="flex items-center justify-center h-32 bg-white rounded border-2 border-dashed">
                    <div className="text-center">
                      <Camera className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                      <p className="text-xs text-muted-foreground">Submitted photo</p>
                      <p className="text-xs text-muted-foreground">({issue.imageUrl.split('/').pop()})</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {issue.voiceRecordingUrl && (
              <div>
                <h4 className="mb-3 flex items-center gap-2">
                  <Play className="h-4 w-4" />
                  Voice Recording
                </h4>
                <div className="border rounded-lg p-4 bg-muted/50">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full">
                      <Play className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm">Voice description</p>
                      <p className="text-xs text-muted-foreground">{issue.voiceRecordingUrl}</p>
                      <Button variant="outline" size="sm" className="mt-2">
                        <Play className="h-3 w-3 mr-1" />
                        Play Recording
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Location and Reporter Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="mb-3">Location Details</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{issue.location.address}</span>
                </div>
                <div className="text-muted-foreground">
                  GPS: {issue.location.lat.toFixed(6)}, {issue.location.lng.toFixed(6)}
                </div>
                <Button variant="outline" size="sm" className="mt-2">
                  <MapPin className="h-3 w-3 mr-1" />
                  View on Map
                </Button>
              </div>
            </div>

            <div>
              <h4 className="mb-3">Citizen Reporter</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span>{issue.reportedBy.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{issue.reportedBy.email}</span>
                </div>
                {issue.reportedBy.phone && (
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{issue.reportedBy.phone}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div>
            <h4 className="mb-3">Issue Timeline</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 text-sm">
                    <Calendar className="h-4 w-4 text-blue-600" />
                    <span className="font-medium">Issue Reported</span>
                    <span className="text-muted-foreground">{issue.createdAt.toLocaleString()}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Citizen submitted issue via mobile app
                  </p>
                </div>
              </div>

              {issue.assignedAt && (
                <div className="flex items-start space-x-3 p-3 bg-green-50 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 text-sm">
                      <UserCheck className="h-4 w-4 text-green-600" />
                      <span className="font-medium">Assigned to {issue.department}</span>
                      <span className="text-muted-foreground">{issue.assignedAt.toLocaleString()}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      By {issue.assignedBy}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-2 h-2 bg-gray-400 rounded-full mt-2"></div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 text-sm">
                    <Clock className="h-4 w-4 text-gray-600" />
                    <span className="font-medium">Last Updated</span>
                    <span className="text-muted-foreground">{issue.updatedAt.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {issue.estimatedResolution && (
                <div className="flex items-start space-x-3 p-3 bg-purple-50 rounded-lg">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 text-sm">
                      <Clock className="h-4 w-4 text-purple-600" />
                      <span className="font-medium">Estimated Resolution</span>
                      <span className="text-muted-foreground">{issue.estimatedResolution.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Assignment and Status Updates */}
          <div className="space-y-4 p-4 bg-muted rounded-lg">
            <h4>Municipal Admin Actions</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm mb-2 block">Status</label>
                <Select value={status} onValueChange={(value) => setStatus(value as Issue['status'])}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="assigned">Assigned</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm mb-2 block">Priority</label>
                <Select value={priority} onValueChange={(value) => setPriority(value as Issue['priority'])}>
                  <SelectTrigger>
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

              <div>
                <label className="text-sm mb-2 block">Assign to Department</label>
                <Select value={department} onValueChange={setDepartment}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unassigned">Unassigned</SelectItem>
                    {departments.map((dept) => (
                      <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm mb-2 block">Estimated Resolution Date</label>
                <Input
                  type="date"
                  value={estimatedResolution}
                  onChange={(e) => setEstimatedResolution(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="text-sm mb-2 block">Internal Notes</label>
              <Textarea
                placeholder="Add internal notes about this issue for department staff..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleUpdate}>
              Update Issue
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}