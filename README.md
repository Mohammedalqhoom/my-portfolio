# Mohammad Al-Qhoom — Software Portfolio

A bilingual (English/Arabic) portfolio of business systems, desktop applications, web software, and mobile projects.

**[Visit the portfolio](https://mohammedalqhoom.github.io/my-portfolio/)** · [GitHub](https://github.com/Mohammedalqhoom) · [LinkedIn](https://www.linkedin.com/in/mohammad-al-qhoom-4406a5394/)

## Selected work

| Project | Evidence |
| --- | --- |
| Tailoring Management System (MTS) | [Collaborative C# / WinForms / SQL Server repository](https://github.com/MOGAHEDMOHAMMED/Tailoring-Management-System_MTS) |
| Tajer | Flutter, SQLite and Firebase; [system reference](assets/tager-system-reference.pdf), existing application screenshots |
| Rowad Collect | PHP, MySQL and PDF financial reporting; system description in the portfolio |
| SEJL | [Flutter financial-records application](https://github.com/Mohammedalqhoom/SEJL) |
| Bank Management System | [C++ console business system](https://github.com/Mohammedalqhoom/Bank-Management-System-CPP) |
| ATM System | [C++ console application](https://github.com/Mohammedalqhoom/ATM-System-CPP) |
| RWAD Logo Studio | [React/Canvas visual branding tool](https://github.com/Mohammedalqhoom/rwad-logo-studio) |
| My Notes | [RTL JavaScript notes application](https://github.com/Mohammedalqhoom/My_note.-) |

The site's project details include only the code or documentation publicly available. The portfolio itself is also listed as a source-backed project.

## Repository

- `index.html`: public page, SEO metadata and certificate links.
- `app.js`: bilingual content, evidence-backed project cards, local preferences, and public links.
- `styles.css`: existing base styles and retained compatibility.
- `identity.css`: responsive monochrome visual identity, one blue accent, light and dark themes, keyboard focus, and reduced-motion support.
- `assets/`: original visuals, certificates and technical documentation.
- `tests/portfolio-smoke.cjs`: dependency-free Node smoke tests.

## Run locally

No dependencies or build process are required. From the repository root:

```sh
python -m http.server 8000
```

Open `http://localhost:8000`.

To run the source-level smoke tests with Node.js 18 or later:

```sh
node --check app.js
node --test tests/portfolio-smoke.cjs
```

The smoke tests validate the script's public-page rendering logic using a lightweight mock DOM, language and theme persistence, migration from previous data, source references, local assets and text-contrast tokens. A real browser check on desktop and mobile should also precede deployment to GitHub Pages.

## العربية

معرض أعمال محمد القحوم، مطور برمجيات مهتم بأنظمة الأعمال وقواعد البيانات وتطبيقات سطح المكتب والويب والموبايل. يدعم الموقع العربية والإنجليزية والمظهر الفاتح والداكن. يمكن تشغيله محليًا بدون تثبيت حزم إضافية، وتظهر فيه روابط الأدلة العامة المتاحة لكل مشروع دون روابط وهمية أو ادعاء ملكية فردية لمشروع تعاوني.
