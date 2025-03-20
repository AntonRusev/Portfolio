import { useSectionInView } from '../../lib/hooks';

import { Card } from '../Card/Card';
import Carousel from '../Carousel/Carousel';
import { SectionTitle } from '../SectionTitle/SectionTitle';

import css from './Projects.module.css';

export const Projects = () => {
    const { ref } = useSectionInView("Projects", 0.2); // Ref for nav bar highlight(custom hook)

    return (
        <section
            id='projects'
            ref={ref}
            className={css.projects}
        >
            {/* Background */}
            {/* <div className={css.background}></div> */}

            {/* Title */}
            <SectionTitle title="PROJECTS" />

            {/* Carousel */}
            <div className={css.content}>
                <Carousel />
            </div>
        </section>
    );
};