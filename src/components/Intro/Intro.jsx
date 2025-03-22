import { motion } from 'framer-motion';

import { SectionBackground } from '../SectionBackground/SectionBackground';

import { useSectionInView } from '../../lib/hooks';
import { introLines } from '../../lib/data';
import { listFadeInAnimationVariant } from '../../lib/animations';

import css from './Intro.module.css';

export const Intro = () => {
    const { ref } = useSectionInView("Intro", 0.75); // Ref for nav bar highlight(custom hook)

    // Custom background style for the Intro section
    const backgroundStyle = {
        width: "100%",
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 50%)",
        backgroundImage: "linear-gradient(0deg, rgba(34, 193, 195, 1) 0%, rgba(14, 23, 36, 0.811) 90%)",
    };

    return (
        <motion.section
            id="intro"
            ref={ref}
            className={css.intro}
        >
            {/* Background */}
            <SectionBackground backgroundStyle={backgroundStyle} />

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