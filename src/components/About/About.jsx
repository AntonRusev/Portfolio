import { Link } from 'react-router-dom';

import { useSectionInView } from '../../lib/hooks';

import css from './About.module.css';

export const About = () => {
    const { ref } = useSectionInView("About", 0.75); // Ref for nav bar highlight(custom hook)

    return (
        <section
            id='about'
            ref={ref}
            className={css.about}
        >
            {/* Background */}
            <div className={css.background}></div>

            {/* Title */}
            <h2 className={css.title}>ABOUT</h2>

            {/* Description */}
            <div className={css.content}>
                <div className={css.info}>
                    <div className={css['info-short']}>
                        <p>
                            I enjoy the process of creating new things, brainstorming different ways to improve parts of already existing projects, and all the challenges that go hand in hand with all that. Making progress, after being stuck on a particular problem, is one of the most <span className={css.demo}>satisfying</span> feelings to me.
                        </p>
                    </div>
                </div>

                {/* Picture */}
                <div className={css.pic}>
                    <img src="https://avatars.githubusercontent.com/u/102323013?v=4" alt="" />
                </div>
            </div>

            {/* Link */}
            <Link to="/info" className={css.button}>Learn More</Link>
        </section>
    );
};