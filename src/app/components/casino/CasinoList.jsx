'use client';
import React, { useState } from 'react';
import MASSIVE from '@/app/utils/massive';
import './casinolist.css';

const CasinoList = () => {
    const [filter, setFilter] = useState('all');
    const [sortBy, setSortBy] = useState('rating');
    const [copiedCode, setCopiedCode] = useState(null);

    // Фильтрация и сортировка казино
    const getFilteredCasinos = () => {
        let filtered = [...MASSIVE];

        // Фильтрация по категориям
        switch (filter) {
            case 'top':
                filtered = filtered.filter(c => c.rating >= 4.8);
                break;
            case 'newbies':
                filtered = filtered.filter(c => c.minDeposit === '500₽' || c.minDeposit === '500₽');
                break;
            case 'fast-withdrawal':
                filtered = filtered.filter(c => c.withdrawal.some(w => w.includes('5-15')));
                break;
            case 'bonus':
                filtered = filtered.filter(c => c.bonus.includes('500 фриспинов'));
                break;
            default:
                break;
        }

        // Сортировка
        switch (sortBy) {
            case 'rating':
                filtered.sort((a, b) => b.rating - a.rating);
                break;
            case 'name':
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'min-deposit':
                filtered.sort((a, b) => parseInt(a.minDeposit) - parseInt(b.minDeposit));
                break;
            default:
                break;
        }

        return filtered;
    };

    const handleCopyCode = (code, index) => {
        navigator.clipboard.writeText(code);
        setCopiedCode(index);
        setTimeout(() => setCopiedCode(null), 2000);
    };

    const filteredCasinos = getFilteredCasinos();

    return (
        <div className="casino-page">
            {/* Заголовок и фильтр */}
            <div className="casino-header">
                <h1 className="casino-title">
                    Лучшие онлайн казино на реальные деньги
                </h1>

                <div className="filter-section">
                    {/* Фильтр по категориям */}
                    <div className="filter-dropdown">
                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            className="filter-select"
                        >
                            <option value="all">Все казино</option>
                            <option value="top">Топ казино (рейтинг 4.8+)</option>
                            <option value="newbies">Для новичков (депозит от 500₽)</option>
                            <option value="fast-withdrawal">Быстрый вывод (до 15 мин)</option>
                            <option value="bonus">Лучшие бонусы (500 FS)</option>
                        </select>
                    </div>

                    {/* Сортировка */}
                    <div className="sort-dropdown">
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="filter-select"
                        >
                            <option value="rating">По рейтингу</option>
                            <option value="name">По названию</option>
                            <option value="min-deposit">По мин. депозиту</option>
                        </select>
                    </div>

                    {/* Количество результатов */}
                    <div className="results-count">
                        Найдено: {filteredCasinos.length}
                    </div>
                </div>
            </div>

            {/* Список казино */}
            <div className="casino-list">
                {filteredCasinos.map((casino, index) => (
                    <div key={index} className="casino-card">
                        {/* Рейтинг над фото */}
                        <div className="casino-rating-badge">
                            <span className="rating-star">★</span>
                            <span className="rating-value">{casino.rating}</span>
                        </div>

                        {/* Логотип */}
                        <div className="casino-logo">
                            <img
                                src={casino.image}
                                alt={casino.name}
                                width={120}
                                height={120}
                                className="casino-image"
                            />
                        </div>

                        {/* Название */}
                        <h3 className="casino-name">{casino.name}</h3>

                        {/* Бонусная информация */}
                        <div className="casino-bonus-info">
                            <div className="bonus-main">
                                <span className="bonus-highlight">{casino.bonus}</span>
                            </div>
                            <div className="bonus-deposit">
                                <span className="bonus-min">от {casino.minDeposit}</span>
                                <span className="bonus-multiplier">{casino.depositBonus}</span>
                            </div>
                        </div>

                        {/* ПРОМОКОД */}
                        <div className="promo-block">
                            <div className="promo-content">
                                <div className="promo-text">
                                    <span className="promo-label">Вводи промокод</span>
                                    <span className="promo-code">BEZDEPCHIK</span>
                                </div>
                                <div className="promo-divider"></div>
                                <div className="promo-cash">
                                    <span className="promo-cash-text">Получай свой кэш</span>
                                    <span className="promo-cash-icon">💰</span>
                                </div>
                            </div>
                            <button 
                                className={`promo-copy-btn ${copiedCode === index ? 'copied' : ''}`}
                                onClick={() => handleCopyCode('BEZDEPCHIK', index)}
                            >
                                {copiedCode === index ? 'Скопировано!' : 'Копировать'}
                            </button>
                        </div>

                        {/* Провайдеры */}
                        <div className="casino-providers">
                            {casino.providers.slice(0, 4).map((provider, idx) => (
                                <span key={idx} className="provider-tag">{provider}</span>
                            ))}
                            {casino.providers.length > 4 && (
                                <span className="provider-tag more">+{casino.providers.length - 4}</span>
                            )}
                        </div>

                        {/* Вывод средств */}
                        <div className="casino-withdrawal">
                            <span className="withdrawal-label">Вывод:</span>
                            <div className="withdrawal-items">
                                {casino.withdrawal.map((method, idx) => (
                                    <span key={idx} className="withdrawal-item">{method}</span>
                                ))}
                            </div>
                        </div>

                        {/* Кнопки - обе ведут на партнерскую ссылку */}
                        <div className="casino-actions">
                            <a
                                href={casino.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-review"
                            >
                                Обзор
                            </a>
                            <a
                                href={casino.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-site"
                            >
                                На сайт
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CasinoList;