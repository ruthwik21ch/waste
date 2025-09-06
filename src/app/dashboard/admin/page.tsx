import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';

const complaints = [
  {
    id: '1',
    location: 'Downtown Square',
    type: 'Illegal dumping',
    status: 'In Progress',
    date: '2024-07-28',
    user: 'Liam Johnson',
  },
  {
    id: '2',
    location: 'City Lake',
    type: 'Littering',
    status: 'Submitted',
    date: '2024-07-30',
    user: 'Olivia Smith',
  },
  {
    id: '3',
    location: 'Oak Street Park',
    type: 'Overflowing bin',
    status: 'Submitted',
    date: '2024-07-31',
    user: 'Noah Brown',
  },
];

export default function AdminPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Admin Panel</CardTitle>
        <CardDescription>Manage and resolve user-submitted waste complaints.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="hidden w-[100px] sm:table-cell">
                <span className="sr-only">Id</span>
              </TableHead>
              <TableHead>User</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden md:table-cell">Date</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {complaints.map((complaint) => (
              <TableRow key={complaint.id}>
                <TableCell className="hidden sm:table-cell">{complaint.id}</TableCell>
                <TableCell className="font-medium">{complaint.user}</TableCell>
                <TableCell>
                    <div className="font-medium">{complaint.location}</div>
                    <div className="text-sm text-muted-foreground">{complaint.type}</div>
                </TableCell>
                <TableCell>
                  <Badge variant={complaint.status === 'Submitted' ? 'destructive' : 'outline'}>{complaint.status}</Badge>
                </TableCell>
                <TableCell className="hidden md:table-cell">{complaint.date}</TableCell>
                <TableCell>
                  <Button aria-haspopup="true" size="sm" variant="outline">
                    <CheckCircle className="h-3.5 w-3.5 mr-2" />
                    Mark as Resolved
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
