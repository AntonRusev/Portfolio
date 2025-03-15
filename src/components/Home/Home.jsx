import { About } from '../About/About';
import { Contact } from '../Contact/Contact';
import { Intro } from '../Intro/Intro';
import { Projects } from '../Projects/Projects';
import { Toolbox } from '../Skills/Skills';

import css from './Home.module.css';

export const Home = () => {
    return (
        <main id={css.home}>
                <Intro />
                <About />
                <Toolbox />
                <Projects />
                <Contact />
        </main>
    );
};