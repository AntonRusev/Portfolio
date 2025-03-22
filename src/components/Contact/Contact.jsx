import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import { Form } from '../Form/Form';
import { SectionBackground } from '../SectionBackground/SectionBackground';
import { SectionTitle } from '../SectionTitle/SectionTitle';

import { useSectionInView } from '../../lib/hooks';
import {
    linkCenterFadeInAnimationVariant,
    linkLeftFadeInAnimationVariant,
    linkRightFadeInAnimationVariant,
    textFadeInAnimationVariant,
} from '../../lib/animations';

import css from './Contact.module.css';

export const Contact = () => {
    const { ref } = useSectionInView("Contact", 0.75); // Ref for nav bar highlight(custom hook)

    // Custom background style for the Contact section
    const backgroundStyle = {
        clipPath: "polygon(0 0, 100% 40%, 100% 100%, 18% 100%, 0 100%)",
        backgroundImage: "linear-gradient(180deg, rgba(194, 11, 205, 1) 0%, rgba(41, 17, 65, 0.611) 80%)",
        zIndex: 1,
    };

    return (
        <section
            id="contact"
            ref={ref}
            className={css.contact}
        >
            {/* Background */}
            <SectionBackground backgroundStyle={backgroundStyle} />

            {/* Title */}
            {/* Framer Motion animated element */}
            <div style={{
                marginTop: "12rem",
                marginBottom: "1rem",
            }}>
                <SectionTitle title="CONTACT" />
            </div>

            <div className={css.content}>
                {/* FORM */}
                <Form />

                {/* Invitation Messages */}
                <p className={`${css.subtitle} ${css['msg-one']}`}>Feeling social?</p>
                <p className={`${css.subtitle} ${css['msg-two']}`}>Get in touch!</p>

                {/* Links */}
                <div className={css['social-media']}>
                    {/* GitHub */}
                    {/* Framer Motion animated element */}
                    <motion.p
                        variants={linkLeftFadeInAnimationVariant}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                    >
                        <Link to="https://github.com/AntonRusev" target="_blank"><i className={`${css.github} fa-brands fa-github`}></i></Link>
                    </motion.p>

                    {/* PDF */}
                    {/* Framer Motion animated element */}
                    <motion.p
                        variants={linkCenterFadeInAnimationVariant}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                    >
                        {/* TODO ADD THE PDF FILE TO THE PUBLIC FOLDER */}
                        <Link to="/Anton_Rusev_Resume.pdf" target="_blank"><i className={`${css.pdf} fa-solid fa-file-pdf`}></i></Link>
                    </motion.p>

                    {/* LinkedIn */}
                    {/* Framer Motion animated element */}
                    <motion.p
                        variants={linkRightFadeInAnimationVariant}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                    >
                        <Link to="https://www.linkedin.com/in/anton-rusev-9861a5277/" target="_blank"><i className={`${css.linkedin} fa-brands fa-linkedin`}></i></Link>
                    </motion.p>
                </div>
            </div>

            {/* Signature */}
            {/* Framer Motion animated element */}
            <motion.p
                className={css['made-by']}
                variants={textFadeInAnimationVariant}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
            >
                Designed by Anton Rusev. Years 2023-2025.
            </motion.p>
        </section >
    );
};