import React, { useState, useEffect } from "react";
import Link from "next/link";
import ContainerBlock from "../../components/ContainerBlock";
import { getAllPostSlugs, getPostBySlug, Post } from "../../lib/posts";
import { event } from "../../utils/analytics";
import type { GetStaticPaths, GetStaticProps, NextPage } from "next";

interface BlogPostPageProps {
    post: Post;
}

const BlogPostPage: NextPage<BlogPostPageProps> = ({ post }) => {
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        event("article_view", { title: post.title, slug: post.slug });
    }, [post.slug, post.title]);

    const formattedDate = post.date
        ? new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
              timeZone: "UTC",
          })
        : null;

    return (
        <ContainerBlock
            customMeta={{
                title: `${post.title} - Florian Wahl`,
                description: post.description || `${post.title} by Florian Wahl`,
                type: "article",
                image: `/og/${post.slug}.png`,
                date: post.date,
            }}
        >
            <article className="bg-white dark:bg-[#0a0a0a] py-20 transition-colors duration-300">
                <div className="max-w-3xl mx-auto px-4">
                    {/* Back link */}
                    <Link
                        href="/articles"
                        className="inline-flex items-center font-mono text-sm text-accent-600 dark:text-accent-400 hover:underline mb-12 block"
                    >
                        ← ARTICLES
                    </Link>

                    {/* Header */}
                    <header className="mb-12">
                        {(formattedDate || post.readingTime) && (
                            <p className="text-sm text-gray-500 dark:text-gray-400 font-mono mb-4 flex items-center gap-2">
                                {formattedDate}
                                {formattedDate && post.readingTime && <span>·</span>}
                                {post.readingTime && <span>{post.readingTime} MIN READ</span>}
                            </p>
                        )}
                        <h1 className="text-3xl md:text-5xl font-bold text-black dark:text-white font-mono pixel-text mb-6 leading-tight">
                            {post.title.toUpperCase()}
                        </h1>
                        {post.description && (
                            <p className="text-lg text-gray-600 dark:text-gray-400 font-mono border-l-4 border-accent-500 pl-4">
                                {post.description}
                            </p>
                        )}
                    </header>

                    {/* Cover image */}
                    {post.coverImage && !imageError && (
                        <div className="mb-12 pixel-card overflow-hidden">
                            <img
                                src={post.coverImage}
                                alt=""
                                className="w-full object-cover"
                                onError={() => setImageError(true)}
                            />
                        </div>
                    )}

                    {/* Divider */}
                    <div className="border-t-4 border-black dark:border-white mb-12" />

                    {/* Post body */}
                    <div
                        className="post-body"
                        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
                    />

                    {/* Footer */}
                    <div className="mt-16 pt-8 border-t-4 border-black dark:border-white">
                        <Link
                            href="/advisory"
                            className="inline-block px-6 py-3 bg-accent-400 text-black font-bold font-mono hover:bg-accent-300 transition-colors pixel-button whitespace-nowrap"
                            onClick={() => event("cta_click", { label: "article_footer_advisory" })}
                        >
                            START A CONVERSATION →
                        </Link>
                    </div>
                </div>
            </article>
        </ContainerBlock>
    );
};

export const getStaticPaths: GetStaticPaths = async () => {
    const slugs = getAllPostSlugs();
    return {
        paths: slugs.map((slug) => ({ params: { slug } })),
        fallback: false,
    };
};

export const getStaticProps: GetStaticProps<BlogPostPageProps> = async ({ params }) => {
    const slug = params?.slug as string;
    const post = getPostBySlug(slug);
    return { props: { post } };
};

export default BlogPostPage;
