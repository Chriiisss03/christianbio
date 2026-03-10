# christianbio

Interactive single-page bio website inspired by modern link-in-bio layouts, built for GitHub Pages.

## Features

- Click-to-enter intro overlay
- Typed headline effect
- Config-driven social links
- Live Discord status (Lanyard API)
- Spotify background music controls (play/pause, reset, volume)
- Responsive desktop/mobile layout

## Files

- `index.html`: page structure
- `styles.css`: styling, layout, animations
- `script.js`: profile data, social rendering, Discord integration

## Quick Customization

Open `script.js` and edit the `profile` object:

1. Update identity fields:

- `name`
- `location`
- `avatar`
- `bio`
- `typedRoles`

2. Update socials in `socials` array:

- `label`: platform name
- `url`: full link
- `handle`: display text

3. Connect Discord live status:

- Replace `profile.discord.userId` with your real Discord user ID.
- Replace `profile.discord.profileLink` with `https://discord.com/users/YOUR_USER_ID`.

4. Configure background music:

- Set `profile.music.spotifyTrackUrl` to your Spotify track URL.
- Set `profile.music.defaultVolume` from `0` to `1` (example: `0.4`).
- Use the top-right controls on the page for play/pause, reset, and volume.

## How To Get Your Discord User ID

1. Open Discord Settings > Advanced.
2. Enable Developer Mode.
3. Right-click your profile and click Copy User ID.
4. Paste it in `script.js`.

## Local Preview

Open `index.html` in your browser.

## GitHub Pages Deploy

1. Push this repository to GitHub.
2. Go to repository Settings > Pages.
3. Set source to your default branch and root folder (`/`).
4. Save and wait for deployment.