# Scalar

The homepage of Scalar, an agency offering ads, websites and automation in Nigeria.

- Words, services and questions: `lib/site.ts`
- Colours: the top of `app/globals.css`
- Pages: `app/`, and the parts they share: `components/`
- Posts about our work: `content/work/`

Run `npm install` once, then `npm run dev`, and open http://localhost:3000.
`npm run build` puts the finished site in the `out` folder.

The real WhatsApp number is never committed. Set `NEXT_PUBLIC_WHATSAPP_NUMBER`
in `.env.local` and in the hosting settings.

## Add a post

1. Put the picture in `public/work/`. Use small letters and no spaces, like `ada-salon.jpg`.
2. Copy `content/work/_copy-this.md` and name the copy after the job, like `ada-salon.md`.
3. Change the words and save. The post shows on the Work page and, if it is one of the four newest, on the home page.

A file whose name starts with `_` stays hidden, so you can keep drafts there.
