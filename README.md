# Aarth Realtor

Website of Aarth Realtor, a property agency in Ulwe, Navi Mumbai: https://aarth-realtor.vercel.app

Visitors can see starting prices to buy or rent, filter them, estimate a loan payment, and send an enquiry.

![The first screen, with starting prices](./thumbnail.webp)

## Run it

You need Node.js 24.

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # prices, loan formula, filters, enquiry message
npm run lint
npm run build
```

## Change the content

- `src/data/site.js`: phone, email, address, team, services, jobs, reviews
- `src/data/properties.js`: prices, property types and budget filters
- `src/data/photos.js` and `src/images/`: one photo for each property

## How enquiries work

There is no server or email account behind the form. It writes the message and opens it in the visitor's own WhatsApp or email app, addressed to the phone and email in `src/data/site.js`.

## Settings

`NEXT_PUBLIC_SITE_URL` (optional): the public address, used in the sitemap and link previews. The default is the Vercel address.

## Authors

Designed and developed by [Mukesh Sharma](https://mukesh-sharma.vercel.app/) and [Nitin Prajapati](https://nitin-prajapati.vercel.app).
