# To the Heart I Never Wanted to Hurt

## Run it
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in.
3. `npm run dev`, then open http://localhost:3000

## Gmail app password (for SMTP_PASS)
1. Turn on 2-Step Verification in your Google Account.
2. Open https://myaccount.google.com/apppasswords and create a password.
3. Paste the 16 letters into `SMTP_PASS` without spaces. It is not your normal password.

## Make it yours
- Edit `content.ts` and replace every [bracketed] line.
- Put photos in `public/photos/` and set each `src` in `content.ts`.
- Add your song as `public/music.mp3`.

## Put it online (Vercel)
Push to GitHub, import the repo in Vercel, add SMTP_USER, SMTP_PASS and MAIL_TO
under Environment Variables, then deploy. Send yourself a test message first.
