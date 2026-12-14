import React from "react";
import Link from "next/link";
import ContainerBlock from "../components/ContainerBlock";
import userData from "../constants/data";
import { getAllPostsMeta, PostMeta } from "../lib/posts";
import { event } from "../utils/analytics";
import type { GetStaticProps, NextPage } from "next";
import { Section, SectionHeader, monthYear } from "../components/ds";

interface FeedItem {
    title: string;
    date: string;
    description: string;
    imgUrl: string;
    readingTime?: number;
    // external articles have a link; hosted posts have a slug
    link?: string;
    slug?: string;
}

interface ArticlesPageProps {
    feedItems: FeedItem[];
}

const ArticleCard: React.FC<{ item: FeedItem }> = ({ item }) => {
    const isHosted = !!item.slug;
    const body = (
        <>
            <span className="fw-card__meta">
                <span className={isHosted ? "fw-chip fw-chip--essay" : "fw-chip fw-chip--cyan"}>{isHosted ? "Essay" : "Article"}</span>
                <span>
                    {item.date && monthYear(item.date)}
                    {item.readingTime ? ` · ${item.readingTime} min` : ""}
                </span>
            </span>
            <span className="fw-card__title">{item.title}</span>
            {isHosted ? (
                <span className="fw-link mt-auto">Read essay →</span>
            ) : (
                <span className="fw-link fw-out mt-auto">{new URL(item.link!).hostname.replace(/^www\./, "")}</span>
            )}
        </>
    );

    if (isHosted) {
        return (
            <Link
                href={`/articles/${item.slug}`}
                className="fw-card h-full"
                onClick={() => event("article_click", { title: item.title, category: "blog", label: item.title })}
            >
                {body}
            </Link>
        );
    }
    return (
        <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="fw-card h-full"
            onClick={() => event("article_click", { title: item.title, category: "articles", label: item.title })}
        >
            {body}
        </a>
    );
};

const ArticlesPage: NextPage<ArticlesPageProps> = ({ feedItems }) => (
    <ContainerBlock
        customMeta={{
            title: "Florian Wahl - Articles on Product & Fintech",
            description:
                "Read Florian Wahl's articles and blog posts on product strategy, fintech innovation, digital transformation, and open finance.",
            type: "blog",
        }}
    >
        <Section rule={false}>
            <SectionHeader as="h1" title="Writing" caption="Essays and articles" />
            <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2 lg:grid-cols-3">
                {feedItems.map((item, idx) => (
                    <li key={item.slug ?? item.link ?? idx}>
                        <ArticleCard item={item} />
                    </li>
                ))}
            </ul>
        </Section>
    </ContainerBlock>
);

export const getStaticProps: GetStaticProps<ArticlesPageProps> = async () => {
    const posts = getAllPostsMeta();

    const postItems: FeedItem[] = posts.map((p: PostMeta) => ({
        title: p.title,
        date: p.date,
        description: p.description,
        imgUrl: p.coverImage,
        readingTime: p.readingTime,
        slug: p.slug,
    }));

    const externalItems: FeedItem[] = userData.articles.map((a) => ({
        title: a.title,
        date: a.date ?? "",
        description: "",
        imgUrl: a.imgUrl,
        link: a.link,
    }));

    const feedItems = [...postItems, ...externalItems].sort((a, b) => {
        if (!a.date) return 1;
        if (!b.date) return -1;
        return a.date < b.date ? 1 : -1;
    });

    return { props: { feedItems } };
};

export default ArticlesPage;
