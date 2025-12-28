import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    hover?: boolean;
    glass?: boolean;
}

export function Card({ children, className, hover = true, glass = false }: CardProps) {
    return (
        <div
            className={cn(
                'rounded-3xl p-6 transition-all duration-300',
                glass
                    ? 'glass'
                    : 'bg-white shadow-sm border border-gray-100',
                hover && 'hover:shadow-xl hover:-translate-y-1 hover:border-gray-200',
                className
            )}
        >
            {children}
        </div>
    );
}

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
    return <div className={cn('mb-4', className)}>{children}</div>;
}

export function CardTitle({ children, className }: { children: React.ReactNode; className?: string }) {
    return <h3 className={cn('text-2xl font-bold text-[var(--foreground)]', className)}>{children}</h3>;
}

export function CardDescription({ children, className }: { children: React.ReactNode; className?: string }) {
    return <p className={cn('text-[var(--text-muted)] mt-2', className)}>{children}</p>;
}

export function CardContent({ children, className }: { children: React.ReactNode; className?: string }) {
    return <div className={cn(className)}>{children}</div>;
}

export function CardFooter({ children, className }: { children: React.ReactNode; className?: string }) {
    return <div className={cn('mt-4 pt-4 border-t border-[var(--border)]', className)}>{children}</div>;
}
