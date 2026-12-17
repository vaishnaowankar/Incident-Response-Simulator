# Deployment

The build output is static files in `dist/`. There are no environment variables or server code.

## Vercel with Git

1. Push the repository to GitHub, GitLab or Bitbucket.
2. In Vercel choose **Add New → Project** and import it.
3. Keep the detected settings and deploy. [`vercel.json`](../vercel.json) supplies the build
   command, output folder and security headers.

## Vercel from your machine

```bash
npx vercel          # preview deployment
npx vercel --prod   # production
```

The CLI asks you to sign in the first time.

## Other hosts

Run `npm run build` and serve `dist/`. Routing uses URL hashes, so no rewrite rules are needed.
Copy the headers from `vercel.json` into your host's configuration.

## Before sharing publicly

- `npm run lint && npm test && npm run build`
- Check that any scenarios you added contain nothing about your real organisation.
