'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Users,
  UserPlus,
  Search,
  Filter,
  MoreHorizontal,
  Shield,
  Truck,
  Settings,
  Activity,
  Edit,
  Trash2,
  Eye,
  FileText,
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  role:
    | 'service_manager'
    | 'service_coordinator'
    | 'executive'
    | 'document_controller'
    | 'hire_desk_controller'
    | 'logistic_coordinator'
    | 'technician'
    | 'mechanic'
    | 'driver'
    | 'operator'
    | 'store_manager'
    | 'store_coordinator'
    | 'store_data_entry';
  status: 'active' | 'inactive' | 'pending';
  lastActive: string;
  vehiclesAssigned?: number;
  department: string;
  phone: string;
}

const initialUsers: User[] = [
  {
    id: '1',
    name: 'John Anderson',
    email: 'john.anderson@fleetco.com',
    role: 'service_manager',
    status: 'active',
    lastActive: '2 minutes ago',
    department: 'Management',
    phone: '+1 (555) 123-4567',
  },
  {
    id: '2',
    name: 'Sarah Mitchell',
    email: 'sarah.mitchell@fleetco.com',
    role: 'service_coordinator',
    status: 'active',
    lastActive: '1 hour ago',
    vehiclesAssigned: 24,
    department: 'Operations',
    phone: '+1 (555) 234-5678',
  },
  {
    id: '3',
    name: 'Mike Johnson',
    email: 'mike.johnson@fleetco.com',
    role: 'driver',
    status: 'active',
    lastActive: '3 hours ago',
    vehiclesAssigned: 1,
    department: 'Transportation',
    phone: '+1 (555) 345-6789',
  },
  {
    id: '4',
    name: 'Lisa Chen',
    email: 'lisa.chen@fleetco.com',
    role: 'technician',
    status: 'inactive',
    lastActive: '2 days ago',
    department: 'Maintenance',
    phone: '+1 (555) 456-7890',
  },
  {
    id: '5',
    name: 'David Rodriguez',
    email: 'david.rodriguez@fleetco.com',
    role: 'operator',
    status: 'pending',
    lastActive: 'Never',
    department: 'Transportation',
    phone: '+1 (555) 567-8901',
  },
];

const roleConfig = {
  service_manager: { label: 'Service Manager', color: 'bg-red-100 text-red-800', icon: Shield },
  service_coordinator: { label: 'Service Coordinator', color: 'bg-blue-100 text-blue-800', icon: Users },
  executive: { label: 'Executive', color: 'bg-purple-100 text-purple-800', icon: Shield },
  document_controller: { label: 'Document Controller', color: 'bg-indigo-100 text-indigo-800', icon: FileText },
  hire_desk_controller: { label: 'Hire Desk Controller', color: 'bg-pink-100 text-pink-800', icon: Users },
  logistic_coordinator: { label: 'Logistic Coordinator', color: 'bg-cyan-100 text-cyan-800', icon: Truck },
  technician: { label: 'Technician', color: 'bg-orange-100 text-orange-800', icon: Settings },
  mechanic: { label: 'Mechanic', color: 'bg-yellow-100 text-yellow-800', icon: Settings },
  driver: { label: 'Driver', color: 'bg-green-100 text-green-800', icon: Users },
  operator: { label: 'Operator', color: 'bg-gray-100 text-gray-800', icon: Users },
  store_manager: { label: 'Store Manager', color: 'bg-teal-100 text-teal-800', icon: Users },
  store_coordinator: { label: 'Store Coordinator', color: 'bg-teal-100 text-teal-800', icon: Users },
  store_data_entry: { label: 'Store Data Entry', color: 'bg-teal-100 text-teal-800', icon: FileText },
};

