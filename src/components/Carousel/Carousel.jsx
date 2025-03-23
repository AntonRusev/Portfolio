import { useState, useEffect } from "react";
import { motion, AnimatePresence } from 'framer-motion';

import { projects } from "../../lib/data";
import {
    carouselFadeInAnimationVariant,
    projectDescriptionFadeInAnimationVariant,
    projectImageFadeInAnimationVariant,
    projectTitleFadeInAnimationVariant,
    projectViewCodeLinkFadeInAnimationVariant,
    projectViewProjectLinkFadeInAnimationVariant
} from "../../lib/animations";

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
        // const interval = setInterval(() => {
        //     nextSlide();
        // }, 3000);

        // Restart interval when slide changes
        // return () => clearInterval(interval);
    }, [currentIndex]);
    console.log(projects[currentIndex].badges)

    return (
        <div className={css.carousel}>
            <div className={css.info}>
                {/* Title */}
                {/* Framer Motion animated element */}
                <AnimatePresence mode="wait">
                    <motion.p
                        key={currentIndex}
                        className={css.title}
                        variants={projectTitleFadeInAnimationVariant}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                    >
                        {projects[currentIndex].title}
                    </motion.p>
                </AnimatePresence>

                {/* Description */}
                {/* Framer Motion animated element */}
                <AnimatePresence mode="wait">
                    <motion.p
                        key={currentIndex}
                        className={css.description}
                        variants={projectDescriptionFadeInAnimationVariant}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                    >
                        {projects[currentIndex].description}
                    </motion.p>
                </AnimatePresence>
            </div>

            {/* Image */}
            <div className={css.image}>
                {/* Framer Motion animated element */}
                <AnimatePresence mode="wait">
                    <motion.img
                        key={currentIndex}
                        src={projects[currentIndex].image}
                        alt={projects[currentIndex].title}
                        variants={projectImageFadeInAnimationVariant}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                    />
                </AnimatePresence>
            </div>

            {/* Badges */}
            <ul className={css.list}>
                {projects[currentIndex].badges.map((badge, index) => (
                    <li key={index}>
                        {badge}
                    </li>
                ))}
            </ul>

            {/* Links */}
            <div className={css.links}>
                {/* "View Code" Link */}
                <a
                    href={projects[currentIndex].code}
                    target="_blank"
                    rel="noreferrer"
                >
                    {/* Framer Motion animated element */}
                    <AnimatePresence mode="wait">
                        <motion.button
                            className={css["code-btn"]}
                            key={currentIndex}
                            variants={projectViewCodeLinkFadeInAnimationVariant}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                        >
                            View Code
                        </motion.button>
                    </AnimatePresence>
                </a>

                {/* "View Project" Link */}
                <a
                    href={projects[currentIndex].link}
                    target="_blank"
                    rel="noreferrer"
                >
                    {/* Framer Motion animated element */}
                    <AnimatePresence mode="wait">
                        <motion.button
                            className={css["link-btn"]}
                            key={currentIndex}
                            variants={projectViewProjectLinkFadeInAnimationVariant}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                        >
                            View Project
                        </motion.button>
                    </AnimatePresence>
                </a>
            </div>

            {/* Slide Buttons */}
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