import { useSectionInView } from '../../lib/hooks';

import { Card } from '../Card/Card';
import Carousel from '../Carousel/Carousel';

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
            <h2 id="my-projects" className={css.title}>PROJECTS</h2>

            {/* Carousel */}
            <div className={css.content}>
                <Carousel />
            </div>
        </section>
    );
};