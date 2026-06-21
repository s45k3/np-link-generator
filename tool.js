// Browser logic for Генератор ссылок: WhatsApp, Telegram, MAX, Email, Телефон
// Live tool: https://nepolyakov.ru/tools/link-generator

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
