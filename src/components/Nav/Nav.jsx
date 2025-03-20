import { useEffect, useState } from "react";
import { HashLink } from "react-router-hash-link";
import { motion } from 'framer-motion';
import { AiFillCloseSquare } from "react-icons/ai";
import { AiOutlineMenu } from "react-icons/ai";

import { useActiveSectionContext } from "../../context/ActiveSectionContext";
import { links } from "../../lib/data";
import { desktopNavFadeInAnimationVariant } from "../../lib/animations";

import css from './Nav.module.css';

export const Nav = () => {
    const [mobileNavIsOpen, setMobileNavIsOpen] = useState(false);
    const [linkColor, setLinkColor] = useState("#03e9f4");

    const { activeSection } = useActiveSectionContext();

    useEffect(() => {
        // Find the link color that corresponds to the active section
        // #03e9f4 is the default one
        const currentLink = links.find(link => link.name === activeSection);
        if (currentLink) {
            setLinkColor(currentLink.color || "#03e9f4");
        };
    }, [activeSection]);

    return (
        <>
            {/* Mobile Nav On/Off switch */}
            <div
                onClick={() => setMobileNavIsOpen(!mobileNavIsOpen)}
                className={css.button}
            >
                {mobileNavIsOpen
                    ? <AiFillCloseSquare />
                    : <AiOutlineMenu />
                }
            </div>

            {/* Small screen */}
            {mobileNavIsOpen &&
                <nav className={css['mobile-nav']}>
                    <ul className={css['mobile-list']}>
                        {links.map((link, index) => (
                            <li
                                onClick={() => setMobileNavIsOpen(!mobileNavIsOpen)}
                                className={activeSection === link.name
                                    ? css.active
                                    : css.nonactive
                                }
                                style={{ "--customColor": linkColor }} // Passing the Section color as custom CSS variable
                                key={index}
                            >
                                <HashLink smooth to={link.hash}>
                                    {link.name}
                                </HashLink>
                            </li>
                        ))}
                    </ul>
                </nav>
            }

            {/* Big screen */}
            <nav className={css["nav-big-screen"]}>
                {/* Framer Motion animated element */}
                <motion.ul
                    className={css.list}
                    variants={desktopNavFadeInAnimationVariant}
                    initial="initial"
                    whileInView="animate"
                    viewport={{
                        once: true
                    }}
                >
                    {links.map((link, index) => (
                        <li
                            className={activeSection === link.name
                                ? css.active
                                : css.nonactive
                            }
                            style={{ "--customColor": linkColor }}// Passing the Section color as custom CSS variable
                            key={index}
                        >
                            <HashLink smooth to={link.hash}>
                                {link.name}
                            </HashLink>
                        </li>
                    ))}
                </motion.ul>
            </nav>
        </>
    );
};