import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ComplaintForm } from '@/components/report/ComplaintForm';
import { FullBinReportForm } from '@/components/report/FullBinReportForm';

export default function ReportPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 font-headline">Report a Waste Issue</h1>
      <Tabs defaultValue="complaint">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="complaint">General Complaint</TabsTrigger>
          <TabsTrigger value="full-bin">Garbage Bin Full</TabsTrigger>
        </TabsList>
        <TabsContent value="complaint">
          <ComplaintForm />
        </TabsContent>
        <TabsContent value="full-bin">
          <FullBinReportForm />
        </TabsContent>
      </Tabs>
    </div>
  );
}
