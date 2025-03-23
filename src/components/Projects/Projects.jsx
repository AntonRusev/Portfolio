import { useSectionInView } from '../../lib/hooks';

import Carousel from '../Carousel/Carousel';
import { SectionBackground } from '../SectionBackground/SectionBackground';
import { SectionTitle } from '../SectionTitle/SectionTitle';

import css from './Projects.module.css';

export const Projects = () => {
    const { ref } = useSectionInView("Projects", 0.2); // Ref for nav bar highlight(custom hook)

    // Custom background style for the Projects section
    const backgroundStyle = {
        maxWidth: "102rem",
        clipPath: "circle(50% at 50% 50%)",
        backgroundImage: "linear-gradient(89.7deg, rgba(255, 187, 17, 0.31) 13%, rgba(255, 232, 27, 0.61) 100.1%)",
    };


    return (
        <section
            id='projects'
            ref={ref}
            className={css.projects}
        >
            {/* Background */}
            {/* <SectionBackground backgroundStyle={backgroundStyle} /> */}

            {/* Title */}
            <SectionTitle title="PROJECTS" />

            {/* Carousel */}
            <div className={css.content}>
                <Carousel />
            </div>
        </section>
    );
};