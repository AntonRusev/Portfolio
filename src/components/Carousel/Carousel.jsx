import { useState, useEffect } from "react";

import { projects } from "../../lib/data";

import css from "./Carousel.module.css";

const Carousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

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
                <p className={css.title}>
                    {projects[currentIndex].title}
                </p>
                <p className={css.description}>
                    {projects[currentIndex].description}
                </p>
            </div>
            <div className={css.image}>
                <img src={projects[currentIndex].pictureTwo} alt={projects[currentIndex].title} />
            </div>

            <button className={css.prev} onClick={prevSlide}>&#10094;</button>
            <button className={css.next} onClick={nextSlide}>&#10095;</button>
        </div>
    );
};

export default Carousel;