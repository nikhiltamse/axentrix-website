import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'outline' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
    asChild?: boolean;
}

export function Button({
    variant = 'primary',
    size = 'md',
    className,
    children,
    asChild = false,
    ...props
}: ButtonProps) {
    const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-none transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
        primary: 'bg-gradient-to-r from-[var(--primary)] to-[var(--primary-dark)] text-white hover:shadow-xl hover:-translate-y-1 shadow-md',
        outline: 'border-2 border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white hover:shadow-lg',
        ghost: 'text-[var(--primary)] hover:bg-[var(--primary)]/10',
    };

    const sizeStyles = {
        sm: { padding: '0.75rem 1.5rem' },
        md: { padding: '1rem 2rem' },
        lg: { padding: '1rem 2rem' },
    };

    const sizeClasses = {
        sm: 'text-sm',
        md: 'text-base',
        lg: 'text-lg',
    };

    const classes = cn(baseStyles, variants[variant], sizeClasses[size], className);

    if (asChild && React.isValidElement(children)) {
        return React.cloneElement(children as React.ReactElement<any>, {
            className: cn(classes, (children as React.ReactElement<any>).props.className),
            style: { ...sizeStyles[size], ...(children as React.ReactElement<any>).props.style },
        });
    }

    return (
        <button
            className={classes}
            style={sizeStyles[size]}
            {...props}
        >
            {children}
        </button>
    );
}
