# Screenshots

The images in `images/demos/` are real VS Code screenshots, taken with the themes in this repository.
A script opens VS Code for the web inside a Docker container, switches theme, opens a demo file and saves a picture.
It produces the same images on any machine, so retake them after you change a colour, a theme or a demo file.

## What you need

- **Docker**, running. Any of these works:
  - [Docker Desktop](https://www.docker.com/products/docker-desktop/): open the app and wait until it says it is running.
  - [Colima](https://github.com/abiosoft/colima) on macOS: run `colima start`.
    If the run stops with a crash or "out of memory", give it more memory with
    `colima stop && colima start --memory 4`.
- **About 3 GB of free disk space** for the image (most of it is the Playwright browser image).
- **Internet access the first time**, to download the image, the fonts, the Node packages and VS Code.
  After that, the image is cached, and the run itself has no network access at all.

You do not need VS Code, Playwright or the font on your machine. They are all inside the container.
Node.js is only needed for `node build.mjs`, which builds the themes before you take the screenshots.
Intel and Apple Silicon Macs both work.

Check that Docker is ready:

```sh
docker info
```

If it prints "Cannot connect to the Docker daemon", Docker is not running yet.

## Retake the screenshots

1. Build the themes, so the screenshots use your latest colours:

   ```sh
   node build.mjs
   ```

2. From the root of the repository (or any folder in it), run:

   ```sh
   ./scripts/screenshots/run.sh
   ```

   The first run builds the image and takes a few minutes.
   Later runs reuse it and take about a minute.
   You will see one `Saved <name>.png` line for each image.

3. Check what changed:

   ```sh
   git status images/demos
   ```

   Open the changed images to look at them, or compare them on GitHub after you push.
   If an image did not change, git does not list it.

4. Commit the images with the change that caused them.

## What the script does

`run.sh`:

1. Builds a Docker image called `pitaya-screenshots` from the `Dockerfile` in this folder.
   The image has Playwright with Chromium, the JetBrains Mono font,
   [`@vscode/test-web`](https://github.com/microsoft/vscode-test-web) and one pinned version of VS Code for the web.
2. Runs a container from it with:
   - no network (`--network none`),
   - your user id, so the images belong to you and not to root,
   - `package.json`, `themes/` and `demo-scripts/` mounted read-only,
   - `images/demos/` mounted as the only folder it can write to.

Inside the container, `take.mjs`:

1. Copies the demo files it needs into a temporary workspace.
2. Starts VS Code for the web with this repository loaded as an extension.
3. For each screenshot, sets the theme, opens the demo file in a 1100 × 700 window at 2× resolution,
   waits until the editor shows the theme's background and its syntax colours,
   hides a few parts of the window that belong to the test setup, and saves `images/demos/<name>.png`.
4. Stops VS Code. The container is removed when it ends (`--rm`).

## The screenshots

| Image                                                                       | Theme                                            | Demo file             |
|-----------------------------------------------------------------------------|--------------------------------------------------|-----------------------|
| `smoothie.png`                                                              | Pitaya smoothie                                  | `python.py`           |
| `sorbet.png`                                                                | Pitaya sorbet (Soft dark)                        | `python.py`           |
| `milkshake.png`                                                             | Pitaya milkshake (Light)                         | `python.py`           |
| `neon.png`                                                                  | Pitaya neon (High contrast)                      | `python.py`           |
| `neon-spring.png`                                                           | Pitaya neon spring (High contrast)               | `python.py`           |
| `react.png`, `R.png`, `cpp.png`, `html.png`, `rust.png`, `markdown.png`     | Pitaya smoothie                                  | one file per language |
| `python-protanopia.png`, `python-deuteranopia.png`, `python-tritanopia.png` | Pitaya smoothie, with simulated colour blindness | `python.py`           |

## Add or change a screenshot

Everything is in `take.mjs`:

- `themes` maps a short id to the theme's label in `package.json`.
  The label has to match exactly, or the script waits for a theme that never loads.
  New themes get a Python screenshot named after their id automatically.
- `shots` lists the other screenshots.
  Each line has an image name, a theme id, a file from `demo-scripts/`
  and, optionally, a type of colour blindness to simulate (`protanopia`, `deuteranopia` or `tritanopia`).
- `settings` are the VS Code settings used for every screenshot, such as the font and its size.

`run.sh` rebuilds the image each time, so your changes to `take.mjs` are picked up on the next run.
Then add the new image to the README.

## When something goes wrong

- **"Cannot connect to the Docker daemon":** start Docker Desktop, or run `colima start`.
- **"VS Code did not start":** VS Code for the web took more than 30 seconds to start.
  Run the script again; if it keeps happening, give Docker more memory or CPUs.
- **A timeout while waiting for a theme:** a label in `themes` does not match `package.json`,
  or the themes are out of date. Run `node build.mjs` and check the labels.
- **The build fails while downloading VS Code with a checksum error:** the pinned file changed or the download was cut off.
  Run it again; if it still fails, see "Updating the versions" below.
- **Start from scratch:** remove the image and run the script again.

  ```sh
  docker image rm pitaya-screenshots
  ./scripts/screenshots/run.sh
  ```

## Updating the versions

Every version is pinned, so the images only change when the themes or the demo files do.
Update them on purpose, and expect every screenshot to change a little when you do.

- **Playwright:** change the version in `package.json` and the tag and digest in the `Dockerfile`.
  They must match.
- **VS Code:** get the latest `version` and `sha256hash` from
  <https://update.code.visualstudio.com/api/update/web-standalone/stable/latest>,
  and put them in the `Dockerfile` as `VSCODE_COMMIT` and the checksum.

After changing `package.json`, update the lockfile in a container as well, from the root of the repository:

```sh
docker run --rm --volume "$PWD/scripts/screenshots:/app" --workdir /app \
  node:24 npm install --package-lock-only --ignore-scripts
```
