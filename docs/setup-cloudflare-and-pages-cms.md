# Setup for GitHub, Cloudflare Pages, and Pages CMS

The site is already built for this. These are the steps to connect hosting and the editor. Do them once.

## Build settings

- Build command: `npm run build`
- Build output directory: `_site`
- Node.js version: 22 (the repo includes `.node-version`)
- Root directory: the repository root (leave blank)

`npm run build` runs Eleventy. The live files are written to `_site`.

## 1. GitHub

1. Create a new GitHub repository. Do not add a README in GitHub if you are pushing this project, so the histories do not conflict.
2. Push this project to that repository, on the branch you want Cloudflare to publish. Use `main` unless you choose another production branch.
3. The GitHub account that owns the repository must be able to install a GitHub App.

## 2. Cloudflare Pages

The project `goingforjesusphils` is already on Cloudflare Pages from a direct upload, and `goingforjesusphils.com` already points at it.

1. Open the Cloudflare Pages project `goingforjesusphils`.
2. Connect it to the GitHub repository (Settings, then Builds, or the “Connect to Git” path Cloudflare shows for a project that was created by direct upload).
3. Production branch: `main` (or the branch you pushed).
4. Build command: `npm run build`
5. Build output directory: `_site`
6. Environment variable, if it does not pick up `.node-version`: `NODE_VERSION` = `22`
7. Save and deploy. The first Git build replaces the direct-upload files.
8. Confirm the custom domain `goingforjesusphils.com` is still attached.

## 3. Pages CMS

1. Sign in at [app.pagescms.org](https://app.pagescms.org) with GitHub.
2. Install the Pages CMS GitHub App on the account that owns the repository, with access to this repository.
3. Open the repository in Pages CMS. It reads `.pages.yml` from the repository.
4. Open Home and Our Churches and confirm the fields match the live site. Do not save unless you meant to change something.
5. Go to Collaborators, choose Invite collaborator, and enter Bishop Eduardo Tubal Magno’s email. Send the invitation.
6. Send him `docs/how-to-edit-the-website.md` and the link from the invitation.

He signs in with that email. He does not need a GitHub account. Each Save commits to `main` and Cloudflare rebuilds the site.

To let someone else take over later, invite their email the same way. A person who should also manage invitations needs GitHub write access to the repository, or you invite them and they edit content only.
