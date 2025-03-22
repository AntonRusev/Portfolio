import css from './Parallax.module.css';

export const Parallax = () => {
    return (
        <div id={css.parallax}>
            <div className={css.stars}></div>
            <div className={css.twinkling}></div>
        </div>
    );
};