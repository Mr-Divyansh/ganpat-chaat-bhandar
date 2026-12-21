# Social Link Preview Setup

This project uses Open Graph metadata and Twitter/X card metadata for link previews.

## Files

- Image source supplied for the project: `src/assets/images/Link preview.png`
- Public production image: `public/og-image.png`
- Metadata tags: `index.html`

The public copy is used because social crawlers need a stable, directly accessible image URL. The production URL is:

`https://ganpat-chaat-bhandar.vercel.app/og-image.png`

## Metadata configured

- `og:title`
- `og:description`
- `og:type`
- `og:url`
- `og:image`
- `og:image:secure_url`
- `og:image:type`
- `og:image:width` and `og:image:height`
- `og:image:alt`
- Twitter/X `summary_large_image` metadata

## After deployment

1. Confirm the deployment is Ready in Vercel.
2. Open the image URL above directly. It should display the PNG without a login.
3. Inspect the production page source and confirm the Open Graph tags are present in the initial HTML.
4. Share the canonical URL in a fresh chat to test the preview.
5. If an app shows an old preview, its crawler may have cached the previous metadata. Use that platform's link-preview debugger/refresh option where available, or wait for its cache to expire.

## Important limitations

Preview rendering is controlled by each messaging/social platform. The site can provide valid metadata and a public image, but cannot force every app to display it immediately or bypass its cache.

The description deliberately presents this as a website concept/demo and does not claim that the restaurant has approved it.
