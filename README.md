# holy-bible

A digital Telugu Holy Bible Web App & PWA (`తెలుగు పరిశుద్ధ బైబిల్`) providing easy access to Old and New Testament scriptures, chapters, verses, bookmarks, reading plans, audio reading, and WhatsApp Status verse cards.

## Local Development

Run the local static server (required for Service Worker & ES modules):

```bash
node server.js
```

Or double-click `start-local.bat` on Windows to open `http://localhost:8080`.

## Cloud & Deployment Stack

- **GitHub + Vercel (Hosting & CDN)**: Push `index.html`, `styles.css`, `sw.js`, `manifest.json`, and `icon.svg` to GitHub and connect to Vercel for HTTPS, edge caching, and PWA deployment.
- **Firebase Firestore & Auth**: Backs up user bookmarks and notes across devices in real time.
- **Cloudinary Media CDN**: Delivers auto-compressed (`f_auto,q_auto`) biblical illustrations and Status Card backdrops.
- **Offline Storage**: Uses `IndexedDB` (`TeluguBibleDB`) for 66-book JSON caching and `sw.js` for app-shell offline support.
