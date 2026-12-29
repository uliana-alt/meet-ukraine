# Як опублікувати сайт на meetukraine.com

Нічого з цього не роблять без прямої згоди власниці. Спершу має бути виконано список «Що лишилося до публікації» у `HANDOFF.md`.

## 1. Дозволити GitHub Pages

GitHub Pages працює, якщо репозиторій публічний або якщо акаунт має платний план GitHub Pro. Треба вибрати одне:

- **Публічний репозиторій**: безплатно, але всі побачать чернетки й приховані сторінки.
- **GitHub Pro**: репозиторій лишається приватним, публічним буде тільки сайт. Краще для нас, бо сторінки виходитимуть поступово.

## 2. Увімкнути Pages і додати домен

1. На GitHub відкрити репозиторій, **Settings → Pages**.
2. У полі **Source** вибрати **GitHub Actions**.
3. У полі **Custom domain** ввести `meetukraine.com` і натиснути **Save**. Це роблять до змін у DNS, щоб домен не зайняв хтось інший. Файл `CNAME` не потрібен.

## 3. Налаштувати DNS у Cloudflare

У Cloudflare відкрити `meetukraine.com`, **DNS → Records**. Прибрати старі записи `A`, `AAAA` і `CNAME` для `@` та `www`, якщо вони є. **Записів `MX` і `TXT` не чіпати: на них працює пошта hello@meetukraine.com.** Додати:

| Тип   | Імʼя  | Значення               | Proxy    |
| :---- | :---- | :--------------------- | :------- |
| A     | `@`   | `185.199.108.153`      | DNS only |
| A     | `@`   | `185.199.109.153`      | DNS only |
| A     | `@`   | `185.199.110.153`      | DNS only |
| A     | `@`   | `185.199.111.153`      | DNS only |
| CNAME | `www` | `uliana-alt.github.io` | DNS only |

Сіра хмаринка (DNS only) потрібна, щоб GitHub зміг видати сертифікат.

## 4. Опублікувати

1. У `site.config.ts` поставити `indexable: true`, щоб сайт бачили пошуковики.
2. На GitHub: **Actions → Deploy to GitHub Pages → Run workflow**.
3. Зачекати, доки обидва кроки стануть зеленими.

## 5. Увімкнути HTTPS

У **Settings → Pages** поставити позначку **Enforce HTTPS**. Вона може зʼявитися не одразу: зміни DNS і сертифікат іноді займають до доби.

## 6. Увімкнути статистику

Коли HTTPS запрацює, у Cloudflare:

1. **SSL/TLS → Overview**: вибрати режим **Full**.
2. **DNS → Records**: увімкнути помаранчеву хмаринку (Proxied) для записів `@` і `www`.
3. **Web Analytics**: перевірити, що відвідування рахуються, і рахуються один раз.

## 7. Перевірити

- https://meetukraine.com відкривається, а `www` веде туди само
- мови перемикаються, картинки й відео працюють, неіснуюча адреса показує сторінку 404
- посилання в месенджері показує картинку сторінки
- додати сайт у Google Search Console і надіслати `sitemap-index.xml`

Перевірка налаштувань: `dig meetukraine.com +noall +answer -t A`.

Джерело: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
