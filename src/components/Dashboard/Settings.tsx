import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Switch } from '../ui/switch';
import { Textarea } from '../ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Separator } from '../ui/separator';
import { Badge } from '../ui/badge';
import { 
  User, 
  Bell, 
  Shield, 
  Globe, 
  Database, 
  Mail, 
  Phone, 
  Building, 
  MapPin,
  Clock,
  Users,
  Settings as SettingsIcon,
  Download,
  Upload,
  Trash2,
  RefreshCw,
  LogOut,
  ArrowLeft
} from 'lucide-react';
import { toast } from 'sonner';
import type { User as UserType } from '../Auth/userData';

interface SettingsProps {
  currentUser: UserType;
  onLogout: () => void;
  onBack?: () => void;
}

export function Settings({ currentUser, onLogout, onBack }: SettingsProps) {
  const [profile, setProfile] = useState({
    name: currentUser.name,
    email: currentUser.email,
    phone: '(555) 123-4567',
    department: currentUser.department,
    role: currentUser.role === 'admin' ? 'System Administrator' : 'Department Staff',
    employeeId: currentUser.employeeId
  });

  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    smsAlerts: false,
    urgentOnly: false,
    dailyReports: true,
    weeklyReports: true,
    assignmentNotifications: true,
    statusUpdates: true,
    deadlineReminders: true
  });

  const [system, setSystem] = useState({
    autoAssignment: true,
    defaultPriority: 'medium',
    autoEscalation: true,
    escalationTime: '24',
    workingHours: '8:00 AM - 6:00 PM',
    timezone: 'EST',
    language: 'English',
    theme: 'light'
  });

  const [security, setSecurity] = useState({
    twoFactorAuth: false,
    sessionTimeout: '60',
    passwordExpiry: '90',
    loginAttempts: '3'
  });

  const handleSaveProfile = () => {
    toast.success('Profile updated successfully');
  };

  const handleSaveNotifications = () => {
    toast.success('Notification preferences saved');
  };

  const handleSaveSystem = () => {
    toast.success('System settings updated');
  };

  const handleSaveSecurity = () => {
    toast.success('Security settings updated');
  };

  const handleExportData = () => {
    toast.success('Data export initiated - you will receive an email when ready');
  };

  const handleBackupData = () => {
    toast.success('Backup created successfully');
  };

  return (
    <div className="p-6 h-screen overflow-y-auto">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {onBack && (
              <Button variant="ghost" onClick={onBack} className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Button>
            )}
            <div>
              <h2 className="mb-2">Settings</h2>
              <p className="text-muted-foreground">Manage your account, notifications, and system preferences</p>
            </div>
          </div>
          <Button variant="outline" onClick={onLogout} className="flex items-center gap-2">
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="system" className="flex items-center gap-2">
            <SettingsIcon className="h-4 w-4" />
            System
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Security
          </TabsTrigger>
          <TabsTrigger value="data" className="flex items-center gap-2">
            <Database className="h-4 w-4" />
            Data
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={profile.name}
                    onChange={(e) => setProfile({...profile, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="employeeId">Employee ID</Label>
                  <Input
                    id="employeeId"
                    value={profile.employeeId}
                    onChange={(e) => setProfile({...profile, employeeId: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({...profile, email: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={profile.phone}
                    onChange={(e) => setProfile({...profile, phone: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                  {currentUser.role === 'admin' ? (
                    <Select value={profile.department} onValueChange={(value) => setProfile({...profile, department: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Administration">Administration</SelectItem>
                        <SelectItem value="Public Works">Public Works</SelectItem>
                        <SelectItem value="Sanitation">Sanitation</SelectItem>
                        <SelectItem value="Water & Utilities">Water & Utilities</SelectItem>
                        <SelectItem value="Parks & Recreation">Parks & Recreation</SelectItem>
                        <SelectItem value="Transportation">Transportation</SelectItem>
                        <SelectItem value="Safety & Security">Safety & Security</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <Input
                      id="department"
                      value={profile.department}
                      disabled
                      className="bg-muted"
                    />
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Select value={profile.role} onValueChange={(value) => setProfile({...profile, role: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Municipal Officer">Municipal Officer</SelectItem>
                      <SelectItem value="Department Head">Department Head</SelectItem>
                      <SelectItem value="Field Supervisor">Field Supervisor</SelectItem>
                      <SelectItem value="System Administrator">System Administrator</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button onClick={handleSaveProfile} className="w-full md:w-auto">
                Save Profile Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="text-sm">Communication Channels</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4" />
                      <Label htmlFor="email-alerts">Email Notifications</Label>
                    </div>
                    <Switch
                      id="email-alerts"
                      checked={notifications.emailAlerts}
                      onCheckedChange={(checked) => setNotifications({...notifications, emailAlerts: checked})}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4" />
                      <Label htmlFor="sms-alerts">SMS Notifications</Label>
                    </div>
                    <Switch
                      id="sms-alerts"
                      checked={notifications.smsAlerts}
                      onCheckedChange={(checked) => setNotifications({...notifications, smsAlerts: checked})}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="text-sm">Issue Notifications</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="urgent-only">Urgent Issues Only</Label>
                    <Switch
                      id="urgent-only"
                      checked={notifications.urgentOnly}
                      onCheckedChange={(checked) => setNotifications({...notifications, urgentOnly: checked})}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="assignments">Assignment Notifications</Label>
                    <Switch
                      id="assignments"
                      checked={notifications.assignmentNotifications}
                      onCheckedChange={(checked) => setNotifications({...notifications, assignmentNotifications: checked})}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="status-updates">Status Updates</Label>
                    <Switch
                      id="status-updates"
                      checked={notifications.statusUpdates}
                      onCheckedChange={(checked) => setNotifications({...notifications, statusUpdates: checked})}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="deadline-reminders">Deadline Reminders</Label>
                    <Switch
                      id="deadline-reminders"
                      checked={notifications.deadlineReminders}
                      onCheckedChange={(checked) => setNotifications({...notifications, deadlineReminders: checked})}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="text-sm">Reports</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="daily-reports">Daily Summary Reports</Label>
                    <Switch
                      id="daily-reports"
                      checked={notifications.dailyReports}
                      onCheckedChange={(checked) => setNotifications({...notifications, dailyReports: checked})}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="weekly-reports">Weekly Performance Reports</Label>
                    <Switch
                      id="weekly-reports"
                      checked={notifications.weeklyReports}
                      onCheckedChange={(checked) => setNotifications({...notifications, weeklyReports: checked})}
                    />
                  </div>
                </div>
              </div>

              <Button onClick={handleSaveNotifications} className="w-full md:w-auto">
                Save Notification Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* System Tab */}
        <TabsContent value="system" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <SettingsIcon className="h-5 w-5" />
                System Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="text-sm">Issue Management</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="auto-assignment">Auto-Assignment</Label>
                      <Switch
                        id="auto-assignment"
                        checked={system.autoAssignment}
                        onCheckedChange={(checked) => setSystem({...system, autoAssignment: checked})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="default-priority">Default Priority Level</Label>
                      <Select value={system.defaultPriority} onValueChange={(value) => setSystem({...system, defaultPriority: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm">Escalation</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="auto-escalation">Auto-Escalation</Label>
                      <Switch
                        id="auto-escalation"
                        checked={system.autoEscalation}
                        onCheckedChange={(checked) => setSystem({...system, autoEscalation: checked})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="escalation-time">Escalation Time (hours)</Label>
                      <Input
                        id="escalation-time"
                        value={system.escalationTime}
                        onChange={(e) => setSystem({...system, escalationTime: e.target.value})}
                        placeholder="24"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm">Working Hours</h4>
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label htmlFor="working-hours">Business Hours</Label>
                      <Input
                        id="working-hours"
                        value={system.workingHours}
                        onChange={(e) => setSystem({...system, workingHours: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="timezone">Timezone</Label>
                      <Select value={system.timezone} onValueChange={(value) => setSystem({...system, timezone: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="EST">Eastern (EST)</SelectItem>
                          <SelectItem value="CST">Central (CST)</SelectItem>
                          <SelectItem value="MST">Mountain (MST)</SelectItem>
                          <SelectItem value="PST">Pacific (PST)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm">Interface</h4>
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label htmlFor="language">Language</Label>
                      <Select value={system.language} onValueChange={(value) => setSystem({...system, language: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="English">English</SelectItem>
                          <SelectItem value="Spanish">Spanish</SelectItem>
                          <SelectItem value="French">French</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="theme">Theme</Label>
                      <Select value={system.theme} onValueChange={(value) => setSystem({...system, theme: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="light">Light</SelectItem>
                          <SelectItem value="dark">Dark</SelectItem>
                          <SelectItem value="system">System</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>

              <Button onClick={handleSaveSystem} className="w-full md:w-auto">
                Save System Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Security & Access Control
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="text-sm">Authentication</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="two-factor">Two-Factor Authentication</Label>
                      <Switch
                        id="two-factor"
                        checked={security.twoFactorAuth}
                        onCheckedChange={(checked) => setSecurity({...security, twoFactorAuth: checked})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="session-timeout">Session Timeout (minutes)</Label>
                      <Input
                        id="session-timeout"
                        value={security.sessionTimeout}
                        onChange={(e) => setSecurity({...security, sessionTimeout: e.target.value})}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm">Password Policy</h4>
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label htmlFor="password-expiry">Password Expiry (days)</Label>
                      <Input
                        id="password-expiry"
                        value={security.passwordExpiry}
                        onChange={(e) => setSecurity({...security, passwordExpiry: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="login-attempts">Max Login Attempts</Label>
                      <Input
                        id="login-attempts"
                        value={security.loginAttempts}
                        onChange={(e) => setSecurity({...security, loginAttempts: e.target.value})}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="text-sm">Password Management</h4>
                <div className="flex gap-3">
                  <Button variant="outline">Change Password</Button>
                  <Button variant="outline">Security Questions</Button>
                </div>
              </div>

              <Button onClick={handleSaveSecurity} className="w-full md:w-auto">
                Save Security Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Data Tab */}
        <TabsContent value="data" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Data Management
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="text-sm">Data Export</h4>
                  <div className="space-y-3">
                    <div className="text-sm text-muted-foreground">
                      Export your data for backup or analysis purposes
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" onClick={handleExportData} className="flex items-center gap-2">
                        <Download className="h-4 w-4" />
                        Export Issues Data
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm">System Backup</h4>
                  <div className="space-y-3">
                    <div className="text-sm text-muted-foreground">
                      Create system backups for data protection
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" onClick={handleBackupData} className="flex items-center gap-2">
                        <RefreshCw className="h-4 w-4" />
                        Create Backup
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="text-sm">Storage Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-center">
                        <div className="text-2xl">1,247</div>
                        <div className="text-sm text-muted-foreground">Total Issues</div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-center">
                        <div className="text-2xl">2.3 GB</div>
                        <div className="text-sm text-muted-foreground">Storage Used</div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4">
                      <div className="text-center">
                        <div className="text-2xl">89 days</div>
                        <div className="text-sm text-muted-foreground">Data Retention</div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="text-sm text-destructive">Danger Zone</h4>
                <div className="p-4 border border-destructive/20 rounded-lg bg-destructive/5">
                  <div className="space-y-3">
                    <div className="text-sm text-muted-foreground">
                      Permanently delete all your data. This action cannot be undone.
                    </div>
                    <Button variant="destructive" size="sm" className="flex items-center gap-2">
                      <Trash2 className="h-4 w-4" />
                      Delete All Data
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}