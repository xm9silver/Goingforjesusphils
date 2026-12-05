# Going for Jesus Ministries – Philippines

A simple static website for Going for Jesus World Ministries Church, Inc., the Philippine chapter of Going for Jesus Ministries. The planned address is goingforjesusphils.com. That domain is not connected to this site.

The pages are plain HTML and CSS, with a little JavaScript for the menu and the worship video. You can edit them in any text editor and host the folder on any static web host.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `what-we-believe.html` | About & What We Believe |
| `our-founders.html` | Our Founders |
| `our-churches.html` | Our Churches |
| `leadership.html` | Leadership |
| `bishop-eduardo-tubal-magno.html` | Bishop Eduardo Tubal Magno's Story |
| `contact.html` | Contact |
| `give.html` | Give |

Open `index.html` in a browser to preview the site on your computer. Links between pages use these file names, so keep the names as they are.

## How to edit the text

Open the HTML file for that page and change the words between the tags. Leave the tags (`<p>`, `<h2>`, `<a href="...">`, and so on) in place.

A few titles should stay as they are:

- Bishop Silver Moreno, Founder and Presiding Bishop
- Vicky P. Moreno
- Bishop Eduardo Tubal Magno (always Eduardo), President of the Board of the Philippine chapter

Bishop Silver Moreno and Vicky P. Moreno founded the ministry in 2010. They are the only founders. Use the title Bishop for Bishop Silver Moreno. Do not add a registration number, a tax number, or photos of land or title papers.

## How to change photos

Photos live in the `images` folder. To replace one, use the same file name so the page does not need a new link.

| File | Where it is used |
| --- | --- |
| `images/bishop-silver-and-vicky-moreno.jpg` | Our Founders only. This photo sits alone at the top. |
| `images/elizabeth-moreno.jpg` | Our Founders family row. A tight crop of Elizabeth. |
| `images/vicky-and-hadriel-moreno.jpg` | Our Founders family row. Vicky and Hadriel. |
| `images/bishop-silver-with-hadriel-and-elijah.jpg` | Our Founders family row. Caption must stay: Bishop Silver with his sons Hadriel (left) and Elijah (right). |

Family photos belong only on Our Founders, not on Home. Keep Elizabeth in the same row as the other two family photos. The three photos in that row are shown at the same size.

Bishop Eduardo Tubal Magno's page has an empty portrait space. When an approved photo is ready, you can put the image file in `images` and replace the placeholder box on `bishop-eduardo-tubal-magno.html` with an image tag, for example:

```html
<img src="images/bishop-eduardo-tubal-magno.jpg" alt="Bishop Eduardo Tubal Magno">
```

## Worship & Praise video

The Home page player is set in one file: `js/site-config.js`.

```js
window.GFJ_SITE = {
  youtubeId: "kkIlC3QPn5s",
  youtubeType: "video"
};
```

`youtubeId` is only the ID, not a full web address.

- For a video, use the text after `v=` in a watch link, and set `youtubeType` to `"video"`.
- For a playlist, use the text after `list=`, and set `youtubeType` to `"playlist"`.

The player uses youtube-nocookie.com, a 16:9 frame, and lazy loading. The “Listen on YouTube” link is filled from this same file.

The ID currently in the file is the worship video on the mother site, goingforjesus.com, in the section “Play and listen to Worship Continuously”:

https://www.youtube.com/watch?v=kkIlC3QPn5s

To show the placeholder again instead of a video, set `youtubeId` to `""`.

## How to host it

Cloudflare Pages builds the site from Git.

- Build command: `npm run build`
- Output directory: `_site`
- Node.js 22

Content is edited in Pages CMS ([app.pagescms.org](https://app.pagescms.org)), which commits to this repository. Cloudflare rebuilds on each save. See `docs/setup-cloudflare-and-pages-cms.md` and `docs/how-to-edit-the-website.md`.

Do not put payment forms on the Give page. Gifts go to https://goingforjesus.com/donate until a Philippines PayPal link is approved and added.

## Placeholders still on the site

These are marked with the word Placeholder. They are waiting on a decision or a file. They are not finished facts.

- About: the public name of the school in Ozamiz City
- Our Churches: service times
- Leadership: a board photo, and Bishop Eduardo Tubal Magno's portrait (that portrait space is on his own page)
- Bishop Eduardo Tubal Magno's Story: his portrait and his story
- Contact: a Philippines phone number, and a second office address if one is approved
- Footer (every page): a Philippines phone number
- Give: a future Philippines PayPal option. The U.S. donation link is the live way to give.

The Contact page lists the mailing address: Sanctuary Christian Academy, Pk-1, Lam-an, Ozamiz City 7200, Philippines. The email gfjwmci.2020@gmail.com is the ministry email. The U.S. phone 469-974-5700 and xm9silver@yahoo.com are on Contact and Give only.
