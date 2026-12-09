<h1 align="center">
  <br>
  <img src="./src/assets/screenshot.png" alt="RestuAkbar" width="500">
  <br>
  Restu Akbar's Personal Website
  <br>
</h1>

<h4 align="center">Personal portfolio website <a href="https://restu-akbar.github.io" target="_blank">Restu Akbar</a>.</h4>

<br>

## Development

Run the portfolio locally with Docker Compose:

```sh
make up
```

## Preview with live content (Cloudflare tunnel)

The public site reads its content from D1 through `/api/content`, so a plain `yarn start` only shows the bundled fallback. To preview the real thing, including the D1-driven sections, run the Pages dev server locally and share it through a temporary tunnel (useful for opening it on a phone or in a browser that cannot reach `localhost`).

1. Build the site and prepare the local database (once):

   ```sh
   yarn build
   cd cloudflare
   npm install
   npm run seed:build
   npm run db:migrate:local && npm run db:seed:local
   npm run db:migrate2:local && npm run db:fde:local
   ```

2. Start the site on `http://localhost:8787`:

   ```sh
   npm run dev:site
   ```

3. In a second terminal, open a quick tunnel with [`cloudflared`](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/). It needs no account and prints a random `https://<words>.trycloudflare.com` URL:

   ```sh
   cloudflared tunnel --url http://localhost:8787
   ```

Open the printed URL anywhere. Press `Ctrl+C` in the tunnel terminal to close it; the URL stops working immediately.

Notes:

- Only tunnel `dev:site` (port 8787). Never tunnel `dev:admin` (port 8788): it runs with the auth bypass (`ENVIRONMENT=dev`), so anyone with the URL could edit your local data.
- The tunnel is public to anyone who has the link, so keep it open only as long as you need it.
- After changing React code, run `yarn build` again; the dev server serves the `build/` folder.
- Local media comes from the local R2 emulation. Upload it once with `sed 's/--remote/--local --persist-to .wrangler-state/' seed/out/upload-media.sh | bash` from the `cloudflare/` folder, otherwise images show as broken.
