import React from 'react';
import styles from './Pages.module.css';

const items = [
    {
        tag: 'Серия 01 · Свет',
        title: 'Светильник Luna Arc',
        desc: 'Мягкий рассеянный свет и матовый алюминиевый корпус с тёплым оттенком.',
        meta: '2026 · В наличии',
        img: 'https://picsum.photos/seed/atelier-luna/800/500',
    },
    {
        tag: 'Серия 02 · Мебель',
        title: 'Кресло Forma Low',
        desc: 'Низкая посадка, плавная геометрия спинки и износостойкое букле.',
        meta: '2026 · Под заказ',
        img: 'https://picsum.photos/seed/atelier-chair/800/500',
    },
    {
        tag: 'Серия 03 · Объекты',
        title: 'Столик Monolith 08',
        desc: 'Компактный журнальный столик из шлифованного композита и ясеня.',
        meta: '2026 · В наличии',
        img: 'https://picsum.photos/seed/atelier-table/800/500',
    },
    {
        tag: 'Серия 04 · Декор',
        title: 'Ваза Terracotta Ring',
        desc: 'Ручная керамика с бархатистой поверхностью для сухих и живых композиций.',
        meta: '2026 · Лимитировано',
        img: 'https://picsum.photos/seed/atelier-vase/800/500',
    },
    {
        tag: 'Серия 05 · Хранение',
        title: 'Консоль Line Grid',
        desc: 'Модульная система полок без видимого крепежа для гостиной и студии.',
        meta: '2026 · В наличии',
        img: 'https://picsum.photos/seed/atelier-shelf/800/500',
    },
    {
        tag: 'Серия 06 · Зеркала',
        title: 'Зеркало Soft Capsule',
        desc: 'Тонкая латунная рама и вытянутый силуэт для визуального расширения комнаты.',
        meta: '2026 · В наличии',
        img: 'https://picsum.photos/seed/atelier-mirror/800/500',
    },
];

export default function Collection() {
    return (
        <div className={styles.pageInner}>
            <div className={styles.pageHeader}>
                <span className={styles.subTitle}>КАТАЛОГ ОБЪЕКТОВ</span>
                <h1 className={styles.pageTitle}>Коллекция</h1>
                <p className={styles.pageDesc}>
                    Предметы интерьера и малые архитектурные формы, созданные
                    для спокойных и выразительных пространств.
                </p>
            </div>

            <div className={styles.gridContainer}>
                {items.map((item) => (
                    <article key={item.title} className={styles.contentCard}>
                        <div className={styles.cardImageWrap}>
                            <img
                                src={item.img}
                                alt={item.title}
                                className={styles.cardImg}
                                loading="lazy"
                                onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                }}
                            />
                        </div>
                        <div className={styles.cardBody}>
                            <span className={styles.cardTag}>{item.tag}</span>
                            <h3>{item.title}</h3>
                            <p>{item.desc}</p>
                            <span className={styles.cardMeta}>{item.meta}</span>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}
