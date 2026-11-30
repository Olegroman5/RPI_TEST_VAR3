import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Pages.module.css';

export default function Home() {
    const navigate = useNavigate();

    return (
        <div className={styles.homeContainer}>
            <div className={styles.heroContent}>
                <div className={styles.heroText}>
                    <span className={styles.subTitle}>
                        ПРОСТРАНСТВО ДЛЯ НОВОГО
                    </span>
                    <h1 className={styles.mainTitle}>
                        Дизайн, который говорит за себя
                    </h1>
                    <p className={styles.description}>
                        Мы соединяем функциональность, выразительный визуальный
                        язык и внимание к деталям.
                    </p>
                    <button
                        className={styles.primaryBtn}
                        onClick={() => navigate('/collection')}
                    >
                        Узнать больше
                    </button>
                </div>

                <div className={styles.cardWrapper}>
                    <div className={styles.purpleCard}>
                        <div className={styles.pinkCircle}></div>
                        <div className={styles.whiteCircle}></div>
                    </div>
                </div>
            </div>

            <div className={styles.bottomSteps}>
                <div
                    className={styles.stepCard}
                    onClick={() => navigate('/collection')}
                >
                    <span className={styles.stepNum}>01</span>
                    <div className={styles.stepInfo}>
                        <span className={styles.stepTitle}>Идея</span>
                        <span className={styles.stepSub}>
                            Чистые формы и визуальный баланс
                        </span>
                    </div>
                </div>

                <div
                    className={styles.stepCard}
                    onClick={() => navigate('/materials')}
                >
                    <span className={styles.stepNum}>02</span>
                    <div className={styles.stepInfo}>
                        <span className={styles.stepTitle}>Подход</span>
                        <span className={styles.stepSub}>
                            Тактильные материалы и точность сборки
                        </span>
                    </div>
                </div>

                <div
                    className={styles.stepCard}
                    onClick={() => navigate('/journal')}
                >
                    <span className={styles.stepNum}>03</span>
                    <div className={styles.stepInfo}>
                        <span className={styles.stepTitle}>Результат</span>
                        <span className={styles.stepSub}>
                            Пространства, в которых удобно жить
                        </span>
                    </div>
                </div>
            </div>

            <div className={styles.variantMark}>ВАРИАНТ 03 / 30</div>
        </div>
    );
}
