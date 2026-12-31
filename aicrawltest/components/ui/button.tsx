import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        // Turquoise - primary CTA
        default: "rounded-[8px] px-4 py-2 bg-[#178582] text-[#FBFAF6] shadow-[#178582_0px_0px_0px_0px,#178582_0px_0px_0px_1px] hover:bg-[#11615F]",
        // Sand - secondary
        secondary: "rounded-[8px] px-4 py-2 bg-[#E2DBCB] text-[#2E3B4A] shadow-[#E2DBCB_0px_0px_0px_0px,#CDC3AC_0px_0px_0px_1px] hover:bg-[#D6CDB8]",
        // Navy
        dark: "rounded-[8px] px-4 py-2 bg-[#1B2E44] text-[#FBFAF6] shadow-[#1B2E44_0px_0px_0px_0px,#2E3B4A_0px_0px_0px_1px] hover:bg-[#23303F]",
        // Ghost
        ghost: "rounded-[8px] px-4 py-2 text-[#3E4C5C] hover:bg-[#E9E4D8] hover:text-[#0A1828]",
        // Link
        link: "text-[#178582] underline-offset-4 hover:underline p-0 h-auto",
        outline: "rounded-[8px] px-4 py-2 border border-[#E2DBCB] bg-transparent text-[#2E3B4A] hover:bg-[#E9E4D8]",
      },
      size: {
        default: "h-10",
        sm: "h-8 px-3 text-xs",
        lg: "h-12 px-6 text-base rounded-[12px]",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  style?: React.CSSProperties
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, style, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    const bgStyle =
      variant === "default" || variant === undefined
        ? { backgroundColor: "#178582", ...style }
        : style
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        style={bgStyle}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
