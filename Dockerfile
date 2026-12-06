FROM rust:1.100-bookworm

COPY --from=node:22-bookworm /usr/local/ /usr/local/

RUN apt-get update \
    && apt-get install --no-install-recommends -y build-essential pkg-config libssl-dev \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

EXPOSE 8000 5173
