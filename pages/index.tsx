import ContainerBlock from "../components/ContainerBlock";
import Hero from "../components/Hero";
import BioDialogue from "../components/BioDialogue";
import UpcomingEngagements from "../components/UpcomingEngagements";
import ThoughtLeadership from "../components/ThoughtLeadership";
import Experience from "../components/Experience";
import { getAllPostsMeta, PostMeta } from "../lib/posts";
import userData from "../constants/data";
import type { GetStaticProps, NextPage } from 'next';

interface HomeProps {
    postsMeta: Pick<PostMeta, 'title' | 'date' | 'slug'>[];
}

const Home: NextPage<HomeProps> = ({ postsMeta }) => {
    const hasUpcoming = (userData.upcomingEngagements ?? []).length > 0;
    return (
        <ContainerBlock
            customMeta={{
                title: "Florian Wahl - Product Leader & Fintech Expert",
                description: "Product leader, engineer, and fintech expert. Explore my work experience, thought leadership, and capabilities."
            }}
        >
            <Hero />
            {/* The dialogue straddles the rule into the next section, so it paints
                that rule and the next section's ground, and the next section skips its own rule. */}
            <BioDialogue below={hasUpcoming ? "bg" : "band"} />
            <UpcomingEngagements rule={false} />
            <ThoughtLeadership limit={9} hostedPosts={postsMeta} rule={hasUpcoming} />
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