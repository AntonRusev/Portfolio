import { motion } from 'framer-motion';

import { useSectionInView } from '../../lib/hooks';
import { introLines } from '../../lib/data';
import {
    listFadeInAnimationVariant,
    backgroundFadeInAnimationVariant
} from '../../lib/animations';

import css from './Intro.module.css';

export const Intro = () => {
    const { ref } = useSectionInView("Intro", 0.75); // Ref for nav bar highlight(custom hook)

    return (
        <motion.section
            id="intro"
            ref={ref}
            className={css.intro}
        >
            {/* Background */}
            {/* Framer Motion animated elements */}
            <motion.div
                className={css.background}
                variants={backgroundFadeInAnimationVariant}
                initial="initial"
                whileInView="animate"
                viewport={{
                    once: true
                }}
            >
            </motion.div>

            <div className={css.greet}>
                {/* Framer Motion animated elements */}
                {introLines.map((line, index) => (
                    <motion.p
                        key={index}
                        className={css['greet-text']}
                        variants={listFadeInAnimationVariant}
                        initial="initial"
                        whileInView="animate"
                        viewport={{
                            once: true
                        }}
                        custom={index}
                    >
                        {line}
                    </motion.p>
                ))}
            </div>
        </motion.section >
    );
};