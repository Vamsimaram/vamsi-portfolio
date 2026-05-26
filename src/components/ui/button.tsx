import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all duration-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-titanium/30 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "border border-titanium/20 bg-transparent text-warm-white hover:border-titanium/50 hover:bg-titanium/5",
        ghost: "text-muted hover:text-warm-white",
        magnetic:
          "border border-titanium/25 bg-titanium/5 text-warm-white hover:border-titanium/50 hover:bg-titanium/10 hover:shadow-[0_0_30px_rgba(17,17,16,0.06)]",
      },
      size: {
        default: "h-12 px-8",
        lg: "h-14 px-10 text-base",
        sm: "h-10 px-6 text-xs tracking-widest uppercase",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
