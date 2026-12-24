# Voice actor portfolio

Next.js (App Router, TypeScript). Two pages: the portfolio at `/` and bookings at `/email`.

## Add your Instagram reels

1. In Instagram, open the reel, tap Share, then Copy link. The account must be public.
2. Paste the link as `instagramUrl` for that demo in `content/site.ts`.
3. Save a cover image as `public/reels/commercial.jpg`, `character.jpg` or `narration.jpg`.
   Instagram no longer gives websites the thumbnail, so it has to be a file here.

Pressing play opens the reel in a window on the site. Nothing loads from Instagram before that.

## Set up the contact form

The form posts to `/api/contact`, which sends the message through [Resend](https://resend.com).

1. Create a Resend account **with the address where you want to receive messages**.
2. Create an API key there.
3. In Vercel, open Settings > Environment Variables and add `RESEND_API_KEY` and `CONTACT_TO_EMAIL`,
   then deploy again. For local use, copy `.env.example` to `.env.local` and fill it in.

To send from your own domain or to a different inbox, verify the domain in Resend and set
`CONTACT_FROM_EMAIL`. Never put the API key in the code.

## Change the text

- `content/site.ts`: name, email address, demo titles and descriptions, studio details
- `app/page.tsx` and `app/email/page.tsx`: headlines and paragraphs
- `public/images/`: the two photos (keep the file names `portrait.png` and `microphone.png`)

**Before launch, replace the placeholder email in `content/site.ts`.**

## Run it on your computer

Needs Node.js 20.9 or newer.

    npm install
    npm run dev

Then open http://localhost:3000.

## Deploy to Vercel

The site deploys without any settings; the contact form needs the two variables above.

- **With GitHub:** push this folder to a repository, then import it at vercel.com/new.
- **From the terminal:** run `npx vercel`, then `npx vercel --prod`.

Deploy again after changing a reel, a cover or a variable.
