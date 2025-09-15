import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import type { Issue, categoryIcons, priorityColors } from './mockData';
import { Bell, AlertTriangle, CheckCircle, Clock, User, MapPin, X, MessageSquare, ArrowLeft } from 'lucide-react';

interface NotificationItem {
  id: string;
  type: 'urgent_issue' | 'status_update' | 'assignment' | 'deadline' | 'system';
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  issueId?: string;
  priority: 'high' | 'medium' | 'low';
}

interface NotificationsProps {
  issues: Issue[];
  onIssueSelect: (issue: Issue) => void;
  onBack?: () => void;
}

export function Notifications({ issues, onIssueSelect, onBack }: NotificationsProps) {
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: '1',
      type: 'urgent_issue',
      title: 'New Urgent Issue Reported',
      message: 'Water main leak reported on Water Street - requires immediate attention',
      timestamp: new Date('2024-01-16T06:20:00'),
      isRead: false,
      issueId: '5',
      priority: 'high'
    },
    {
      id: '2',
      type: 'deadline',
      title: 'Issue Deadline Approaching',
      message: 'Pothole repair on Main Street is due for completion in 2 days',
      timestamp: new Date('2024-01-16T08:15:00'),
      isRead: false,
      issueId: '1',
      priority: 'medium'
    },
    {
      id: '3',
      type: 'status_update',
      title: 'Issue Status Updated',
      message: 'Trash bin overflow in Central Park has been resolved',
      timestamp: new Date('2024-01-15T16:30:00'),
      isRead: true,
      issueId: '3',
      priority: 'low'
    },
    {
      id: '4',
      type: 'assignment',
      title: 'New Issue Assignment',
      message: 'You have been assigned a new streetlight repair issue',
      timestamp: new Date('2024-01-15T14:45:00'),
      isRead: false,
      issueId: '2',
      priority: 'medium'
    },
    {
      id: '5',
      type: 'system',
      title: 'System Maintenance',
      message: 'Scheduled maintenance will occur tonight from 2:00 AM - 4:00 AM',
      timestamp: new Date('2024-01-15T10:00:00'),
      isRead: true,
      priority: 'low'
    },
    {
      id: '6',
      type: 'urgent_issue',
      title: 'Multiple Reports Received',
      message: 'Same pothole reported by 3 different citizens in the last hour',
      timestamp: new Date('2024-01-14T20:30:00'),
      isRead: true,
      issueId: '1',
      priority: 'high'
    }
  ]);

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const urgentCount = notifications.filter(n => n.priority === 'high' && !n.isRead).length;

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(notif => 
      notif.id === id ? { ...notif, isRead: true } : notif
    ));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(notif => ({ ...notif, isRead: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const handleNotificationClick = (notification: NotificationItem) => {
    if (!notification.isRead) {
      markAsRead(notification.id);
    }
    if (notification.issueId) {
      const issue = issues.find(i => i.id === notification.issueId);
      if (issue) {
        onIssueSelect(issue);
      }
    }
  };

  const getNotificationIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'urgent_issue':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'status_update':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'assignment':
        return <User className="h-5 w-5 text-blue-500" />;
      case 'deadline':
        return <Clock className="h-5 w-5 text-orange-500" />;
      case 'system':
        return <Bell className="h-5 w-5 text-gray-500" />;
      default:
        return <Bell className="h-5 w-5 text-gray-500" />;
    }
  };

  const getPriorityColor = (priority: NotificationItem['priority']) => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500 bg-red-50/50';
      case 'medium':
        return 'border-l-orange-500 bg-orange-50/50';
      case 'low':
        return 'border-l-green-500 bg-green-50/50';
      default:
        return 'border-l-gray-500 bg-gray-50/50';
    }
  };

  const formatTimeAgo = (timestamp: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - timestamp.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor((now.getTime() - timestamp.getTime()) / (1000 * 60));
      return `${diffInMinutes}m ago`;
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  };

  const unreadNotifications = notifications.filter(n => !n.isRead);
  const readNotifications = notifications.filter(n => n.isRead);

  return (
    <div className="p-6 h-screen overflow-hidden flex flex-col">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            {onBack && (
              <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Button>
            )}
            <div>
              <h2 className="mb-2">Notifications</h2>
              <p className="text-muted-foreground">Stay updated on civic issues and system updates</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {unreadCount > 0 && (
              <Button variant="outline" size="sm" onClick={markAllAsRead}>
                Mark all as read
              </Button>
            )}
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Unread</p>
                  <p className="text-2xl">{unreadCount}</p>
                </div>
                <Bell className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Urgent</p>
                  <p className="text-2xl">{urgentCount}</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total</p>
                  <p className="text-2xl">{notifications.length}</p>
                </div>
                <MessageSquare className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <Tabs defaultValue="unread" className="h-full flex flex-col">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="unread" className="relative">
              Unread
              {unreadCount > 0 && (
                <Badge variant="destructive" className="ml-2 h-5 w-5 p-0 text-xs">
                  {unreadCount}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="all">All Notifications</TabsTrigger>
          </TabsList>

          <TabsContent value="unread" className="flex-1 overflow-y-auto space-y-3">
            {unreadNotifications.length === 0 ? (
              <div className="text-center py-12">
                <Bell className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No unread notifications</p>
              </div>
            ) : (
              unreadNotifications.map((notification) => (
                <Card 
                  key={notification.id} 
                  className={`cursor-pointer hover:shadow-md transition-shadow border-l-4 ${getPriorityColor(notification.priority)}`}
                  onClick={() => handleNotificationClick(notification)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 flex-1">
                        {getNotificationIcon(notification.type)}
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="text-sm">{notification.title}</h4>
                            <div className="flex items-center space-x-2">
                              <span className="text-xs text-muted-foreground">
                                {formatTimeAgo(notification.timestamp)}
                              </span>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  deleteNotification(notification.id);
                                }}
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">{notification.message}</p>
                          <div className="flex items-center justify-between mt-2">
                            <Badge 
                              variant="secondary"
                              className={
                                notification.priority === 'high' ? 'bg-red-100 text-red-800' :
                                notification.priority === 'medium' ? 'bg-orange-100 text-orange-800' :
                                'bg-green-100 text-green-800'
                              }
                            >
                              {notification.priority} priority
                            </Badge>
                            {notification.issueId && (
                              <Badge variant="outline" className="text-xs">
                                {issues.find(i => i.id === notification.issueId)?.referenceId || `Issue #${notification.issueId}`}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="all" className="flex-1 overflow-y-auto space-y-3">
            {notifications.map((notification) => (
              <Card 
                key={notification.id} 
                className={`cursor-pointer hover:shadow-md transition-shadow border-l-4 ${
                  notification.isRead ? 'opacity-70' : ''
                } ${getPriorityColor(notification.priority)}`}
                onClick={() => handleNotificationClick(notification)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3 flex-1">
                      {getNotificationIcon(notification.type)}
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className={`text-sm ${notification.isRead ? '' : 'font-semibold'}`}>
                            {notification.title}
                            {!notification.isRead && (
                              <span className="ml-2 w-2 h-2 bg-blue-500 rounded-full inline-block"></span>
                            )}
                          </h4>
                          <div className="flex items-center space-x-2">
                            <span className="text-xs text-muted-foreground">
                              {formatTimeAgo(notification.timestamp)}
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-6 w-6 p-0"
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteNotification(notification.id);
                              }}
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground">{notification.message}</p>
                        <div className="flex items-center justify-between mt-2">
                          <Badge 
                            variant="secondary"
                            className={
                              notification.priority === 'high' ? 'bg-red-100 text-red-800' :
                              notification.priority === 'medium' ? 'bg-orange-100 text-orange-800' :
                              'bg-green-100 text-green-800'
                            }
                          >
                            {notification.priority} priority
                          </Badge>
                          {notification.issueId && (
                            <Badge variant="outline" className="text-xs">
                              {issues.find(i => i.id === notification.issueId)?.referenceId || `Issue #${notification.issueId}`}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}