'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import './navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileActiveDropdown, setMobileActiveDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  // Меняем стиль при скролле
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Закрываем мобильное меню при изменении размера экрана
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMenuOpen(false);
        setMobileActiveDropdown(null);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Блокируем скролл body когда открыто мобильное меню
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const toggleMobileDropdown = (id) => {
    setMobileActiveDropdown(mobileActiveDropdown === id ? null : id);
  };

  const dropdowns = [
    { id: 1, title: 'Топ казино', items: ['Лучшие казино 2026', 'По рейтингу игроков', 'Топ по выплатам', 'Народный рейтинг'] },
    { id: 2, title: 'Казино для новичков', items: ['С бонусом за регистрацию', 'С минимальным депозитом', 'Для начинающих', 'С демо-режимом'] },
    { id: 3, title: 'С выводом денег', items: ['Быстрый вывод', 'На карты РФ', 'На криптовалюту', 'Без верификации'] },
    { id: 4, title: 'Лучшие бонусы', items: ['Бездепозитные', 'За первый депозит', 'Фриспины', 'Кэшбэк'] },
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="nav-container">
        {/* Логотип */}
        <Link href="/" className="logo">
          <span className="logo-text">ТОП<span className="logo-partner">КАЗИНО 2026</span></span>
        </Link>

        {/* Десктопное меню */}
        <div className="nav-menu">
          {dropdowns.map((dropdown) => (
            <div
              key={dropdown.id}
              className="dropdown"
              onMouseEnter={() => setActiveDropdown(dropdown.id)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="dropdown-trigger">
                {dropdown.title}
                <svg
                  className={`dropdown-arrow ${activeDropdown === dropdown.id ? 'rotate' : ''}`}
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              
              <div className={`dropdown-content ${activeDropdown === dropdown.id ? 'show' : ''}`}>
                {dropdown.items.map((item, index) => (
                  <Link key={index} href="#" className="dropdown-item">
                    {item}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Кнопка для мобильного меню */}
        <button
          className={`mobile-menu-btn ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Меню"
        >
          <span className={`hamburger-line ${isMenuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${isMenuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${isMenuOpen ? 'open' : ''}`}></span>
        </button>
      </div>

      {/* Мобильное меню с дропдаунами */}
      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-container">
          {dropdowns.map((dropdown) => (
            <div key={dropdown.id} className="mobile-dropdown">
              <button 
                className="mobile-dropdown-trigger"
                onClick={() => toggleMobileDropdown(dropdown.id)}
              >
                <span>{dropdown.title}</span>
                <svg
                  className={`mobile-dropdown-arrow ${mobileActiveDropdown === dropdown.id ? 'rotate' : ''}`}
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              
              <div className={`mobile-dropdown-content ${mobileActiveDropdown === dropdown.id ? 'show' : ''}`}>
                {dropdown.items.map((item, index) => (
                  <Link 
                    key={index} 
                    href="#" 
                    className="mobile-dropdown-item"
                    onClick={() => {
                      setIsMenuOpen(false);
                      setMobileActiveDropdown(null);
                    }}
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;