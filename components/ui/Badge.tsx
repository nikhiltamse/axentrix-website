import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'success' | 'warning';
    className?: string;
}

export function Badge({ children, variant = 'primary', className }: BadgeProps) {
    const variants = {
        primary: 'bg-[var(--primary)]/10 text-[var(--primary)] border-[var(--primary)]/20',
        secondary: 'bg-[var(--secondary)]/10 text-[var(--secondary)] border-[var(--secondary)]/20',
        success: 'bg-green-50 text-green-700 border-green-200',
        warning: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    };

    return (
        <span
            className={cn(
                'inline-flex items-center px-12 py-3 text-sm font-semibold rounded-full border',
                variants[variant],
                className
            )}
        >
            {children}
        </span>
    );
}
