import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import { Form } from '../Form/Form';

import { useSectionInView } from '../../lib/hooks';
import {
    backgroundFadeInAnimationVariant,
} from '../../lib/animations';


import css from './Contact.module.css';

export const Contact = () => {
    const { ref } = useSectionInView("Contact", 0.75); // Ref for nav bar highlight(custom hook)

    return (
        <section
            id="contact"
            ref={ref}
            className={css.contact}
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
            <h2 id="contact-me" className={css.title}>CONTACT</h2>

            <div className={css.content}>
                {/* FORM */}
                <Form />

                {/* Invitation Messages */}
                <p className={`${css.subtitle} ${css['msg-one']}`}>Feeling social?</p>
                <p className={`${css.subtitle} ${css['msg-two']}`}>Get in touch!</p>

                {/* Links */}
                <div className={css['social-media']}>
                    <p><Link to="https://github.com/AntonRusev" target="_blank"><i className={`${css.github} fa-brands fa-github`}></i></Link></p>
                    <p><Link to="https://www.linkedin.com/in/anton-rusev-9861a5277/" target="_blank"><i className={`${css.linkedin} fa-brands fa-linkedin`}></i></Link></p>                </div>
            </div>

            {/* Signature */}
            <p className={css['made-by']}>Designed by Anton Rusev. Years 2023-2025.</p>
        </section>
    );
};