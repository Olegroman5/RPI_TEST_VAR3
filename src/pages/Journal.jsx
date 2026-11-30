import React from 'react';
import styles from './Pages.module.css';

const articles = [
    {
        tag: 'Архитектура',
        title: 'Как свет меняет восприятие небольших комнат',
        desc: 'Разбираем сценарии тёплого и рассеянного освещения без лишних светильников на потолке.',
        meta: '12 ноября · 5 мин чтения',
        img: 'https://picsum.photos/seed/journal-light/800/500',
    },
    {
        tag: 'Процесс',
        title: 'От эскиза на бумаге до прототипа в мастерской',
        desc: 'Почему мы делаем 4–5 макетов каждого кресла перед запуском в серию.',
        meta: '28 октября · 7 мин чтения',
        img: 'https://picsum.photos/seed/journal-craft/800/500',
    },
    {
        tag: 'Тренды',
        title: 'Возвращение тактильности в цифровой эпохе',
        desc: 'Как необработанное дерево и грубый текстиль помогают отдыхать от экранов.',
        meta: '09 октября · 4 мин чтения',
        img: 'https://picsum.photos/seed/journal-texture/800/500',
    },
];

export default function Journal() {
    return (
        <div className={styles.pageInner}>
            <div className={styles.pageHeader}>
                <span className={styles.subTitle}>ЗАМЕТКИ СТУДИИ</span>
                <h1 className={styles.pageTitle}>Журнал</h1>
                <p className={styles.pageDesc}>
                    Статьи о предметном дизайне, работе с материалами и реальных
                    кейсах наших проектов.
                </p>
            </div>

            <div className={styles.gridContainer}>
                {articles.map((post) => (
                    <article key={post.title} className={styles.contentCard}>
                        <div className={styles.cardImageWrap}>
                            <img
                                src={post.img}
                                alt={post.title}
                                className={styles.cardImg}
                                loading="lazy"
                                onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                }}
                            />
                        </div>
                        <div className={styles.cardBody}>
                            <span className={styles.cardTag}>{post.tag}</span>
                            <h3>{post.title}</h3>
                            <p>{post.desc}</p>
                            <span className={styles.cardMeta}>{post.meta}</span>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}
