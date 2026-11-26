# Student Activity Management System – Final Source Code (Workshop 1 + 2)

This starter combines the HTML structure from Workshop 1 and the shared CSS design from Workshop 2. It is the static front-end starting point for Workshop 3: PHP – Building Web Services & Dynamic Dashboard.

## Project structure

```text
student-activity-system-workshop3-starter/
├── README.md
└── public/
    ├── index.html
    ├── activities.html
    ├── add-activity.html
    └── css/
        └── style.css
```

## Run the prototype

Open `public/index.html` in a browser. Use the sidebar to navigate between Dashboard, Activities and Add Activity.

## Included

- Three connected pages using semantic HTML.
- One shared external stylesheet linked from all pages.
- Dashboard summary cards and sample activity tables.
- Add Activity form with `title`, `category`, `date`, `description` and `status` fields.
- Reusable button, panel, stat-card, status and form styles.
- Flexbox application layout, CSS Grid summary cards, responsive breakpoint and global `box-sizing: border-box`.

## Current limitations

This is an HTML + CSS prototype. Dashboard values and activity rows are static sample content. The form does not save data yet. PHP APIs and JavaScript Fetch integration are intentionally left for Workshop 3.

## Workshop 3 transition

The workshop guide uses the PHP built-in server with `public` as the document root:

```bash
php -S localhost:8000 -t public
```

Then open `http://localhost:8000`.

In Workshop 3, students can convert the HTML pages to PHP pages (and update navigation links), add API endpoints under `public/api/`, add browser-side JavaScript under `public/js/`, and place the JSON data file in a `data/` directory outside `public/`. Replace the static summary and table rows with API responses, and connect the form to the POST API using Fetch.
