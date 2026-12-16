# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

## nginx and caching

A push to `main` copies `dist/` to the droplet. It does not install nginx config: `deploy/gitresethard.nginx.conf` is the tracked copy, and an admin installs it. HTML must send `Cache-Control: no-cache` so a deploy shows on the next visit; hashed assets stay cached for 30 days.

Each deploy ends by checking this on the live site. A failed "Check live cache headers" step means the files may be out but the headers are wrong. To check at any time:

```bash
node scripts/check-cache-headers.mjs
```

To compare or restore, set `DROPLET` to the droplet's root SSH target, then run from the repo root:

```bash
# Compare (no output means identical)
ssh "$DROPLET" cat /etc/nginx/sites-available/gitresethard | diff deploy/gitresethard.nginx.conf -

# Restore: backs up, tests, then reloads. A failed test puts the old file back.
scp deploy/gitresethard.nginx.conf "$DROPLET:/root/gitresethard.nginx.conf"
ssh "$DROPLET" 'bash -se' <<'EOF'
site=/etc/nginx/sites-available/gitresethard
link=/etc/nginx/sites-enabled/gitresethard
backup=/root/nginx-backup-gitresethard-$(date +%s).conf
if [ -f "$site" ]; then cp -p "$site" "$backup"; fi
install -m 644 /root/gitresethard.nginx.conf "$site"
ln -sfn "$site" "$link"
if ! nginx -t; then
  if [ -f "$backup" ]; then cp -p "$backup" "$site"; else rm -f "$site" "$link"; fi
  exit 1
fi
systemctl reload nginx
EOF
node scripts/check-cache-headers.mjs
```

On a new droplet, do this as root before restoring:

1. Point DNS for both hostnames at the droplet.
2. Install `nginx`, `certbot`, `python3-certbot-nginx` and `rsync`.
3. Create the certificate and the TLS files the config includes: `certbot certonly --nginx -d gitresethard.com -d www.gitresethard.com`
4. Create an unprivileged `deployer` user with the deploy public key, and make it the owner of `/var/www/gitresethard/html`. It needs no sudo and no access to nginx config.

After restoring, update the `DROPLET_HOST` secret if the address changed and re-run the deploy. The header check fails until the site's files are there.

When changing the server block, change the tracked copy too, including any edits Certbot makes.
