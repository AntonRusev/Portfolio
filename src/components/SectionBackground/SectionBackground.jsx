import { motion } from 'framer-motion';

import css from './SectionBackground.module.css';

import {
    backgroundFadeInAnimationVariant,
} from '../../lib/animations';

export const SectionBackground = ({ backgroundStyle }) => {
    {/* Framer Motion animated background */ }

    return (
        <motion.div
            className={css.background}
            variants={backgroundFadeInAnimationVariant}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            style={backgroundStyle}
        >
        </motion.div>
    );
}