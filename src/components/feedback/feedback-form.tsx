'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Mic, Send } from 'lucide-react';

const feedbackFormSchema = z.object({
  message: z
    .string()
    .min(10, { message: 'Message must be at least 10 characters.' })
    .max(500, { message: 'Message must not exceed 500 characters.' }),
});

type FeedbackFormValues = z.infer<typeof feedbackFormSchema>;

export default function FeedbackForm() {
    const { toast } = useToast();

    const form = useForm<FeedbackFormValues>({
        resolver: zodResolver(feedbackFormSchema),
        defaultValues: {
        message: '',
        },
    });

    function onSubmit(data: FeedbackFormValues) {
        console.log('Feedback submitted:', data);
        toast({
        title: 'Feedback Submitted!',
        description: 'Thank you for your valuable feedback.',
        });
        form.reset();
    }

    return (
        <Card className="mt-8 shadow-lg">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <CardHeader>
                        <CardTitle className="font-headline">Your Message</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Feedback / Complaint</FormLabel>
                                <FormControl>
                                    <Textarea
                                        placeholder="Please describe your issue or suggestion in detail..."
                                        className="min-h-[150px] resize-y"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                        />
                        <div className="flex items-center gap-4">
                            <Button type="button" variant="outline" className="flex-1">
                                <Mic />
                                Record Voice Message
                            </Button>
                            <span className="text-sm text-muted-foreground">OR</span>
                            <span className="flex-1 text-left text-sm text-muted-foreground">Type above</span>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" size="lg" className="w-full">
                            <Send />
                            Submit
                        </Button>
                    </CardFooter>
                </form>
            </Form>
        </Card>
    );
}
