'use client';

import { useState } from 'react';

import { RoutePath } from '@/config/routes';

import { NotFoundContent } from '@/components/layout/not-found-content';

import { sortPostsByDate } from '@/features/blog/domain/sort-posts-list';
import { PostListItem, SortOrder } from '@/features/blog/domain/blog-types';

import PostCard from '@/features/blog/ui/post-card';

interface PostsListProps {
    posts: PostListItem[];
    /** Base route used to build links to posts. */
    postBasePath: RoutePath;
}

export default function PostsList({ posts, postBasePath }: PostsListProps) {
    const [sortByDate, setSortByDate] = useState<SortOrder>('descending');

    if (posts.length === 0) return <NotFoundContent />;

    const sortedPosts =
        sortByDate === 'descending'
            ? sortPostsByDate(posts, 'descending')
            : sortPostsByDate(posts, 'ascending');

    return (
        <>
            {/* --- Sorted Options --- */}
            <div className="flex justify-center gap-1 p-4">
                <label htmlFor="sort-by-date">Sortuj:</label>
                <select
                    id="sort-by-date"
                    value={sortByDate}
                    onChange={(event) => setSortByDate(event.target.value as SortOrder)}
                >
                    <option value="descending">najnowsze</option>
                    <option value="ascending">najstarsze</option>
                </select>
            </div>
            {/* --- Cards --- */}
            <div className="grid grid-cols-1 justify-items-center gap-14">
                {sortedPosts.map((post) => (
                    <PostCard key={post.slug} post={post} postBasePath={postBasePath} />
                ))}
            </div>
        </>
    );
}
