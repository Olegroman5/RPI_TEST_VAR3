import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import styles from './Header.module.css';

export default function Header() {
    const navigate = useNavigate();

    return (
        <header className={styles.header}>
            <Link to="/" className={styles.logo}>
                atelier 08
            </Link>
            <nav className={styles.nav}>
                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        isActive
                            ? `${styles.navLink} ${styles.active}`
                            : styles.navLink
                    }
                >
                    Главная
                </NavLink>
                <NavLink
                    to="/collection"
                    className={({ isActive }) =>
                        isActive
                            ? `${styles.navLink} ${styles.active}`
                            : styles.navLink
                    }
                >
                    Коллекция
                </NavLink>
                <NavLink
                    to="/materials"
                    className={({ isActive }) =>
                        isActive
                            ? `${styles.navLink} ${styles.active}`
                            : styles.navLink
                    }
                >
                    Материалы
                </NavLink>
                <NavLink
                    to="/journal"
                    className={({ isActive }) =>
                        isActive
                            ? `${styles.navLink} ${styles.active}`
                            : styles.navLink
                    }
                >
                    Журнал
                </NavLink>
                <NavLink
                    to="/about"
                    className={({ isActive }) =>
                        isActive
                            ? `${styles.navLink} ${styles.active}`
                            : styles.navLink
                    }
                >
                    О нас
                </NavLink>
                <NavLink
                    to="/support"
                    className={({ isActive }) =>
                        isActive
                            ? `${styles.navLink} ${styles.active}`
                            : styles.navLink
                    }
                >
                    Поддержка
                </NavLink>
            </nav>
            <button
                className={styles.startButton}
                onClick={() => navigate('/collection')}
            >
                Начать
            </button>
        </header>
    );
}
