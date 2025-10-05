import { cn } from "@/lib/utils";
import Image from "next/image";

export function Logo({ className }: { className?: string }) {
    return (
        <Image
            src="/icon.jpg"
            alt="GramaConnect Logo"
            width={40}
            height={40}
            className={cn("rounded-full", className)}
        />
    )
}
