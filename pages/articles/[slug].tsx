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
            <article className="mx-auto max-w-[760px] px-4 py-14 md:px-10">
                <Link href="/articles" className="fw-link">
                    ← Writing
                </Link>

                <header className="mb-10 mt-8 flex flex-col gap-5">
                    {(formattedDate || post.readingTime) && (
                        <span className="fw-meta text-muted">
                            {formattedDate}
                            {formattedDate && post.readingTime ? " · " : ""}
                            {post.readingTime ? `${post.readingTime} min read` : ""}
                        </span>
                    )}
                    <h1 className="m-0 font-display text-[48px] font-normal uppercase leading-[0.9] md:text-[72px]">
                        {post.title}
                    </h1>
                    {post.description && <p className="fw-body-lg m-0 text-muted">{post.description}</p>}
                </header>

                {post.coverImage && !imageError && (
                    <img
                        src={post.coverImage}
                        alt=""
                        className="mb-10 w-full border-3 border-line object-cover shadow-px"
                        onError={() => setImageError(true)}
                    />
                )}

                <div className="post-body border-t-3 border-line pt-10" dangerouslySetInnerHTML={{ __html: post.contentHtml }} />

                <div className="mt-14 border-t-3 border-line pt-8">
                    <Link
                        href="/advisory"
                        className="fw-btn"
                        onClick={() => event("cta_click", { label: "article_footer_advisory" })}
                    >
                        ▶ Start a conversation
                    </Link>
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
