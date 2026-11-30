import React from 'react';
import styles from './Pages.module.css';

export default function About() {
    return (
        <div className={styles.pageInner}>
            <div className={styles.pageHeader}>
                <span className={styles.subTitle}>СТУДИЯ ATELIER 08</span>
                <h1 className={styles.pageTitle}>О нас</h1>
                <p className={styles.pageDesc}>
                    Независимая студия предметного и интерьерного дизайна,
                    работающая на стыке ремесла и современной геометрии.
                </p>
            </div>

            <div className={styles.aboutSplit}>
                <div>
                    <h2 style={{ fontSize: '26px', marginBottom: '14px' }}>
                        Создаём вещи, которые не надоедают через год
                    </h2>
                    <p
                        style={{
                            color: '#666677',
                            lineHeight: 1.65,
                            marginBottom: '12px',
                        }}
                    >
                        С 2019 года наша команда проектирует мебель, свет и
                        интерьерные акценты для жилых пространств и камерных
                        общественных мест. В центре каждой работы — пропорция,
                        удобство и честный материал.
                    </p>
                    <p style={{ color: '#666677', lineHeight: 1.65 }}>
                        Мы контролируем весь цикл: от первых 3D-поисков и
                        подбора образцов до финальной упаковки.
                    </p>

                    <div className={styles.aboutStats}>
                        <div className={styles.statBox}>
                            <span className={styles.statValue}>48+</span>
                            <span className={styles.statLabel}>
                                реализованных объектов
                            </span>
                        </div>
                        <div className={styles.statBox}>
                            <span className={styles.statValue}>12</span>
                            <span className={styles.statLabel}>
                                локальных мастерских
                            </span>
                        </div>
                        <div className={styles.statBox}>
                            <span className={styles.statValue}>7 лет</span>
                            <span className={styles.statLabel}>
                                опыта в предметном дизайне
                            </span>
                        </div>
                    </div>
                </div>

                <div className={styles.aboutImageWrap}>
                    <img
                        src="https://picsum.photos/seed/atelier-studio/900/700"
                        alt="Мастерская atelier 08"
                        className={styles.cardImg}
                        onError={(e) => {
                            e.currentTarget.style.display = 'none';
                        }}
                    />
                </div>
            </div>
        </div>
    );
}
