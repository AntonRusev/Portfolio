import { useSectionInView } from '../../lib/hooks';

import { Card } from '../Card/Card';

import { projectsList } from '../../assets/projectsList';

import css from './Projects.module.css';

export const Projects = () => {
    const { ref } = useSectionInView("Projects", 0.2); // Ref for nav bar highlight(custom hook)

    return (
        <section
            id='projects'
            ref={ref}
            className={css.projects}
        >

            <h2 id="my-projects" className={css.title}>PROJECTS</h2>
            <div className={css.content}>
                {projectsList.map(x => <Card key={x.link} props={x} />)}
            </div>
        </section>
    );
};