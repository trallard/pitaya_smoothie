# The Playwright version must match the one in package.json
FROM mcr.microsoft.com/playwright:v1.65.2-noble@sha256:d25b33f3d4d72b7cdc149823ebe8ced8df5d9cd2ceb543cfc92e1bfac071d2e5

RUN apt-get update \
  && apt-get install -y --no-install-recommends fonts-jetbrains-mono \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts

# VS Code for the web, pinned so the screenshots only change when the themes do (1.149.0)
ENV VSCODE_COMMIT=fd90a6deb021003d28f232fd2199a70348aa3d28
ADD --checksum=sha256:3bfc3b8452ee1b89dd2dfd2914578c481f718b722250e31c22fd1881884f36e8 \
  https://vscode.download.prss.microsoft.com/dbazure/download/stable/${VSCODE_COMMIT}/vscode-web.tar.gz /tmp/vscode-web.tar.gz
RUN dir=/app/vscode/vscode-web-stable-${VSCODE_COMMIT} \
  && mkdir -p "$dir" \
  && tar -xzf /tmp/vscode-web.tar.gz -C "$dir" --strip-components=1 \
  && echo "vscode-web-stable-${VSCODE_COMMIT}" > "$dir/version" \
  && rm /tmp/vscode-web.tar.gz

COPY take.mjs ./
CMD ["node", "take.mjs"]
