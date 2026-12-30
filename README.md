# Telegram Mini App — Партнёрка Достависта 14+

Статический веб-сайт и Telegram Mini App для выдачи реферального кода **`7TFNENS`** и подключения курьеров с 14 лет под наставничеством `@Feexees`.

## Что внутри
- `index.html` — 4 структурированных «листа» (Старт, Города, Гайд 14+, Скачать) + `telegram-web-app.js` (`MainButton`, `HapticFeedback`, `openLink`, `openTelegramLink`, параметры `?ref=` и `startapp`).
- `styles.css` — строгая реализация дизайн-системы **XLSX Design System** (`borderless-first`, выравнивание чисел вправо, чередование строк `#FFFFFF` / `#F7F7F5`, 3 цветовые роли, переключатель палитр `01 professional` / `02 warm` / `05 muji` / `09 bottega` / `11 bloomberg`).
- `app.js` — копирование кода, поиск и фильтр по 11 городам, калькулятор смены с авто-расчётом НПД (блокировка авто для 14–17 лет), чеклист верификации (7 шагов в `localStorage`) и авто-шаблон сообщения для `@Feexees`.
- `.github/workflows/deploy-pages.yml` и `.nojekyll` — готовый авто-деплой на **GitHub Pages**.

## Хостинг на GitHub Pages (HTTPS, бесплатно)
1. Создайте новый **публичный** репозиторий на GitHub (например, `dostavista-miniapp`).
2. Отправьте файлы из этой папки в ветку `main`:
   ```powershell
   cd c:\Users\fort3\Downloads\dostavista_miniapp
   git remote add origin https://github.com/ВАШ_НИК/dostavista-miniapp.git
   git push -u origin main
   ```
   *(Либо загрузите файлы из этой папки через кнопку **Upload files** в интерфейсе GitHub).*
3. Откройте в репозитории **Settings → Pages**:
   - **Source:** выберите `GitHub Actions` (или `Deploy from a branch` → `main` / `(root)`).
4. После публикации получите готовую ссылку вида `https://ВАШ_НИК.github.io/dostavista-miniapp/`.

## Подключение к боту (`dostavista_bot`)
- Ссылка сразу подключается через админ-панель бота (`⚙️ Админ-панель → 🌐 URL Mini App (GitHub)`) или через `.env` (`MINI_APP_URL=https://...`).
- Бот автоматически подставляет `?ref=ТЕКУЩИЙ_КОД` в кнопку Mini App и в кнопку меню чата (`MenuButtonWebApp`).
- Важно: `BOT_TOKEN` и файл `.env` остаются только у вас на сервере/ПК (защищены `.gitignore` в `dostavista_bot`) и **никогда не публикуются в GitHub-репозиторий**.
