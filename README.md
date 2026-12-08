# Sridhar S. — Interview Portfolio

This folder is the **static Netlify-ready version** of your portfolio. It uses HTML, CSS and JavaScript so it can be hosted on Netlify's static hosting. Netlify does not execute PHP or Laravel.

## 1. Personalize before publishing

1. Open `assets/config.js` and replace:
   - `YOUR_EMAIL_ADDRESS` with your professional email.
   - `YOUR_LINKEDIN_PROFILE_URL` with your LinkedIn profile URL.
2. Add your resume PDF at `assets/Sridhar-S-Resume.pdf`.
3. Verify the employment dates, experience total, skills and project descriptions in `index.html`.
4. Add working demo links and screenshots for projects where available.
5. Search the page for `YOUR_` to make sure no placeholders remain.

## 2. Publish on Netlify (fastest)

1. Extract the ZIP file.
2. Open Netlify and sign in: https://app.netlify.com/drop
3. Drag and drop the **`netlify-site` folder** (not the outer ZIP) onto the deploy area.
4. Netlify will publish it and provide a public `*.netlify.app` URL.
5. Open the URL on desktop and mobile and test every link.

To update the site later, edit the files and drag the updated `netlify-site` folder into Netlify again, or connect a GitHub repository for continuous deployment.

## 3. Optional custom domain

In Netlify: Site configuration → Domain management → Add a domain. Follow Netlify's DNS instructions.

## 4. Notes about accuracy

- The portfolio uses only the professional history and project details previously provided.
- Spiro's exact end date and any intervening employment need verification. Update the timeline before sharing.
- The `5+ years` label is based on the experience summary previously supplied. Confirm it against your actual employment dates.
- The RAG project is described as a personal/hands-on project, not production employment.
- Remove or change any skill you would not be comfortable discussing in an interview.
- The stock trading project is described as a simulation concept, not a live brokerage product.

## 5. Laravel source vs Netlify

The site delivered in `netlify-site` is a static export for immediate Netlify hosting. It is not a running Laravel application. A full Laravel deployment requires a PHP-capable host (for example, a VPS or PHP hosting with Composer, PHP and a database if needed). You can later port the same visual design into Laravel Blade.
