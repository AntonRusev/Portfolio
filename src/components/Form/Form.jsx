import React, { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';

import { Modal } from '../Modal/Modal';

import {
    inputRightFadeInAnimationVariant,
    inputLeftFadeInAnimationVariant
} from '../../lib/animations';

import css from './Form.module.css';

export const Form = () => {
    const [isDisabled, setIsDisabled] = useState(true);
    const [formErrors, setFormErrors] = useState({
        username: '',
        email: '',
        message: '',
    });
    const [touched, setTouched] = useState({
        username: false,
        email: false,
        message: false,
    });
    const [modalActive, setModalActive] = useState(false);

    const form = useRef();

    // Disabling the "Submit" of the form if validation fails
    useEffect(() => {
        if (formErrors.username || formErrors.email || formErrors.message) {
            setIsDisabled(true);
            modalTrigger();
        } else if (touched.username === false || touched.email === false || touched.message === false) {
            setIsDisabled(true);
        } else {
            setIsDisabled(false);
        };
    }, [formErrors.username, formErrors.email, formErrors.message, touched.username, touched.email, touched.message]);


    const sendEmail = (e) => {
        e.preventDefault();

        emailjs.sendForm('service_oc8hto7', 'template_fqjye7i', form.current, 'MlBwpE6Z64Pnd-HKO')
            .then((result) => {
                console.log(result.text);
                console.log('MESSAGE SENT');

                modalTrigger();
                e.target.reset();
                setIsDisabled(true);
            }, (error) => {
                console.log(error.text);
            });
    };

    // FORM VALIDATION
    const validateForm = (e) => {
        const value = e.target.value;
        const inputField = e.target.name;

        // Username validation
        if (inputField === 'user_name' && value === '') {
            setFormErrors(state => ({ ...state, username: 'Name is required' }));
        } else if (inputField === 'user_name' && value.length < 3) {
            setFormErrors(state => ({ ...state, username: 'Name must be at least 3 characters long' }));
        } else if (inputField === 'user_name') {
            setFormErrors(state => ({ ...state, username: '' }));
            setTouched(state => ({ ...state, username: true }));
        };

        // Email validation
        if (inputField === 'user_email' && value === '') {
            setFormErrors(state => ({ ...state, email: 'Email is required' }));
        } else if (inputField === 'user_email' && value.length > 0) {
            const isValid = isEmailValid(value);

            if (isValid === false) {
                setFormErrors(state => ({ ...state, email: 'Email is invalid' }));
            } else {
                setFormErrors(state => ({ ...state, email: '' }));
                setTouched(state => ({ ...state, email: true }));
            };
        };

        // Message validation
        if (inputField === 'message' && value === '') {
            setFormErrors(state => ({ ...state, message: 'Message is required' }));
        } else if (inputField === 'message' && value.length < 5) {
            setFormErrors(state => ({ ...state, message: 'Message must be at least 5 characters long' }));
        } else if (inputField === 'message') {
            setFormErrors(state => ({ ...state, message: '' }));
            setTouched(state => ({ ...state, message: true }));
        };
    };

    const logFormData = (e) => {
        e.preventDefault();

        setModalActive(!modalActive);
    };

    const modalTrigger = () => {
        setModalActive(!modalActive);
    };

    // Email RegEx validation test
    function isEmailValid(email) {
        return /\S+@\S+\.\S+/.test(email);
    };

    return (
        <form className={css['contact-form']} ref={form} onSubmit={sendEmail}>
            {/* Name */}
            {/* Framer Motion animated element */}
            <motion.input
                className={css.name}
                type="text"
                name="user_name"
                placeholder='Name'
                onBlur={validateForm}
                variants={inputRightFadeInAnimationVariant}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
            />

            {/* Email */}
            {/* Framer Motion animated element */}
            <motion.input
                className={css.email}
                type="email"
                name="user_email"
                placeholder='Email'
                onBlur={validateForm}
                variants={inputLeftFadeInAnimationVariant}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
            />

            {/* Message */}
            {/* Framer Motion animated element */}
            <motion.textarea
                className={css.message}
                name="message"
                placeholder='Message'
                onBlur={validateForm}
                variants={inputRightFadeInAnimationVariant}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
            />

            {/* Submit Button */}
            {/* Framer Motion animated element */}
            <motion.input
                className={css.submit}
                type="submit"
                value="Send"
                disabled={isDisabled ? 'disabled' : ''}
                variants={inputLeftFadeInAnimationVariant}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
            />

            {/* Modal */}
            {modalActive && <Modal modalTrigger={modalTrigger} formErrors={formErrors} />}
        </form>
    );
};