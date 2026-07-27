# Aldu Portfolio

A portfolio website for Aldu.

- For changes under `aldu-portfolio/`, always rebuild the live app after the work is finished.
- Use `docker compose up -d --build` from `/root/workspace/platform/apps/aldu-portfolio` so the deployed `aldu-portfolio` container is recreated with the latest code.
- Do not stop after a successful local code edit, `npm run build`, or standalone `docker build`; verify the Compose-managed service was rebuilt.
