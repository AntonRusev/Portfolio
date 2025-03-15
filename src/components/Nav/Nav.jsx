import { useState } from "react";
import { HashLink } from "react-router-hash-link";
import { AiFillCloseSquare } from "react-icons/ai";
import { AiOutlineMenu } from "react-icons/ai";

import { useActiveSectionContext } from "../../context/ActiveSectionContext";
import { links } from "../../lib/data";

import css from './Nav.module.css';

export const Nav = () => {
    const [mobileNavIsOpen, setMobileNavIsOpen] = useState(false);

    const { activeSection } = useActiveSectionContext();

    return (
        <>
            <div
                onClick={() => setMobileNavIsOpen(!mobileNavIsOpen)}
                mobileNavIsOpen={css.button}
                className={css.button}
            >
                {mobileNavIsOpen
                    ? <AiFillCloseSquare />
                    : <AiOutlineMenu />
                }
            </div>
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
            <nav className={css["nav-big-screen"]}>
                <ul className={css.list}>
                    {links.map((link, index) => (
                        <li
                            className={activeSection === link.name
                                ? css.active
                                : css.nonactive
                            }
                            key={index}
                        >
                            <HashLink smooth to={link.hash}>
                                {link.name}
                            </HashLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </>
    );
};