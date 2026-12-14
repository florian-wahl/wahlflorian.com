import ContainerBlock from "../components/ContainerBlock";
import Hero from "../components/Hero";
import BioDialogue from "../components/BioDialogue";
import UpcomingEngagements from "../components/UpcomingEngagements";
import ThoughtLeadership from "../components/ThoughtLeadership";
import Experience from "../components/Experience";
import { getAllPostsMeta, PostMeta } from "../lib/posts";
import type { GetStaticProps, NextPage } from 'next';

interface HomeProps {
    postsMeta: Pick<PostMeta, 'title' | 'date' | 'slug'>[];
}

const Home: NextPage<HomeProps> = ({ postsMeta }) => {
    return (
        <ContainerBlock
            customMeta={{
                title: "Florian Wahl - Product Leader & Fintech Expert",
                description: "Product leader, engineer, and fintech expert. Explore my work experience, thought leadership, and capabilities."
            }}
        >
            <Hero />
            <BioDialogue />
            <UpcomingEngagements />
            <ThoughtLeadership limit={9} hostedPosts={postsMeta} />
            <Experience variant="compact" />
        </ContainerBlock>
    );
};

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
    const posts = getAllPostsMeta();
    const postsMeta = posts.map(({ title, date, slug }) => ({ title, date, slug }));
    return { props: { postsMeta } };
};

export default Home; 