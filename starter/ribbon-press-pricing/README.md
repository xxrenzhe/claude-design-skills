# Ribbon Press pricing page

One page to start from: `/pricing/`, with a price slider that hands the chosen volume to the signup page. "Parcelwick", its prices and its customers are made up. Replace them with your own.

```bash
npx serve .
# open http://localhost:3000/pricing/
```

- **Only this page is here.** Its links point to pages of the full design (`/signup/`, `/contact/`, `/customers/…`), so they answer 404 until you build those pages or change the links.
- The slider writes the volume into the link of the plan button: `/signup/?volume=2500`. Read `volume` on your signup page and show the plan and price again there.
- The addresses start with `/`. Put the files at the root of a site, or change the addresses.
- Fonts: Newsreader, Inter and JetBrains Mono, in `fonts/`, each with its license (SIL Open Font License 1.1). Copy the license together with the font.
