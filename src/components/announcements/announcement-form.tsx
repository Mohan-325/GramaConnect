'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Megaphone } from 'lucide-react';

const announcementFormSchema = z.object({
  title: z
    .string()
    .min(5, { message: 'Title must be at least 5 characters.' })
    .max(100, { message: 'Title must not exceed 100 characters.' }),
  content: z
    .string()
    .min(20, { message: 'Content must be at least 20 characters.' })
    .max(1000, { message: 'Content must not exceed 1000 characters.' }),
  imageUrl: z.string().url({ message: 'Please enter a valid URL.' }).optional().or(z.literal('')),
  imageHint: z.string().max(50, { message: 'Image hint must not exceed 50 characters.' }).optional(),
  isEmergency: z.boolean().default(false),
});

type AnnouncementFormValues = z.infer<typeof announcementFormSchema>;

export default function AnnouncementForm() {
    const { toast } = useToast();

    const form = useForm<AnnouncementFormValues>({
        resolver: zodResolver(announcementFormSchema),
        defaultValues: {
            title: '',
            content: '',
            imageUrl: '',
            imageHint: '',
            isEmergency: false,
        },
    });

    function onSubmit(data: AnnouncementFormValues) {
        console.log('New announcement created:', data);
        toast({
        title: 'Announcement Published!',
        description: 'The new announcement has been posted.',
        });
        form.reset();
    }

    return (
        <Card className="mt-8 shadow-lg">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <CardHeader>
                        <CardTitle className="font-headline">New Announcement</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <FormField
                            control={form.control}
                            name="title"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Title</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Enter the announcement title" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="content"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Content</FormLabel>
                                    <FormControl>
                                        <Textarea
                                            placeholder="Write the full announcement details here..."
                                            className="min-h-[150px]"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="imageUrl"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Image URL (Optional)</FormLabel>
                                    <FormControl>
                                        <Input placeholder="https://example.com/image.jpg" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="imageHint"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Image Hint (Optional)</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Two keywords, e.g. 'village meeting'" {...field} />
                                    </FormControl>
                                    <FormDescription>
                                        Provide 1-2 keywords for the image to help with accessibility and search.
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="isEmergency"
                            render={({ field }) => (
                                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                                    <div className="space-y-0.5">
                                        <FormLabel>Emergency Alert</FormLabel>
                                        <FormDescription>
                                            Mark this as an urgent announcement.
                                        </FormDescription>
                                    </div>
                                    <FormControl>
                                        <Switch
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                        />
                                    </FormControl>
                                </FormItem>
                            )}
                        />
                    </CardContent>
                    <CardFooter>
                        <Button type="submit" size="lg" className="w-full">
                            <Megaphone />
                            Publish Announcement
                        </Button>
                    </CardFooter>
                </form>
            </Form>
        </Card>
    );
}
