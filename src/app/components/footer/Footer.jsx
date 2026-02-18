'use client';
import React from 'react';
import Link from 'next/link';
import './footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-container">
                {/* Верхняя часть с лого и меню */}
                <div className="footer-content">
                    {/* Логотип */}
                    <div className="footer-logo-section">
                        <Link href="/" className="footer-logo">
                            <span className="footer-logo-text">ТОП<span className="footer-logo-partner">КАЗИНО 2026</span></span>
                        </Link>
                        <p className="footer-description">
                            Независимый рейтинг лучших онлайн казино 2026
                        </p>
                    </div>

                    {/* Навигация как в навбаре */}
                    <div className="footer-nav">
                        <div className="footer-nav-item">Топ казино</div>
                        <div className="footer-nav-item">Казино для новичков</div>
                        <div className="footer-nav-item">С выводом денег</div>
                        <div className="footer-nav-item">Лучшие бонусы</div>
                    </div>

                    {/* Возраст и копирайт */}
                    <div className="footer-info">
                        <div className="footer-age">
                            <span className="age-badge">18+</span>
                        </div>
                    </div>
                </div>

                {/* Нижняя часть с копирайтом */}
                <div className="footer-bottom">
                    <p>© {currentYear} BETPARTNER. Все права защищены.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;