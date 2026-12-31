<a href="https://nezalezhna.org.ua"><img src="images/nezalezhna-ua-1920x272.png" alt="Благодійний фонд «Незалежна»"></a>

# Сайт фонду «Незалежна»

Благодійний фонд «Незалежна» забезпечує Сили оборони України дронами та іншою технікою. За час роботи фонду ми підсилили понад 35 підрозділів.

[Сайт](https://nezalezhna.org.ua) · [English](https://nezalezhna.org.ua/en/) · [Підтримати](https://nezalezhna.org.ua/#pay) · [Instagram](https://www.instagram.com/nezalezhna.foundation/) · [Facebook](https://www.facebook.com/nezalezhna.foundation)

## Як влаштовано

Звичайні HTML, CSS і JavaScript. Збирати чи встановлювати нічого не треба.

| Файл | Що там |
|---|---|
| `index.html` | головна українською |
| `en/index.html` | головна англійською |
| `donate.html` | переадресація зі старої адреси на реквізити |
| `assets/site.css` | оформлення обох версій |
| `assets/site.js` | кнопки «Копіювати» |
| `assets/fonts/` | шрифти Montserrat та Onest |
| `images/*.svg` | логотип, банер, дрон, поле |
| `images/nezalezhna-*-1080x679.png` | картинка для посилань у соцмережах |

## Запустити в себе

```sh
python3 -m http.server 8000
```

Сайт відкриється на http://localhost:8000

## Як змінити

Тексти, реквізити та звіти є в обох версіях, тому правте і `index.html`, і `en/index.html`.

**Реквізити.** Значення записане двічі: у тексті та в `data-copy`, звідки його бере кнопка «Копіювати». Міняйте обидва, інакше на сторінці буде один рахунок, а скопіюється інший.

```html
<dd class="iban">UA00 0000 …</dd>
<dd class="act"><button class="copy" type="button" data-copy="UA000000…" …>Копіювати</button></dd>
```

**Звіт.** Додайте новий `<li>` першим у списку розділу `reports`. Якщо суми немає, приберіть рядок `sum`.

```html
<li>
    <a href="посилання на допис" target="_blank" rel="noopener">
        <time datetime="2026-12">Грудень 2026</time>
        <span class="what"><b>Що передали</b> для кого</span>
        <span class="sum">100&nbsp;000&nbsp;грн</span>
    </a>
</li>
```

**Банка monobank.** Посилання на кнопці в блоці `jar`.

## Публікація

Кожен push у `main` автоматично публікується на nezalezhna.org.ua через Cloudflare Pages, зазвичай за хвилину.

Репозиторій публічний: не додавайте сюди паролі, особисті дані та фото, які не можна показувати всім.

---

**In English.** The Nezalezhna Charitable Foundation provides Ukraine’s Defence Forces with drones and other equipment. This repository holds the source of [nezalezhna.org.ua](https://nezalezhna.org.ua/en/). If you are able, please [support our work](https://nezalezhna.org.ua/en/#pay).
