import { useSectionInView } from '../../lib/hooks';
import css from './Skills.module.css';

import { skills } from '../../lib/data';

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

    return (
        <section
            id="skills"
            ref={ref}
            className={css.skills}
        >
            {/* Background */}
            <div className={css.background}></div>

            {/* Heading */}
            <p className={css.subtitle}>Some of the tools and technologies that I've used in my projects:</p>

            {/* Pyramid */}
            <div>
                {rows.map((row, i) => (
                    <ul key={i} className={css['pyramid-row']}>
                        {row.map((skill, index) => (
                            <li
                                key={skill}
                                className={css.tool}
                            >
                                {skill}
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
        </section>
    );
};