'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Gift, Loader2, MapPin, Package, Star } from 'lucide-react';

import { getIncentiveRecommendations } from '@/lib/actions';
import type { IncentiveRecommendationsOutput } from '@/ai/flows/incentive-recommendations';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const formSchema = z.object({
  volume: z.coerce.number().positive({ message: 'Volume must be a positive number.' }),
  quality: z.string().min(2, 'Please describe the material quality.'),
  location: z.string().min(2, 'Please enter your location.'),
});

export default function IncentivesPage() {
  const [result, setResult] = useState<IncentiveRecommendationsOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      volume: 1,
      quality: 'Sorted plastics and cardboard',
      location: 'San Francisco, CA',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>>) {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await getIncentiveRecommendations({
        reportedVolume: values.volume,
        materialQuality: values.quality,
        userLocation: values.location,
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
    <div className="container mx-auto p-0">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold font-headline">Recycling Incentives</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Tell us about your recent recycling efforts to receive personalized discounts and special offers from local partners.
        </p>
      </div>

      <Card className="max-w-2xl mx-auto mb-8">
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="volume"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Recycled Volume (cubic meters)</FormLabel>
                      <div className="relative">
                        <Package className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input type="number" placeholder="e.g., 1.5" {...field} className="pl-10"/>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Location</FormLabel>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="City, State" {...field} className="pl-10"/>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="quality"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Material Quality & Type</FormLabel>
                    <div className="relative">
                      <Star className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input placeholder="e.g., Clean and sorted plastics" {...field} className="pl-10"/>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading} className="w-full">
                {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Finding Offers...</> : 'Get Recommendations'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {loading && (
        <div className="text-center">
          <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary" />
          <p className="text-muted-foreground mt-2">Searching for the best deals...</p>
        </div>
      )}

      {error && (
        <Alert variant="destructive" className="max-w-2xl mx-auto">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {result && result.recommendations.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-center mb-6">Your Recommended Offers</h2>
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {result.recommendations.map((rec, index) => (
              <Card key={index} className="flex flex-col">
                <CardHeader>
                  <CardTitle className="flex items-start gap-3">
                    <span className="p-2 bg-primary/10 rounded-full mt-1">
                      <Gift className="h-5 w-5 text-primary" />
                    </span>
                    {rec.offerName}
                  </CardTitle>
                  <CardDescription>{rec.sponsor}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-muted-foreground">{rec.offerDescription}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
      
       {result && result.recommendations.length === 0 && (
        <div className="text-center py-10">
          <p className="text-muted-foreground">No specific offers found based on your input. Try different criteria!</p>
        </div>
      )}
    </div>
  );
}
