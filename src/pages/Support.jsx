import React, { useState } from 'react';
import styles from './Pages.module.css';

const faqs = [
    {
        q: 'Сколько времени занимает изготовление под заказ?',
        a: 'В среднем от 3 до 5 недель в зависимости от сложности отделки и наличия выбранного материала на складе.',
    },
    {
        q: 'Можно ли заказать образцы тканей и дерева?',
        a: 'Да, мы отправляем комплект образцов курьером или подбираем их на встрече в шоуруме.',
    },
    {
        q: 'Работаете ли вы с архитекторами и дизайнерами интерьеров?',
        a: 'Да, предоставляем 3D-модели в форматах .obj/.fbx, технические чертежи и специальные условия комплектации.',
    },
];

export default function Support() {
    const [sent, setSent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSent(true);
    };

    return (
        <div className={styles.pageInner}>
            <div className={styles.pageHeader}>
                <span className={styles.subTitle}>ПОМОЩЬ И КОНТАКТЫ</span>
                <h1 className={styles.pageTitle}>Поддержка</h1>
                <p className={styles.pageDesc}>
                    Ответим на вопросы по срокам, доставке, уходу за материалами
                    и индивидуальным заказам.
                </p>
            </div>

            <div className={styles.supportGrid}>
                <div className={styles.faqList}>
                    {faqs.map((item) => (
                        <div key={item.q} className={styles.faqItem}>
                            <h3>{item.q}</h3>
                            <p>{item.a}</p>
                        </div>
                    ))}
                </div>

                <form className={styles.contactCard} onSubmit={handleSubmit}>
                    <h3>Написать нам</h3>
                    {sent ? (
                        <div className={styles.successBox}>
                            Сообщение отправлено. Мы ответим вам в течение
                            рабочего дня.
                        </div>
                    ) : (
                        <>
                            <div className={styles.formGroup}>
                                <label>Ваше имя</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Анна"
                                    className={styles.input}
                                />
                            </div>
                            <div className={styles.formGroup}>
                                <label>Email или Telegram</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="name@example.com"
                                    className={styles.input}
                                />
                            </div>
                            <div className={styles.formGroup}>
                                <label>Вопрос</label>
                                <textarea
                                    required
                                    placeholder="Расскажите о задаче или интересующем объекте..."
                                    className={styles.textarea}
                                />
                            </div>
                            <button type="submit" className={styles.primaryBtn}>
                                Отправить сообщение
                            </button>
                        </>
                    )}
                </form>
            </div>
        </div>
    );
}
