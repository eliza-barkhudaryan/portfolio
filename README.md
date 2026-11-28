# Eliza Barkhudaryan — Portfolio

A portfolio website for music, scores, photography, and writing. Pages read their lists from [storage.elizabarkhudaryan.me](https://storage.elizabarkhudaryan.me).

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Adding Content

The lists you upload live in `upload/`. That folder is gitignored. Each `objects.json` goes in the matching folder on storage, next to its media files.

### Music

Tracks. Edit `upload/music/objects.json`, then upload it to `music/objects.json`. `path` is the audio file’s URL, or a filename in that folder.

```json
{
  "name": "Song Title",
  "description": "Description of the piece...",
  "path": "your-song-file.mp3"
}
```

### Scores

Short videos of sound design and film scoring, picture with sound. Edit `upload/scores/objects.json`, then upload it to `scores/objects.json`. Put the strongest clip first.

`path` is a video URL, or a video filename in that folder (`.mp4`, `.webm`, or `.mov`). `kind` is the skill the clip shows, `Sound design` or `Score`.

```json
{
  "name": "Theme Title",
  "description": "What this clip is doing.",
  "path": "theme.mp4",
  "kind": "Score"
}
```

### Photography

1. Add the images to the `photography` folder on storage.
2. Edit `photography/objects.json`:

```json
{
  "name": "Photo Series Title",
  "description": "Description of the series...",
  "photo_objects": [
    {
      "name": "Individual Photo Title",
      "description": "Description of this specific photo...",
      "path": "image1.jpg"
    },
    {
      "name": "Another Photo Title",
      "description": "Description of this photo...",
      "path": "image2.jpg"
    }
  ]
}
```

### Writing

Edit `writing/objects.json` on storage:

```json
{
  "name": "Article Title",
  "description": "Description of the piece...",
  "url": "https://link-to-your-article.com",
  "linkLabel": "Read Article"
}
```

## Deploy to GitHub Pages

1. Build the project: `npm run build`
2. The `dist` folder contains the deployable files
3. Push to GitHub and enable Pages from the `dist` folder or use GitHub Actions

## Structure

```
portfolio/
├── upload/                       # Local copies to upload. Gitignored.
│   ├── music/objects.json        # Tracks
│   └── scores/objects.json       # Score and sound-design videos
├── src/
│   ├── pages/
│   │   ├── Music.ts              # music/objects.json
│   │   ├── Scores.ts             # scores/objects.json
│   │   ├── Photography.ts        # photography/objects.json
│   │   ├── Writing.ts            # writing/objects.json
│   │   └── Contacts.ts
│   ├── storage.ts
│   ├── types.ts
│   ├── main.ts
│   └── style.css
└── index.html
```

