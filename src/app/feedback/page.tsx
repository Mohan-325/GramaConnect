import FeedbackForm from "@/components/feedback/feedback-form";

export default function FeedbackPage() {
    return (
        <div className="container mx-auto max-w-2xl px-4 py-12">
            <div className="text-center">
                <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
                    Submit Feedback
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    We value your opinion. Please share your feedback, complaints, or suggestions.
                </p>
            </div>
            <FeedbackForm />
        </div>
    );
}
