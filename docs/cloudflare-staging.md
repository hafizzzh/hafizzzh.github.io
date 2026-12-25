# Cloudflare Pages staging setup

This repository keeps GitHub Pages as the production host. Cloudflare Pages is used to create review previews for pull requests.

## Free-plan configuration

Create a Cloudflare account and a Pages project using **Workers & Pages → Create application → Pages → Connect to Git**.

Select `hafizzzh/hafizzzh.github.io` and use:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | Astro (or None) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` |
| Environment variable | `NODE_VERSION=22.23.4` |

Use the Cloudflare Pages Free plan only. Do not enable paid Workers, paid add-ons, or Workers Paid.

## Preview behavior

In the Pages project, open **Settings → Builds & deployments → Branch control** and enable preview deployments for all non-production branches.

For each pull request, Cloudflare Pages should publish a unique preview URL and add a deployment status/link to the PR. Use that preview URL for phone-based review. The primary production website remains GitHub Pages at `https://hafizzzh.github.io`.

Cloudflare may also publish its own production deployment from `main`; this is only a secondary Pages deployment. It does not replace or change the GitHub Pages production site.

## Validation checklist

- [ ] Confirm the Pages project is on the Free plan.
- [ ] Confirm the connected repository is `hafizzzh/hafizzzh.github.io`.
- [ ] Confirm the production branch is `main`.
- [ ] Confirm preview deployments are enabled for non-production branches.
- [ ] Open a pull request and verify that its preview URL appears in the PR.
- [ ] Test the preview URL on a phone before merging.

## Notes

Cloudflare account authorization and project creation must be completed by the account owner in the Cloudflare dashboard. No Cloudflare API token, account ID, or paid credential is required for the Git-integrated Pages setup described here.