const statusConfig = {
  active: { label: 'Active', color: 'bg-green-100 text-green-800' },
  inactive: { label: 'Inactive', color: 'bg-gray-100 text-gray-800' },
  pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
};

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  const stats = {
    total: users.length,
    active: users.filter((u) => u.status === 'active').length,
    pending: users.filter((u) => u.status === 'pending').length,
    roles: {
      service_manager: users.filter((u) => u.role === 'service_manager').length,
      service_coordinator: users.filter((u) => u.role === 'service_coordinator').length,
      driver: users.filter((u) => u.role === 'driver').length,
      technician: users.filter((u) => u.role === 'technician').length,
    },
  };

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
              <p className="text-gray-600 mt-1">Manage user access and permissions for your fleet operations</p>
            </div>
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add User
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Add New User</DialogTitle>
                  <DialogDescription>Create a new user account for fleet management access.</DialogDescription>
                </DialogHeader>
                <UserForm onClose={() => setIsCreateDialogOpen(false)} />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Users</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-full">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Users</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.active}</p>
                </div>
                <div className="p-3 bg-green-100 rounded-full">
                  <Activity className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Pending Approval</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.pending}</p>
                </div>
                <div className="p-3 bg-yellow-100 rounded-full">
                  <Shield className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Service Coordinators</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.roles.service_coordinator}</p>
                </div>
                <div className="p-3 bg-purple-100 rounded-full">
                  <Truck className="h-6 w-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search users by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="service_manager">Service Manager</SelectItem>
                  <SelectItem value="service_coordinator">Service Coordinator</SelectItem>
                  <SelectItem value="executive">Executive</SelectItem>
                  <SelectItem value="document_controller">Document Controller</SelectItem>
                  <SelectItem value="hire_desk_controller">Hire Desk Controller</SelectItem>
                  <SelectItem value="logistic_coordinator">Logistic Coordinator</SelectItem>
                  <SelectItem value="store_manager">Store Manager</SelectItem>
                  <SelectItem value="store_coordinator">Store Coordinator</SelectItem>
                  <SelectItem value="store_data_entry">Store Data Entry</SelectItem>
                  <SelectItem value="technician">Technician</SelectItem>
                  <SelectItem value="mechanic">Mechanic</SelectItem>
                  <SelectItem value="driver">Driver</SelectItem>
                  <SelectItem value="operator">Operator</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Users Table */}
        <Card>
          <CardHeader>
            <CardTitle>Users ({filteredUsers.length})</CardTitle>
            <CardDescription>Manage user accounts, roles, and permissions for fleet operations.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Last Active</TableHead>
                    <TableHead>Vehicles</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.map((user) => {
                    const RoleIcon = roleConfig[user.role].icon;
                    return (
                      <TableRow key={user.id} className="hover:bg-gray-50">
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                              {user.name.split(' ').map((n) => n[0]).join('')}
                            </div>
                            <div>
                              <div className="font-medium text-gray-900">{user.name}</div>
                              <div className="text-sm text-gray-500">{user.email}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={roleConfig[user.role].color}>
                            <RoleIcon className="h-3 w-3 mr-1" />
                            {roleConfig[user.role].label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={statusConfig[user.status].color}>
                            {statusConfig[user.status].label}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-gray-600">{user.department}</TableCell>
                        <TableCell className="text-gray-600">{user.lastActive}</TableCell>
                        <TableCell className="text-gray-600">
                          {user.vehiclesAssigned ? user.vehiclesAssigned : '—'}
                        </TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuItem onClick={() => setSelectedUser(user)}>
                                <Eye className="h-4 w-4 mr-2" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit User
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-red-600">
                                <Trash2 className="h-4 w-4 mr-2" />
                                Delete User
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* User Details Dialog */}
      {selectedUser && (
        <UserDetailsDialog user={selectedUser} isOpen={!!selectedUser} onClose={() => setSelectedUser(null)} />
      )}
    </div>
  );
}

interface UserFormProps {
  onClose: () => void;
  user?: User;
}

function UserForm({ onClose, user }: UserFormProps) {
  return (
    <form className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="firstName">First Name</Label>
          <Input id="firstName" placeholder="John" />
        </div>
        <div>
          <Label htmlFor="lastName">Last Name</Label>
          <Input id="lastName" placeholder="Doe" />
        </div>
      </div>

      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="john.doe@company.com" />
      </div>

      <div>
        <Label htmlFor="phone">Phone Number</Label>
        <Input id="phone" placeholder="+1 (555) 123-4567" />
      </div>

      <div>
        <Label htmlFor="role">Role</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Select a role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="service_manager">Service Manager</SelectItem>
            <SelectItem value="service_coordinator">Service Coordinator</SelectItem>
            <SelectItem value="executive">Executive</SelectItem>
            <SelectItem value="document_controller">Document Controller</SelectItem>
            <SelectItem value="hire_desk_controller">Hire Desk Controller</SelectItem>
            <SelectItem value="logistic_coordinator">Logistic Coordinator</SelectItem>
            <SelectItem value="store_manager">Store Manager</SelectItem>
            <SelectItem value="store_coordinator">Store Coordinator</SelectItem>
            <SelectItem value="store_data_entry">Store Data Entry</SelectItem>
            <SelectItem value="technician">Technician</SelectItem>
            <SelectItem value="mechanic">Mechanic</SelectItem>
            <SelectItem value="driver">Driver</SelectItem>
            <SelectItem value="operator">Operator</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label htmlFor="department">Department</Label>
        <Input id="department" placeholder="Operations" />
      </div>

      <div className="flex items-center space-x-2">
        <Switch id="sendEmail" />
        <Label htmlFor="sendEmail">Send welcome email</Label>
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
          Create User
        </Button>
      </div>
    </form>
  );
}

interface UserDetailsDialogProps {
  user: User;
  isOpen: boolean;
  onClose: () => void;
}

function UserDetailsDialog({ user, isOpen, onClose }: UserDetailsDialogProps) {
  const RoleIcon = roleConfig[user.role].icon;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>User Details</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
              {user.name.split(' ').map((n) => n[0]).join('')}
            </div>
            <div>
              <h3 className="text-xl font-semibold">{user.name}</h3>
              <p className="text-gray-600">{user.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="text-sm font-medium text-gray-600">Role</Label>
              <div className="mt-1">
                <Badge variant="outline" className={roleConfig[user.role].color}>
                  <RoleIcon className="h-3 w-3 mr-1" />
                  {roleConfig[user.role].label}
                </Badge>
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-600">Status</Label>
              <div className="mt-1">
                <Badge variant="outline" className={statusConfig[user.status].color}>
                  {statusConfig[user.status].label}
                </Badge>
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-600">Department</Label>
              <p className="mt-1 text-gray-900">{user.department}</p>
            </div>
            <div>
              <Label className="text-sm font-medium text-gray-600">Phone</Label>
              <p className="mt-1 text-gray-900">{user.phone}</p>
            </div>
          </div>

          {user.vehiclesAssigned && (
            <div>
              <Label className="text-sm font-medium text-gray-600">Vehicles Assigned</Label>
              <p className="mt-1 text-gray-900">{user.vehiclesAssigned}</p>
            </div>
          )}

          <div>
            <Label className="text-sm font-medium text-gray-600">Last Active</Label>
            <p className="mt-1 text-gray-900">{user.lastActive}</p>
          </div>
        </div>

        <div className="flex justify-end space-x-2 pt-4">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Edit className="h-4 w-4 mr-2" />
            Edit User
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
