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

## Tunnel localhost

Expose a local server to the internet with a Cloudflare quick tunnel (no account needed):

```sh
cloudflared tunnel --url http://localhost:8787
```

It prints a temporary `https://<words>.trycloudflare.com` URL. Press `Ctrl+C` to close it.
