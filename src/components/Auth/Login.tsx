import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';
import { Eye, EyeOff, Shield, Building2, Users, AlertCircle } from 'lucide-react';
import { type User, departments } from './userData';
import { toast } from 'sonner';

interface LoginProps {
  onLogin: (user: User) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [credentials, setCredentials] = useState({
    employeeId: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Import users dynamically to check credentials
    const { users } = await import('./userData');
    
    const user = users.find(u => 
      u.employeeId === credentials.employeeId && 
      u.password === credentials.password
    );

    if (user) {
      toast.success(`Welcome back, ${user.name}!`);
      onLogin(user);
    } else {
      setError('Invalid employee ID or password');
    }
    
    setIsLoading(false);
  };

  const handleDemoLogin = async (employeeId: string) => {
    setIsLoading(true);
    setError('');
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const { users } = await import('./userData');
    const user = users.find(u => u.employeeId === employeeId);
    
    if (user) {
      toast.success(`Welcome, ${user.name}!`);
      onLogin(user);
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Building2 className="h-12 w-12 text-primary mr-3" />
            <h1 className="text-3xl text-primary">CivicTracker</h1>
          </div>
          <p className="text-muted-foreground">Municipal Dashboard - Secure Access Portal</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Login Form */}
          <Card className="w-full">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <Shield className="h-5 w-5" />
                Staff Login
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="employeeId">Employee ID</Label>
                  <Input
                    id="employeeId"
                    placeholder="Enter your employee ID (e.g., ADMIN-001)"
                    value={credentials.employeeId}
                    onChange={(e) => setCredentials({...credentials, employeeId: e.target.value})}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={credentials.password}
                      onChange={(e) => setCredentials({...credentials, password: e.target.value})}
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? 'Signing In...' : 'Sign In'}
                </Button>
              </form>

              <div className="mt-6 pt-6 border-t">
                <p className="text-sm text-muted-foreground text-center mb-3">
                  For demo purposes, use these credentials:
                </p>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p><strong>Admin:</strong> ADMIN-001 / admin123</p>
                  <p><strong>Staff:</strong> PW-001 / staff123 (any department)</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Access Demo */}
          <Card className="w-full">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <Users className="h-5 w-5" />
                Quick Demo Access
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm mb-3">Main Administrator</h4>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => handleDemoLogin('ADMIN-001')}
                    disabled={isLoading}
                  >
                    <Shield className="h-4 w-4 mr-2" />
                    <div className="text-left">
                      <div className="text-sm">System Administrator</div>
                      <div className="text-xs text-muted-foreground">Full access to all departments</div>
                    </div>
                    <Badge className="ml-auto">Admin</Badge>
                  </Button>
                </div>

                <div>
                  <h4 className="text-sm mb-3">Department Staff</h4>
                  <div className="space-y-2">
                    {departments.map((dept) => (
                      <Button
                        key={dept.id}
                        variant="outline"
                        className="w-full justify-start"
                        onClick={() => handleDemoLogin(dept.staffId)}
                        disabled={isLoading}
                      >
                        <span className="text-2xl mr-2">{dept.icon}</span>
                        <div className="text-left">
                          <div className="text-sm">{dept.name}</div>
                          <div className="text-xs text-muted-foreground">{dept.staffId}</div>
                        </div>
                        <Badge variant="secondary" className="ml-auto">{dept.issueCount}</Badge>
                      </Button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <p className="text-xs text-blue-800">
                    <strong>Note:</strong> Department staff can only view and manage issues 
                    assigned to their specific department. The admin has full system access.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-8">
          <p className="text-xs text-muted-foreground">
            Secure municipal management system • Version 2.0.1
          </p>
        </div>
      </div>
    </div>
  );
}