# Генератор ссылок: WhatsApp, Telegram, MAX, Email, Телефон

> Бесплатный генератор кликабельных ссылок для сайта: WhatsApp с текстом, Telegram в двух форматах (t.me и tg://resolve в обход блокировки), мессенджер MAX, mailto и tel. Без ошибок в синтаксисе.

[![license](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

**▶ Use the free online tool: [Генератор ссылок: WhatsApp, Telegram, MAX, Email, Телефон](https://nepolyakov.ru/tools/link-generator)** — no install, runs in your browser.

This repository holds the open-source logic behind [Генератор ссылок: WhatsApp, Telegram, MAX, Email, Телефон](https://nepolyakov.ru/tools/link-generator), a free marketing-engineering tool by [Nikolai Polyakov](https://nepolyakov.ru/about).

## FAQ

### Почему ссылка на телефон не всегда открывает набор номера?

Проблема обычно в лишних символах в атрибуте href (пробелы или скобки). Смартфоны требуют чистый цифровой ряд, начинающийся с +. Наш генератор чистит номер автоматически.

### Зачем кодировать текст в WhatsApp-ссылке?

Кириллица и пробелы — это спецсимволы, которые ломают URL. Чтобы сообщение дошло до мессенджера корректно, мы преобразуем его по стандарту RFC 3986.

### Почему для Telegram два варианта ссылки?

Ссылка через домен t.me универсальна, но некоторые провайдеры блокируют этот домен, и без VPN в браузере она не открывается. Конструкция tg://resolve?domain=ник открывает приложение Telegram напрямую и обходит такую блокировку. Минус второго варианта: ссылка не сработает, если Telegram не установлен, поэтому на сайте удобно давать оба варианта.

### Какой формат ссылки у мессенджера MAX?

Для публичного ника, бота или канала работает формат max.ru/ник. У личного профиля без публичного ника ссылка имеет вид max.ru/u/хеш, и её получают через QR-код в самом приложении.

### Нужно ли открывать мессенджеры в новом окне?

Да, мы автоматически добавляем атрибут target="_blank" для Telegram и WhatsApp, чтобы при переходе в приложение пользователь не закрывал ваш сайт.

### Как сделать ссылку на WhatsApp с текстом?

Введите номер в международном формате и текст сообщения — генератор соберёт ссылку вида https://wa.me/номер?text=... с автоматическим кодированием кириллицы. По клику у пользователя откроется чат WhatsApp с уже подставленным сообщением.

## Reference implementation

The browser logic extracted from the live tool:

```js
function generateTel() {
            const input = document.getElementById('tel-input').value;
            const clean = input.replace(/[^0-9+]/g, '');
            document.getElementById('tel-result').innerText = `<a href="tel:${clean}">${input || 'Позвонить'}</a>`;
        }
        function generateMail() {
            const email = document.getElementById('email-addr').value;
            const subj = document.getElementById('email-subj').value;
            let href = `mailto:${email}`;
            if (subj) href += `?subject=${encodeURIComponent(subj)}`;
            document.getElementById('mail-result').innerText = `<a href="${href}">${email || 'Написать'}</a>`;
        }
        function generateWA() {
            const phone = document.getElementById('wa-phone').value.replace(/[^0-9]/g, '');
            const text = document.getElementById('wa-text').value;
            let href = `https://wa.me/${phone}`;
            if (text) href += `?text=${encodeURIComponent(text)}`;
            document.getElementById('wa-result').innerText = `<a href="${href}" target="_blank">WhatsApp</a>`;
        }
        function generateSMS() {
            const phone = document.getElementById('sms-phone').value.replace(/[^0-9+]/g, '');
            const text = document.getElementById('sms-text').value;
            let href = `sms:${phone}`;
            if (text) href += `?body=${encodeURIComponent(text)}`;
            document.getElementById('sms-result').innerText = `<a href="${href}">Написать SMS</a>`;
        }
        function generateTG() {
            let user = document.getElementById('tg-user').value.replace('@', '').trim();
            document.getElementById('tg-result').innerText = `<a href="https://t.me/${user}" target="_blank">Telegram</a>`;
            document.getElementById('tg-app-result').innerText = `<a href="tg://resolve?domain=${user}">Telegram</a>`;
        }
        function generateMAX() {
            let user = document.getElementById('max-user').value.replace('@', '').trim();
            document.getElementById('max-result').innerText = `<a href="https://max.ru/${user}" target="_blank">MAX</a>`;
        }
        function copyToClipboard(elementId, btnElement) {
            const text = document.getElementById(elementId).innerText;
            navigator.clipboard.writeText(text).then(() => {
                const oldText = btnElement.innerText;
                btnElement.innerText = "Скопировано!";
                btnElement.style.background = "#28a745";
                setTimeout(() => { btnElement.innerText = oldText; btnElement.style.background = ""; }, 1500);
            });
        }
```

## Related tools

- [All marketing engineering tools](https://nepolyakov.ru/tools/)
- [About the author](https://nepolyakov.ru/about) — Nikolai Polyakov

## License

[MIT](./LICENSE) © [Nikolai Polyakov](https://nepolyakov.ru)
