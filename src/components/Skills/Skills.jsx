import { useSectionInView } from '../../lib/hooks';
import css from './Skills.module.css';

export const Toolbox = () => {
    const { ref } = useSectionInView("Skills", 0.75); // Ref for nav bar highlight(custom hook)

    return (
        <section
            id="skills"
            ref={ref}
            className={css.skills}
        >
            <p className={css.subtitle}>Some of the tools and technologies that I've used in my projects:</p>

            <p className={css.pyramid}>
                <span className={css.tool}>HTML5</span>
                <span className={css.tool}>CSS3</span>
            </p>

            <p className={css.pyramid}>
                <span className={css.tool}>JavaScript</span>
                <span className={css.tool}>React</span>
                <span className={css.tool}>Git</span>
            </p>

            <p className={css.pyramid}>
                <span className={css.tool}>RESTful APIs</span>
                <span className={css.tool}>Typescript</span>
                <span className={css.tool}>Github</span>
                <span className={css.tool}>SASS</span>
            </p>

            <p className={css.pyramid}>
                <span className={css.tool}>Redux Toolkit</span>
                <span className={css.tool}>Responsive Design</span>
                <span className={css.tool}>Tailwind CSS</span>
                <span className={css.tool}>Firebase</span>
            </p>
        </section>
    );
};