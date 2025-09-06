import Link from 'next/link';
import { ArrowUpRight, Award, Gift, Recycle, Trash2 } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function Dashboard() {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Reward Points</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,250</div>
            <p className="text-xs text-muted-foreground">+50 since last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Complaints Raised</CardTitle>
            <Trash2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">25</div>
            <p className="text-xs text-muted-foreground">+3 in the last 24 hours</p>
          </CardContent>
        </Card>
        <Card className="col-span-1 md:col-span-2">
          <CardHeader>
              <CardTitle>Ready to make an impact?</CardTitle>
              <CardDescription>
                Report a waste issue or find recycling information.
              </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-4">
              <Button asChild className="w-full">
                <Link href="/dashboard/report">Report Waste</Link>
              </Button>
              <Button asChild variant="secondary" className="w-full">
                <Link href="/dashboard/recycling">Get Recycling Info</Link>
              </Button>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
              <CardTitle>Recent Complaints</CardTitle>
              <CardDescription>A list of your recently submitted complaints.</CardDescription>
            </div>
            <Button asChild size="sm" className="ml-auto gap-1">
              <Link href="/dashboard/report">
                Report New <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Location</TableHead>
                  <TableHead className="hidden xl:table-column">Type</TableHead>
                  <TableHead className="hidden xl:table-column">Status</TableHead>
                  <TableHead className="hidden md:table-cell">Date</TableHead>
                  <TableHead className="text-right">Points</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>
                    <div className="font-medium">Green Park</div>
                    <div className="hidden text-sm text-muted-foreground md:inline">Overflowing bin</div>
                  </TableCell>
                  <TableCell className="hidden xl:table-column">Full Bin</TableCell>
                  <TableCell className="hidden xl:table-column">
                    <Badge className="text-xs" variant="outline">
                      Resolved
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">2024-07-29</TableCell>
                  <TableCell className="text-right">+50</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <div className="font-medium">Downtown Square</div>
                    <div className="hidden text-sm text-muted-foreground md:inline">Illegal dumping</div>
                  </TableCell>
                  <TableCell className="hidden xl:table-column">General</TableCell>
                  <TableCell className="hidden xl:table-column">
                    <Badge className="text-xs" variant="outline">
                      In Progress
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">2024-07-28</TableCell>
                  <TableCell className="text-right">+50</TableCell>
                </TableRow>
                 <TableRow>
                  <TableCell>
                    <div className="font-medium">City Lake</div>
                    <div className="hidden text-sm text-muted-foreground md:inline">Littering</div>
                  </TableCell>
                  <TableCell className="hidden xl:table-column">General</TableCell>
                  <TableCell className="hidden xl:table-column">
                    <Badge className="text-xs" variant="outline">
                      Submitted
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">2024-07-30</TableCell>
                  <TableCell className="text-right">Pending</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Special Incentives</CardTitle>
            <CardDescription>Check out personalized offers for your recycling efforts.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-muted rounded-full">
                  <Gift className="h-6 w-6 text-primary" />
                </div>
                <div className="grid gap-1">
                  <p className="text-sm font-medium leading-none">Local Cafe Discount</p>
                  <p className="text-sm text-muted-foreground">Get 15% off your next coffee.</p>
                </div>
              </div>
               <div className="flex items-center gap-4">
                <div className="p-3 bg-muted rounded-full">
                  <Recycle className="h-6 w-6 text-primary" />
                </div>
                <div className="grid gap-1">
                  <p className="text-sm font-medium leading-none">Recycling Center Bonus</p>
                  <p className="text-sm text-muted-foreground">Extra credit for sorted plastics.</p>
                </div>
              </div>
              <Button asChild size="sm" className="w-full mt-2">
                <Link href="/dashboard/incentives">
                  View All Incentives <ArrowUpRight className="h-4 w-4 ml-1" />
                </Link>
              </Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
