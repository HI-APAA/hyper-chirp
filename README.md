# 🐒 APAA — Hyper Chirp

A small social feed app where you can post short messages ("chirps"), browse what others posted, like posts and search the feed. Built with plain HTML, CSS and JavaScript on top of the Hyper Chirp REST API.

**🔗 Live demo:** [hi-apaa.github.io/hyper-chirp](https://hi-apaa.github.io/hyper-chirp/)


## ✨ Features

- **Feed:** loads all chirps from the API and shows them as post cards
- **Post a chirp:** write a message, add an optional tag, and post anonymously if you want
- **Likes:** like a post once; liked posts stay marked after reload (saved in `localStorage`)
- **Search:** find chirps by keyword, with a "no results" message when nothing matches
- **Username:** a welcome pop-up asks for a name on first visit; change it any time on the profile page
- **Loading and error states:** loading indicators on buttons, and error cards with retry when a request fails
- **Responsive layout:** separate header/sidebar and footer navigation for desktop and mobile

## 🛠️ Built with

- HTML5
- CSS3 (no frameworks)
- Vanilla JavaScript (ES modules, `fetch`, `async/await`)
- `localStorage` for username and liked posts
- [Hyper Chirp API](https://hyperchirp.vercel.app/api/chirps)
- Git & GitHub (feature branches, pull requests and code review)
- GitHub Pages for hosting

## 🔌 API

Base URL: `https://hyperchirp.vercel.app/api/chirps`

| Action | Method | Endpoint |
| --- | --- | --- |
| Get all chirps | `GET` | `/api/chirps` |
| Post a chirp | `POST` | `/api/chirps` |
| Like a chirp | `POST` | `/api/chirps/:id/like` |
| Search chirps | `GET` | `/api/chirps/search?search=term` |

Example body for posting a chirp:

```json
{
  "author_name": "APAA",
  "content": "Hello APAA!",
  "tag": "hello",
  "is_anonymous": false
}
```

## 📁 Project structure

```
hyper-chirp/
├── index.html      # Feed (home)
├── form.html       # Write and post a chirp
├── search.html     # Search chirps
├── profile.html    # Change username
├── css/
│   ├── styles.css  # Global styles, header, footer, layout
│   ├── feed.css    # Feed and post cards
│   └── form.css    # Forms, pop-up, error cards
├── js/
│   └── script.js   # API calls, rendering, likes, search, username logic
├── assets/
│   ├── icons/      # UI icons (SVG)
│   └── img/        # Logo, avatars, background patterns
└── demo/           # Early static design demos of the feed and form
```

## 👥 Team

| Name | GitHub | Main contributions |
| --- | --- | --- |
| Anette Essel | [@doublealarm](https://github.com/doublealarm) | Search page, like feature, error messages, username pop-up and profile page, bug fixes, code review and merging |
| Alma Zanjanian | [@Alma-fed](https://github.com/Alma-fed) | Design, HTML, CSS, fetching and rendering the feed, form page layout and styling, anonymous checkbox, responsive footer |
| Ayodeji Dairo | [@dairodeji-sketch](https://github.com/dairodeji-sketch) | Post form and submit logic |
| Parisa Gheisari | [@paruxi](https://github.com/paruxi) | Design, HTML, CSS, fetching and rendering the feed, post card and feed styling, header and sidebar layout, loading states |


## 📚 What we learned
- Working with a REST API using `fetch` (GET and POST)
- Handling loading, empty and error states
- Building DOM elements safely with `createElement` instead of `innerHTML`
- Saving user data in the browser with `localStorage`
- Collaborating in Git with branches, pull requests and reviews

## 🙏 Credits

- Project made at Hyper Island 
- API: Hyper Chirp API (`hyperchirp.vercel.app`)
