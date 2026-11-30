import React from 'react';
import styles from './Pages.module.css';

const materials = [
    {
        tag: 'Дерево',
        title: 'Тонированный ясень',
        desc: 'Плотная текстура с выраженным рисунком волокон и матовым защитным маслом.',
        meta: 'Происхождение: Северный Кавказ',
        img: 'https://picsum.photos/seed/mat-wood/800/500',
    },
    {
        tag: 'Камень',
        title: 'Матовый травертин',
        desc: 'Тёплый пористый камень со спокойным природным рисунком и мягкой кромкой.',
        meta: 'Обработка: шлифовка без глянца',
        img: 'https://picsum.photos/seed/mat-stone/800/500',
    },
    {
        tag: 'Текстиль',
        title: 'Бельгийское букле',
        desc: 'Объёмная тактильная ткань с высокой износостойкостью для мягкой мебели.',
        meta: 'Тест Мартиндейла: 65 000 циклов',
        img: 'https://picsum.photos/seed/mat-fabric/800/500',
    },
    {
        tag: 'Металл',
        title: 'Анодированный алюминий',
        desc: 'Лёгкий конструкционный материал с ровным сатиновым блеском.',
        meta: 'Оттенок: графит / тёплое серебро',
        img: 'https://picsum.photos/seed/mat-metal/800/500',
    },
    {
        tag: 'Керамика',
        title: 'Шамотная глина',
        desc: 'Высокотемпературный обжиг даёт благородную зернистую фактуру поверхности.',
        meta: 'Покрытие: минеральная глазурь',
        img: 'https://picsum.photos/seed/mat-clay/800/500',
    },
    {
        tag: 'Стекло',
        title: 'Рифлёное стекло',
        desc: 'Мягко преломляет свет, создавая глубину и приватность без утяжеления.',
        meta: 'Толщина: 8 мм закалённое',
        img: 'https://picsum.photos/seed/mat-glass/800/500',
    },
];

export default function Materials() {
    return (
        <div className={styles.pageInner}>
            <div className={styles.pageHeader}>
                <span className={styles.subTitle}>БИБЛИОТЕКА ФАКТУР</span>
                <h1 className={styles.pageTitle}>Материалы</h1>
                <p className={styles.pageDesc}>
                    Мы отбираем натуральные и долговечные поверхности, которые
                    красиво стареют и приятны на ощупь.
                </p>
            </div>

            <div className={styles.gridContainer}>
                {materials.map((item) => (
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
