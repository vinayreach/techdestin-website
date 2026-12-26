# TechDestin website

Static website for TechDestin Inc. (www.techdestin.com): 61 pages, no framework, ready for Vercel.

## Edit and rebuild
- All copy lives in `tools/content.mjs` (services, staffing models, roles, industries, jobs, articles, values, FAQs).
- Page layouts live in `tools/build.mjs`.
- Styles: `public/css/site.css`. Scripts: `public/js/site.js` (menu, contact form, GSAP scroll animation).
- Rebuild after any change: `node tools/build.mjs` (writes HTML into `public/`).

## Preview locally
    cd public && python3 -m http.server 8811
Then open http://localhost:8811

## Deploy to Vercel
1. Push this folder to a GitHub repo.
2. In Vercel, import the repo. `vercel.json` already sets the output folder to `public` with no build step.
3. Add the domain techdestin.com / www.techdestin.com in Vercel > Settings > Domains.

## Contact form
The site is static, so the contact form opens the visitor's email app with the message filled in
(careers enquiries to hr@techdestin.com, everything else to info@techdestin.com).

## Brand
- Colours from the official stationery: lime #D2D64D, black #141414.
- Font: Poppins (OFL, self-hosted in `public/fonts`).
- Logo files in `public/brand/` were rendered from the stationery PDFs.

## Photo credits (Unsplash License)
- hero-team: Smartworks Coworking, https://unsplash.com/photos/ (image id photo-1577962917302-cd874c4e31d2)
- consult-discuss: Vitaly Gariev, https://unsplash.com/photos/ (image id photo-1758691737278-3af15b37af48)
- collab-laptop: Vitaly Gariev, https://unsplash.com/photos/ (image id photo-1758691737083-0e7fdbde0f05)
- mentor: Mimi Thian, https://unsplash.com/photos/ (image id photo-1531539427495-97c44a449837)
- exec-team: Gatot Adri, https://unsplash.com/photos/ (image id photo-1754531976828-69e42ce4e0d9)
- senior-consultant: litoon dev, https://unsplash.com/photos/ (image id photo-1758728119257-d88284600a48)
- engineer-laptop: Fotos, https://unsplash.com/photos/ (image id photo-1637589308599-3478cc55510d)
- engineer-chair: Hasibullah Sahil, https://unsplash.com/photos/ (image id photo-1686249959385-ee6c7dcdf0ec)
- leader-portrait: Kamal Dharma Teja Dasari, https://unsplash.com/photos/ (image id photo-1778692258270-bc0e80e975c0)
- dev-pair: phyo min, https://unsplash.com/photos/ (image id photo-1681569685386-b7bda397672e)
- dev-imac: Patrick Amoy, https://unsplash.com/photos/ (image id photo-1555747590-6d40108fae52)
- pro-laptop-office: BaljkanN4, https://unsplash.com/photos/ (image id photo-1766066014773-0074bf4911de)
- pro-window: Russell Barrientos, https://unsplash.com/photos/ (image id photo-1720501828093-c792c10e3f0b)
- woman-phone: Vitaly Gariev, https://unsplash.com/photos/ (image id photo-1790597034817-4cc9d668ba40)
- woman-laptop: Vitaly Gariev, https://unsplash.com/photos/ (image id photo-1790597037959-1fc103a18ab3)
- man-typing: Gorilla ROI Data Connector, https://unsplash.com/photos/ (image id photo-1783538771515-78a987fcdbbf)
- devs-office: Patrick Amoy, https://unsplash.com/photos/ (image id photo-1558698972-c50e325e6799)
- coding-dark: Mohammad Rahmani, https://unsplash.com/photos/ (image id photo-1623479322729-28b25c16b011)
- devops-monitors: Abu Saeid, https://unsplash.com/photos/ (image id photo-1719400471588-575b23e27bd7)
- woman-computer: EqualStock, https://unsplash.com/photos/ (image id photo-1741707041270-e51118f9553d)
- businessmen-notes: blue sky, https://unsplash.com/photos/ (image id photo-1785902082866-384f1df89285)
- whiteboard: Christina @ wocintechchat.com, https://unsplash.com/photos/ (image id photo-1573166364524-d9dbfd8bbf83)
- interview: Christina @ wocintechchat.com, https://unsplash.com/photos/ (image id photo-1573497620053-ea5300f94f21)
- engineers-site: Fiqih Alfarish, https://unsplash.com/photos/ (image id photo-1774600166834-175d06febcd4)
- young-team: Võ Mạnh Đức, https://unsplash.com/photos/ (image id photo-1711385532992-9d620284a943)
- open-office: Arlington Research, https://unsplash.com/photos/ (image id photo-1560264280-88b68371db39)
- office-interior: The Yardcoworking, https://unsplash.com/photos/ (image id photo-1765366417030-16d9765d920a)
- datacenter-aisle: İsmail Enes Ayhan, https://unsplash.com/photos/ (image id photo-1584169417032-d34e8d805e8b)
- server-cables: Taylor Vick, https://unsplash.com/photos/ (image id photo-1558494949-ef010cbdcc31)
- datacenter-white: Tony Marinescu, https://unsplash.com/photos/ (image id photo-1784652852605-6945598f2af3)
- healthcare: Navy Medicine, https://unsplash.com/photos/ (image id photo-1776104501583-3c83f2adfc3d)
- finance: Floriane Vita, https://unsplash.com/photos/ (image id photo-1462206092226-f46025ffe607)
- manufacturing: Homa Appliances, https://unsplash.com/photos/ (image id photo-1716191299980-a6e8827ba10b)
- logistics: Trans Russia, https://unsplash.com/photos/ (image id photo-1761195696590-3490ea770aa1)
- retail: Zooey Li, https://unsplash.com/photos/ (image id photo-1771033834141-023d630b3965)
- telecom: Sergej, https://unsplash.com/photos/ (image id photo-1782055984204-43c6cdfb99b1)
- austin: Carlos Delgado, https://unsplash.com/photos/ (image id photo-1530089711124-9ca31fb9e863)
- public-sector: Harry Shelton, https://unsplash.com/photos/ (image id photo-1554469384-e58fac16e23a)
