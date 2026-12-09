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

## SSH tunnel (localhost)

Expose a local server (e.g. the site on port 8787) over SSH, no extra software needed.

Public URL, no account (via [localhost.run](https://localhost.run)):

```sh
ssh -R 80:localhost:8787 nokey@localhost.run
```

It prints a temporary `https://<words>.lhr.life` URL. Press `Ctrl+C` to close it.

Through your own server (reverse tunnel, reachable on the server's port 9000):

```sh
ssh -N -R 9000:localhost:8787 user@your-server
```

Add `GatewayPorts yes` to the server's `sshd_config` if it must be reachable from outside the server itself.
