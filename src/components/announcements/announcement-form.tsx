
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
import { ImageUp, Megaphone } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { type AnnouncementCategory, type User } from '@/lib/types';
import { useRouter } from 'next/navigation';

const announcementFormSchema = z.object({
  title: z
    .string()
    .min(5, { message: 'Title must be at least 5 characters.' })
    .max(100, { message: 'Title must not exceed 100 characters.' }),
  content: z
    .string()
    .min(20, { message: 'Content must be at least 20 characters.' })
    .max(1000, { message: 'Content must not exceed 1000 characters.' }),
  category: z.enum(['Information', 'Event', 'Celebration', 'Obituary', 'Emergency']),
  image: z.any().optional(),
  isEmergency: z.boolean().default(false),
});

type AnnouncementFormValues = z.infer<typeof announcementFormSchema>;

const ALL_CATEGORIES: AnnouncementCategory[] = ['Information', 'Event', 'Celebration', 'Obituary', 'Emergency'];
const VILLAGER_CATEGORIES: AnnouncementCategory[] = ['Information', 'Event', 'Celebration', 'Obituary'];


export default function AnnouncementForm({ userRole }: { userRole: User['role'] }) {
    const { toast } = useToast();
    const router = useRouter();
    const availableCategories = userRole === 'admin' ? ALL_CATEGORIES : VILLAGER_CATEGORIES;

    const form = useForm<AnnouncementFormValues>({
        resolver: zodResolver(announcementFormSchema),
        defaultValues: {
            title: '',
            content: '',
            category: 'Information',
            isEmergency: false,
        },
    });

    function onSubmit(data: AnnouncementFormValues) {
        if (userRole !== 'admin') {
            data.isEmergency = false;
        }

        console.log('New announcement created:', data);
        toast({
        title: 'Announcement Published!',
        description: 'The new announcement has been posted.',
        });
        form.reset();

        if (userRole === 'admin') {
            router.push('/admin/announcements');
        } else {
            router.push('/');
        }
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
                            name="category"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Category</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a category" />
                                        </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {availableCategories.map((cat) => (
                                                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormDescription>
                                        Choose a category that best fits your announcement.
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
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
                            name="image"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Image (Optional)</FormLabel>
                                    <FormControl>
                                        <div className="flex items-center gap-4">
                                            <Input
                                                type="file"
                                                accept="image/*"
                                                onChange={(e) => field.onChange(e.target.files ? e.target.files[0] : null)}
                                                className="hidden"
                                                id="image-upload"
                                            />
                                            <label
                                                htmlFor="image-upload"
                                                className="flex-1 cursor-pointer"
                                            >
                                                <Button type="button" variant="outline" asChild>
                                                    <div className='flex w-full items-center justify-center'>
                                                        <ImageUp />
                                                        Upload Image
                                                    </div>
                                                </Button>
                                            </label>
                                        </div>
                                    </FormControl>
                                    <FormDescription>
                                        Upload a photo for your announcement (e.g., birthday, marriage).
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        {userRole === 'admin' && (
                             <FormField
                                control={form.control}
                                name="isEmergency"
                                render={({ field }) => (
                                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                                        <div className="space-y-0.5">

                                            <FormLabel className="text-base">
                                                Is this an Emergency Alert?
                                            </FormLabel>
                                            <FormDescription>
                                                Mark this for urgent, village-wide notifications.
                                            </FormDescription>
                                        </div>
                                        <FormControl>
                                            <Switch
                                                checked={field.value}
                                                onCheckedChange={field.onChange}
                                                disabled={form.watch('category') !== 'Emergency'}
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        )}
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
