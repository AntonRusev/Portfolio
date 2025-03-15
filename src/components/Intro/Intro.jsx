import { useSectionInView } from '../../lib/hooks';

import css from './Intro.module.css';

export const Intro = () => {
    const { ref } = useSectionInView("Intro", 0.75); // Ref for nav bar highlight(custom hook)

    return (
        <section
            id="intro"
            ref={ref}
            className={css.intro}
        >
            <div className={css.greet}>
                <p className={css['greet-text']}>Hello, I'm Anton!</p>
                <p className={css['greet-text']}>An ever curious </p>
                <p className={css['greet-text']}>software engineering enthusiast,</p>
                <p className={css['greet-text']}>aspiring to be a Front-End developer.</p>
            </div>
        </section>
    );
};