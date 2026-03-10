import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "@/lib/utils"

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    asChild?: boolean
    variant?: "default" | "outline" | "ghost" | "link"
    size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : "button"

        // Aesthetic variants for the architectural feminine design
        const variants = {
            default: "bg-[#2C2A29] text-[#FCFBF9] hover:bg-[#1A1818] shadow-sm",
            outline: "border border-[#2C2A29] text-[#2C2A29] hover:bg-[#2C2A29] hover:text-[#FCFBF9]",
            ghost: "hover:bg-[#EFECE6]/50 text-[#2C2A29]",
            link: "text-[#B89C81] underline-offset-4 hover:underline",
        }

        const sizes = {
            default: "h-12 px-8 py-2 text-sm uppercase tracking-widest",
            sm: "h-9 rounded-md px-3 text-xs tracking-wider",
            lg: "h-14 px-10 text-base uppercase tracking-widest",
            icon: "h-10 w-10",
        }

        return (
            <Comp
                className={cn(
                    "inline-flex items-center justify-center whitespace-nowrap rounded-none font-sans font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-accent)] disabled:pointer-events-none disabled:opacity-50",
                    variants[variant],
                    sizes[size],
                    className
                )}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button }
