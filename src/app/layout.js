import "./styles//globals.css";

export const metadata = {
  title: "BETPARTNER",
  description: "Лучшие онлайн казино с бонусами и быстрыми выплатами. Рейтинг, отзывы и советы для игроков. Выбирайте надежные казино с выгодными условиями на BETPARTNER.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        {children}
      </body>
    </html>
  );
};