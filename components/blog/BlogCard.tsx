'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Calendar, User } from 'lucide-react';
import { formatDate } from '@/lib/utils';

interface BlogCardProps {
    post: {
        _id: string;
        title: string;
        slug: { current: string };
        publishedAt: string;
        excerpt?: string;
        mainImage?: any;
        author?: {
            name: string;
            image?: any;
        };
        categories?: Array<{
            title: string;
            slug: { current: string };
        }>;
    };
}

export function BlogCard({ post }: BlogCardProps) {
    return (
        <Link href={`/blog/${post.slug.current}`}>
            <Card className="overflow-hidden group h-full">
                {/* Image */}
                {post.mainImage && (
                    <div className="relative h-56 overflow-hidden">
                        <Image
                            src={post.mainImage}
                            alt={post.title}
                            width={600}
                            height={400}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                    </div>
                )}

                <CardContent className="p-6">
                    {/* Categories */}
                    {post.categories && post.categories.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-3">
                            {post.categories.map((category) => (
                                <Badge key={category.slug.current} variant="primary" className="text-xs">
                                    {category.title}
                                </Badge>
                            ))}
                        </div>
                    )}

                    {/* Title */}
                    <h3 className="text-xl font-bold text-[var(--foreground)] mb-3 group-hover:text-[var(--primary)] transition-colors line-clamp-2">
                        {post.title}
                    </h3>

                    {/* Excerpt */}
                    {post.excerpt && (
                        <p className="text-[var(--text-muted)] mb-4 line-clamp-3">
                            {post.excerpt}
                        </p>
                    )}

                    {/* Meta */}
                    <div className="flex items-center gap-4 text-sm text-[var(--text-muted)] pt-4 border-t border-gray-200">
                        <div className="flex items-center gap-2">
                            <Calendar size={16} />
                            <span>{formatDate(post.publishedAt)}</span>
                        </div>
                        {post.author && (
                            <div className="flex items-center gap-2">
                                <User size={16} />
                                <span>{post.author.name}</span>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
}
