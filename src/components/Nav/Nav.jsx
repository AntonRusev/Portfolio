import { HashLink } from "react-router-hash-link";

import { useActiveSectionContext } from "../../context/ActiveSectionContext";
import { links } from "../../lib/data";

import css from './Nav.module.css';

export const Nav = () => {
    const { activeSection, setActiveSection, setTimeOfLastClick } = useActiveSectionContext();
    return (
        <nav>
            <ul className={css.list}>
                {links.map((link, index) => (
                    <li
                    className={activeSection === link.name ? css.active : css.nonactive}
                        // style={activeSection === link.name 
                        //     ? { color: "yellow" } 
                        //     : { color: "red"}}
                        key={index}><HashLink smooth to={link.hash}>{link.name}</HashLink></li>
                ))}
            </ul>
        </nav>
    );
};