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

## Preview on other devices

Serves the real site (with the D1 content, same as production) on your local network, so you can open it from a phone or another computer while developing:

```sh
make preview
```

Then open `http://<ip-of-this-machine>:8787` from any device on the same Wi-Fi/LAN (find the IP with `hostname -I`). After changing React code, stop it with `Ctrl+C` and run `make preview` again; it rebuilds first.

First time only, prepare the local database and images (see `cloudflare/README.md`, "Local development"):

```sh
cd cloudflare && npm install && npm run seed:build
npm run db:migrate:local && npm run db:seed:local && npm run db:migrate2:local && npm run db:fde:local
```

From outside the network, forward the port over SSH from the other computer (use the IP of the machine running `make preview`):

```sh
ssh -N -L 8787:127.0.0.1:8787 user@that-machine
```

then open `http://localhost:8787`. `make up` (Docker, port 3000) still works but only shows the bundled fallback content, not the D1-driven sections.
