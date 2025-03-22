import { motion } from 'framer-motion';

import { useSectionInView } from '../../lib/hooks';
import { skills } from '../../lib/data';
import {
    backgroundFadeInAnimationVariant,
    skillsFadeInAnimationVariant,
    textFadeInAnimationVariant
} from '../../lib/animations';

import css from './Skills.module.css';
import { SectionBackground } from '../SectionBackground/SectionBackground';


export const Toolbox = () => {
    const { ref } = useSectionInView("Skills", 0.75); // Ref for nav bar highlight(custom hook)

    const rows = [];
    let index = 0;

    // Iterate over the skills and create rows of skills in a pyramid form
    // Every following row contains one more skill than the previous one
    for (let i = 1; index < skills.length; i++) {
        const rowOfSkills = [];

        for (let j = 0; j < i && index < skills.length; j++) {
            rowOfSkills.push(skills[index]);
            index++;
        };
        rows.push(rowOfSkills);
    };

    // Custom background style for the Skills section
    const backgroundStyle = {
        maxWidth: "102rem",
        clipPath: "polygon(0% 0%, 0% 100%, 10% 100%, 10% 10%, 90% 10%, 90% 90%, 10% 90%, 0% 100%, 100% 100%, 100% 0%)",
        backgroundImage: "linear-gradient(89.7deg, rgba(255, 17, 17, 0.61) 13%, rgba(255, 183, 27, 0.31) 100.1%)",
    };

    return (
        <section
            id="skills"
            ref={ref}
            className={css.skills}
        >
            {/* Background */}
            <SectionBackground backgroundStyle={backgroundStyle} />

            {/* Description */}
            {/* Framer Motion animated element */}
            <motion.p
                className={css.subtitle}
                variants={textFadeInAnimationVariant}
                initial="initial"
                whileInView="animate"
                viewport={{
                    once: true
                }}
                index={1}
            >
                Some of the tools and technologies that I've used in my projects:
            </motion.p>

            {/* Pyramid */}
            <div>
                {rows.map((row, i) => (
                    <ul key={i} className={css['pyramid-row']}>
                        {/* Framer Motion animated elements */}
                        {row.map((skill, index) => (
                            <motion.li
                                key={skill}
                                className={css.tool}
                                variants={skillsFadeInAnimationVariant}
                                initial="initial"
                                whileInView="animate"
                                viewport={{
                                    once: true
                                }}
                                custom={index}
                            >
                                {skill}
                            </motion.li>
                        ))}
                    </ul>
                ))}
            </div>
        </section>
    );
};