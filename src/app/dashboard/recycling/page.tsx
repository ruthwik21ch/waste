'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Loader2, Recycle, Search } from 'lucide-react';

import { getRecyclingInformation } from '@/lib/actions';
import type { RecyclingInformationOutput } from '@/ai/flows/recycling-information';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Image from 'next/image';

const formSchema = z.object({
  material: z.string().min(2, {
    message: 'Material must be at least 2 characters.',
  }),
});

export default function RecyclingPage() {
  const [result, setResult] = useState<RecyclingInformationOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      material: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>>) {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await getRecyclingInformation({
        wasteMaterial: values.material,
        location: 'General',
      });
      setResult(res);
    } catch (e) {
      setError('An error occurred. Please try again.');
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Recycling Information</CardTitle>
            <CardDescription>
              Enter a type of waste material (e.g., plastic bottles, cardboard) to get recycling guidelines.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                  control={form.control}
                  name="material"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Waste Material</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input placeholder="e.g., Plastic Bottles" {...field} className="pl-10" />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={loading} className="w-full">
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Getting Guidelines...
                    </>
                  ) : (
                    'Search'
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-2">
        {loading && (
           <Card className="flex flex-col items-center justify-center p-8 min-h-[300px]">
            <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
            <p className="text-muted-foreground">Fetching recycling wisdom...</p>
          </Card>
        )}
        
        {error && (
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}

        {result && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Recycle className="h-6 w-6 text-primary" />
                Recycling Guidelines for: {form.getValues('material')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap">
                {result.guidelines}
              </div>
            </CardContent>
          </Card>
        )}

        {!loading && !result && !error && (
           <Card className="flex flex-col items-center justify-center p-8 min-h-[300px] border-dashed">
            <Image src="https://picsum.photos/300/200" width={300} height={200} alt="Recycling illustration" className="rounded-lg mb-4" data-ai-hint="recycling bins"/>
            <h3 className="text-lg font-semibold">Your Recycling Guide</h3>
            <p className="text-muted-foreground text-center">Results will appear here once you search for a material.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
