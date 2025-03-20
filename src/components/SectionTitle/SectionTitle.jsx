import { motion } from 'framer-motion';

import { titleFadeInAnimationVariant } from '../../lib/animations';

import css from './SectionTitle.module.css';

export const SectionTitle = ({ title }) => {
    return (
        <motion.h2
            className={css.title}
            variants={titleFadeInAnimationVariant}
            initial="initial"
            whileInView="animate"
            viewport={{
                once: true
            }}
        >
            {title}
        </motion.h2>
    );
};