// Animation variants to be used by Framer Motion

export const buttonFadeInAnimationVariant = {
    initial: {
        opacity: 0,
        y: 50,
    },
    animate: () => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: 0.5
        }
    })
};

export const titleFadeInAnimationVariant = {
    initial: {
        opacity: 0,
        y: -50,
    },
    animate: () => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: 0.5
        }
    })
};

export const listFadeInAnimationVariant = {
    initial: {
        opacity: 0,
        x: 50,
    },
    animate: (index) => ({
        opacity: 1,
        x: 0,
        transition: {
            delay: index * 0.1
        }
    })
};

export const skillsFadeInAnimationVariant = {
    initial: {
        opacity: 0,
        y: 100,
    },
    animate: (index) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: index * 0.1
        }
    })
};

export const desktopNavFadeInAnimationVariant = {
    initial: {
        opacity: 0,
        scale: 0,
    },
    animate: () => ({
        opacity: 1,
        scale: 1,
        transition: {
            type: "tween",
            duration: 0.6,
        }
    })
};

export const backgroundFadeInAnimationVariant = {
    initial: {
        opacity: 0,
    },
    animate: () => ({
        opacity: 1,
        transition: {
            type: "tween",
            duration: 2,
        }
    })
};

export const textFadeInAnimationVariant = {
    initial: {
        opacity: 0.5,
        y: 50,
    },
    animate: (index) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: index * 1
        }
    })
};

export const pictureFadeInAnimationVariant = {
    initial: {
        opacity: 0,
        scale: 0,
    },
    animate: () => ({
        opacity: 1,
        scale: 1,
        transition: {
            type: "tween",
            duration: 0.4,
        }
    })
};

// Input Form in Contact Section
export const inputRightFadeInAnimationVariant = {
    initial: {
        opacity: 0,
        x: 100,
    },
    animate: () => ({
        opacity: 1,
        x: 0,
        transition: {
            type: "tween",
            duration: 1.2,
        }
    })
};

export const inputLeftFadeInAnimationVariant = {
    initial: {
        opacity: 0,
        x: -100,
    },
    animate: () => ({
        opacity: 1,
        x: 0,
        transition: {
            type: "tween",
            duration: 1.2,
        }
    })
};

// Social Media Links in Contact Section
export const linkLeftFadeInAnimationVariant = {
    initial: {
        opacity: 0,
        x: -100,
        y: 100,
    },
    animate: () => ({
        opacity: 1,
        x: 0,
        y: 0,
        transition: {
            type: "tween",
            duration: 1.2,
        }
    })
};

export const linkRightFadeInAnimationVariant = {
    initial: {
        opacity: 0,
        x: 100,
        y: 100,
    },
    animate: () => ({
        opacity: 1,
        x: 0,
        y: 0,
        transition: {
            type: "tween",
            duration: 1.2,
        }
    })
};

export const linkCenterFadeInAnimationVariant = {
    initial: {
        opacity: 0,
        y: 100,
    },
    animate: () => ({
        opacity: 1,
        y: 0,
        transition: {
            type: "tween",
            duration: 1.2,
        }
    })
};

// Carousel 
export const carouselFadeInAnimationVariant = {
    initial: {
        opacity: 0,
        scale: 1.5,
    },
    animate: () => ({
        opacity: 1,
        scale: 1,
        transition: {
            type: "tween",
            duration: 1.2,
        }
    })
};

// Project
export const projectImageFadeInAnimationVariant = {
    initial: { opacity: 0.7, scale: 1.1, transition: { duration: 0.1, ease: "easeInOut" } },
    animate: { opacity: 1, scale: 1, transition: { duration: 0.1, ease: "easeInOut" } },
    exit: { opacity: 0.7, scale: 0.9, transition: { duration: 0.1, ease: "easeInOut" } }
};

export const projectDescriptionFadeInAnimationVariant = {
    initial: { x: -50, opacity: 0, transition: { duration: 0.3, ease: "easeInOut" } },
    animate: { x: 0, opacity: 1, transition: { duration: 0.3, ease: "easeInOut" } },
    exit: { x: 50, opacity: 0, transition: { duration: 0.3, ease: "easeInOut" } }
};

export const projectTitleFadeInAnimationVariant = {
    initial: { x: 50, opacity: 0, transition: { duration: 0.3, ease: "easeInOut" } },
    animate: { x: 0, opacity: 1, transition: { duration: 0.3, ease: "easeInOut" } },
    exit: { x: -50, opacity: 0, transition: { duration: 0.3, ease: "easeInOut" } }
};

export const projectViewCodeLinkFadeInAnimationVariant = {
    initial: { x: -50, y: 50, opacity: 0, transition: { duration: 0.3, ease: "easeInOut" } },
    animate: { x: 0, y: 0, opacity: 1, transition: { duration: 0.3, ease: "easeInOut" } },
    exit: { x: -50, y: 50, opacity: 0, transition: { duration: 0.3, ease: "easeInOut" } }
};

export const projectViewProjectLinkFadeInAnimationVariant = {
    initial: { x: 50, y: 50, opacity: 0, transition: { duration: 0.3, ease: "easeInOut" } },
    animate: { x: 0, y: 0, opacity: 1, transition: { duration: 0.3, ease: "easeInOut" } },
    exit: { x: 50, y: 50, opacity: 0, transition: { duration: 0.3, ease: "easeInOut" } }
};