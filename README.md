# Minu Valentina Z - Portfolio (React + Vite + Tailwind)

## EmailJS setup (contact form)
1. At https://dashboard.emailjs.com add an Email Service -> copy the **Service ID**.
2. Create a Template. Use these variables exactly (they match the form field names):
   `{{name}}`, `{{email}}`, `{{message}}`. Set **Reply-To** to `{{email}}` and **To Email** to your inbox.
3. Account -> General -> copy your **Public Key**.
4. `cp .env.example .env`, fill in the 3 values, restart `npm run dev`.
5. Netlify: add the same 3 variables under Environment variables, then trigger a new deploy
   (Vite bakes env vars in at build time, so a redeploy is required).
6. EmailJS dashboard -> Account -> Security: allow your Netlify domain if you restrict origins.

## Run
`npm install && npm run dev`
