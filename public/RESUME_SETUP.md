# Resume Setup

Place your latest tailored resume PDF at:

`public/resume.pdf`

Once placed there, the **View Resume** button in the portfolio navigation bar will automatically detect it, preview it in an embedded viewer, and provide one-click download and open actions.

You can replace `public/resume.pdf` at any time without modifying any React components. To point to an externally hosted PDF URL instead, update `RESUME_CONFIG.url` inside `src/data/portfolio.ts`.
