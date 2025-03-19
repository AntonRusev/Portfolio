import { useState, useEffect } from "react";

import { projects } from "../../lib/data";

import css from "./Carousel.module.css";

const Carousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0); // Index of the current slide

    // Function to move to the next slide
    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % projects.length);
    };

    // Function to move to the previous slide
    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
    };

    // Auto-slide functionality
    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 3000);

        // Restart interval when slide changes
        return () => clearInterval(interval);
    }, [currentIndex]);

    return (
        <div className={css.carousel}>
            <div className={css.info}>
                {/* Title */}
                <p className={css.title}>
                    {projects[currentIndex].title}
                </p>
                {/* Description */}
                <p className={css.description}>
                    {projects[currentIndex].description}
                </p>

                <div className={css.links}>
                    {/* "View Code" Link */}
                    <a href={projects[currentIndex].code} target="_blank" rel="noreferrer">
                        <button className={css["code-btn"]}>View Code</button>
                    </a>
                    {/* "View Project" Link */}
                    <a href={projects[currentIndex].link} target="_blank" rel="noreferrer">
                        <button className={css["link-btn"]}>View Project</button>
                    </a>
                </div>
            </div>
            {/* Image */}
            <div className={css.image}>
                <img src={projects[currentIndex].pictureTwo} alt={projects[currentIndex].title} />
            </div>


            <div className={css["slider-btns"]}>
                {/* "Previous" SLIDE BUTTON */}
                <button className={css.prev} onClick={prevSlide}>&#10094;</button>

                {/* "Next" SLIDE BUTTON */}
                <button className={css.next} onClick={nextSlide}>&#10095;</button>
            </div>
        </div>
    );
};

export default Carousel;