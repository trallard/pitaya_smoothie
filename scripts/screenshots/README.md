# Screenshots

Retakes the images in `images/demos/` with the real VS Code interface and the themes in this repository.
Run it after changing a colour.

```sh
./scripts/screenshots/run.sh
```

You need Docker running.
On macOS, [Colima](https://github.com/abiosoft/colima) works too: run `colima start` first.
The first run takes a few minutes to build the image;
after that it takes under a minute.

## How it works

1. `run.sh` builds a container and starts it.
2. `take.mjs` runs inside the container.
   It serves VS Code for the web with [`@vscode/test-web`](https://github.com/microsoft/vscode-test-web),
   opens each demo file with [Playwright](https://playwright.dev) and saves a screenshot.

Nothing is installed on your machine.
The container has no network access while it runs,
and can only write to `images/demos/`.

Every version is pinned, so the images should only change when the themes or the demo files do.
A few parts of the window are hidden because they belong to the test setup or load at a different time on each run.

## Changing the screenshots

Edit `shots` in `take.mjs`.
Each line has an image name, a theme, a file from `demo-scripts/`
and, optionally, a type of colour blindness to simulate.

The font is Fira Code.
It has no italics of its own, so the browser slants the regular letters.

## Updating the versions

- **Playwright:** change the version in `package.json` and the tag and digest in the `Dockerfile`.
  They must match.
- **VS Code:** get the latest `version` and `sha256hash` from
  <https://update.code.visualstudio.com/api/update/web-standalone/stable/latest>,
  and put them in the `Dockerfile` as `VSCODE_COMMIT` and the checksum.

After changing `package.json`, update the lockfile in a container as well:

```sh
docker run --rm --volume "$PWD/scripts/screenshots:/app" --workdir /app \
  node:24 npm install --package-lock-only --ignore-scripts
```
