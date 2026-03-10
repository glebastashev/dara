import * as React from "react"
import { cn } from "@/lib/utils"

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    className?: string;
    id?: string;
    fluid?: boolean;
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(
    ({ className, fluid, ...props }, ref) => {
        return (
            <section
                ref={ref}
                className={cn(
                    "relative w-full py-24 md:py-32",
                    className
                )}
                {...props}
            />
        )
    }
)
Section.displayName = "Section"

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    size?: "default" | "sm" | "lg" | "xl";
}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
    ({ className, size = "default", ...props }, ref) => {
        const maxWs = {
            sm: "max-w-3xl",
            default: "max-w-6xl",
            lg: "max-w-7xl",
            xl: "max-w-[1400px]"
        };

        return (
            <div
                ref={ref}
                className={cn(
                    "mx-auto w-full px-5 md:px-8",
                    maxWs[size],
                    className
                )}
                {...props}
            />
        )
    }
)
Container.displayName = "Container"
