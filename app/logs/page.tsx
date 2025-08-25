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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  FileText,
  Search,
  Filter,
  Download,
  AlertTriangle,
  Info,
  CheckCircle,
  XCircle,
  Clock,
} from 'lucide-react';

interface SystemLog {
  id: string;
  timestamp: string;
  level: 'info' | 'warning' | 'error' | 'success';
  category: string;
  message: string;
  user?: string;
  ip?: string;
}

const systemLogs: SystemLog[] = [
  {
    id: '1',
    timestamp: '2024-01-15 14:32:15',
    level: 'info',
    category: 'Authentication',
    message: 'User login successful',
    user: 'john.anderson@fleetco.com',
    ip: '192.168.1.100'
  },
  {
    id: '2',
    timestamp: '2024-01-15 14:28:42',
    level: 'warning',
    category: 'System',
    message: 'High memory usage detected (85%)',
    ip: 'server-01'
  },
  {
    id: '3',
    timestamp: '2024-01-15 14:25:18',
    level: 'error',
    category: 'Database',
    message: 'Connection timeout to primary database',
    ip: 'db-server-01'
  },
  {
    id: '4',
    timestamp: '2024-01-15 14:20:33',
    level: 'success',
    category: 'Backup',
    message: 'Daily backup completed successfully',
    ip: 'backup-server'
  },
  {
    id: '5',
    timestamp: '2024-01-15 14:15:07',
    level: 'info',
    category: 'User Management',
    message: 'New user account created',
    user: 'admin@fleetco.com',
    ip: '192.168.1.101'
  },
  {
    id: '6',
    timestamp: '2024-01-15 14:10:22',
    level: 'warning',
    category: 'Security',
    message: 'Multiple failed login attempts detected',
    ip: '203.0.113.45'
  },
  {
    id: '7',
    timestamp: '2024-01-15 14:05:55',
    level: 'info',
    category: 'API',
    message: 'Fleet data synchronization completed',
    ip: 'api-server'
  },
  {
    id: '8',
    timestamp: '2024-01-15 14:00:12',
    level: 'error',
    category: 'Payment',
    message: 'Payment processing failed for invoice INV-002',
    user: 'billing@fleetco.com'
  }
];

const levelConfig = {
  info: { label: 'Info', color: 'bg-blue-100 text-blue-800', icon: Info },
  warning: { label: 'Warning', color: 'bg-yellow-100 text-yellow-800', icon: AlertTriangle },
  error: { label: 'Error', color: 'bg-red-100 text-red-800', icon: XCircle },
  success: { label: 'Success', color: 'bg-green-100 text-green-800', icon: CheckCircle }
};

export default function SystemLogsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const filteredLogs = systemLogs.filter(log => {
    const matchesSearch = log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (log.user && log.user.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesLevel = levelFilter === 'all' || log.level === levelFilter;
    const matchesCategory = categoryFilter === 'all' || log.category === categoryFilter;
    
    return matchesSearch && matchesLevel && matchesCategory;
  });

  const stats = {
    total: systemLogs.length,
    errors: systemLogs.filter(log => log.level === 'error').length,
    warnings: systemLogs.filter(log => log.level === 'warning').length,
    info: systemLogs.filter(log => log.level === 'info').length
  };

  const categories = [...new Set(systemLogs.map(log => log.category))];

  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">System Logs</h1>
              <p className="text-gray-600 mt-1">Monitor system activities and troubleshoot issues</p>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Download className="h-4 w-4 mr-2" />
              Export Logs
            </Button>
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
                  <p className="text-sm font-medium text-gray-600">Total Logs</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
                </div>
                <div className="p-3 bg-blue-100 rounded-full">
                  <FileText className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Errors</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.errors}</p>
                </div>
                <div className="p-3 bg-red-100 rounded-full">
                  <XCircle className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Warnings</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.warnings}</p>
                </div>
                <div className="p-3 bg-yellow-100 rounded-full">
                  <AlertTriangle className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Info Logs</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.info}</p>
                </div>
                <div className="p-3 bg-green-100 rounded-full">
                  <Info className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search logs by message, category, or user..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={levelFilter} onValueChange={setLevelFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="error">Error</SelectItem>
                  <SelectItem value="warning">Warning</SelectItem>
                  <SelectItem value="info">Info</SelectItem>
                  <SelectItem value="success">Success</SelectItem>
                </SelectContent>
              </Select>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Logs Table */}
        <Card>
          <CardHeader>
            <CardTitle>System Logs ({filteredLogs.length})</CardTitle>
            <CardDescription>
              Real-time system activity logs and error tracking.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Level</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Message</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Source</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLogs.map((log) => {
                    const LevelIcon = levelConfig[log.level].icon;
                    return (
                      <TableRow key={log.id} className="hover:bg-gray-50">
                        <TableCell className="font-mono text-sm">
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 text-gray-400 mr-2" />
                            {log.timestamp}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={levelConfig[log.level].color}>
                            <LevelIcon className="h-3 w-3 mr-1" />
                            {levelConfig[log.level].label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="bg-gray-100 text-gray-800">
                            {log.category}
                          </Badge>
                        </TableCell>
                        <TableCell className="max-w-md">
                          <p className="truncate" title={log.message}>{log.message}</p>
                        </TableCell>
                        <TableCell className="text-gray-600">
                          {log.user || '—'}
                        </TableCell>
                        <TableCell className="text-gray-600 font-mono text-sm">
                          {log.ip || '—'}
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
    </div>
  );
}