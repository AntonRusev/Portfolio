import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import { useSectionInView } from '../../lib/hooks';
import {
    backgroundFadeInAnimationVariant,
    buttonFadeInAnimationVariant,
    titleFadeInAnimationVariant,
    textFadeInAnimationVariant,
    pictureFadeInAnimationVariant
} from '../../lib/animations';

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
            {/* Framer Motion animated element */}
            <motion.div
                className={css.background}
                variants={backgroundFadeInAnimationVariant}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
            >
            </motion.div>

            {/* Title */}
            {/* Framer Motion animated element */}
            <motion.h2
                className={css.title}
                variants={titleFadeInAnimationVariant}
                initial="initial"
                whileInView="animate"
                viewport={{
                    once: true
                }}
            >
                ABOUT
            </motion.h2>

            {/* Description */}
            {/* Framer Motion animated element */}
            <div className={css.content}>
                <motion.div
                    className={css['info-short']}
                    variants={textFadeInAnimationVariant}
                    initial="initial"
                    whileInView="animate"
                    viewport={{
                        once: true
                    }}
                    index={1}
                >
                    <p>
                        I enjoy the process of creating new things, brainstorming different ways to improve parts of already existing projects, and all the challenges that go hand in hand with all that. Making progress, after being stuck on a particular problem, is one of the most <span className={css.demo}>satisfying</span> feelings to me.
                    </p>
                </motion.div>

                {/* Picture */}
                {/* Framer Motion animated element */}
                <motion.div
                    className={css.pic}
                    variants={pictureFadeInAnimationVariant}
                    initial="initial"
                    whileInView="animate"
                    viewport={{
                        once: true
                    }}
                >
                    <img src="https://avatars.githubusercontent.com/u/102323013?v=4" alt="" />
                </motion.div>
            </div>

            {/* Link */}
            {/* Framer Motion animated element */}
            <motion.p
                className={css['learn-more']}
                variants={buttonFadeInAnimationVariant}
                initial="initial"
                whileInView="animate"
                viewport={{
                    once: true
                }}
            >
                <Link to="/info" className={css.button}>Learn More</Link>
            </motion.p>
        </section>
    );
};