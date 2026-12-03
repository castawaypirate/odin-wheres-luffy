# server

Express 5 + Prisma 7 + PostgreSQL API for Where's Luffy. Plain JavaScript (ES modules).

## Run (cloned repo)

```bash
cd server
npm install
# create .env (see below)
npx prisma migrate dev
npx prisma generate
npx prisma db seed
npx nodemon server.js
```

## Environment variables

```env
NODE_ENV=development
DATABASE_URL="postgresql://user:password@localhost:5432/wheres_luffy?schema=public"
PORT=8000
CORS_ORIGIN=http://localhost:3000
TEST_DATABASE_URL="postgresql://user:password@localhost:5432/wheres_luffy_test?schema=public"
```

## How it was set up

1. Create the project, then set `"type": "module"` in `package.json`:
   ```bash
   npm init -y
   ```
2. Install dependencies:
   ```bash
   npm install express cors express-validator dotenv nodemon pg
   npm install @prisma/client@7.10.1 @prisma/adapter-pg@7.10.1
   npm install -D prisma@7.10.1
   ```
   Install `prisma` (the CLI) directly and pin it to the client's version. If it isn't a direct dependency, `npx prisma` fails with `prisma: not found` or downloads the latest version. If npm warns about install scripts not being covered by `allowScripts`, you can ignore it.
3. Initialize Prisma:
   ```bash
   npx prisma init --datasource-provider postgresql --output ../generated/prisma --generator-provider prisma-client-js
   ```
   - Rename `prisma7.config.ts` to `prisma7.config.js`. It loads `.env` with `process.loadEnvFile()` and reads `DATABASE_URL`.
   - In `prisma/schema.prisma`, keep `provider = "prisma-client-js"`, which emits compiled `.js`. The `datasource db` block has no `url`, because in Prisma 7 the URL lives in the config file.
4. Write the models, then create the migration and generate the client:
   ```bash
   npx prisma migrate dev --name init
   npx prisma generate
   ```
5. Create one shared client in `db/prisma.js`, using the driver adapter and the explicit `client.js` import:
   ```js
   import "dotenv/config";
   import { PrismaPg } from "@prisma/adapter-pg";
   import { PrismaClient } from "../generated/prisma/client.js";

   const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
   const prisma = new PrismaClient({ adapter });

   export default prisma;
   ```
6. Add `jsconfig.json` so the editor's TypeScript server treats `server/` as one project. This gives Prisma autocompletion and auto-imports in `.js` files.

## Seeding

`prisma/seed.js` upserts the three characters (Luffy, Jimbe, Aokiji) with their normalized map coordinates (0–1 across the map's width and height). Because it upserts by the unique `name`, running it again updates the coordinates instead of failing.

1. The seed command is registered in `prisma7.config.js`:
   ```js
   migrations: {
     path: "prisma/migrations",
     seed: "node prisma/seed.js",
   },
   ```
2. Run it:
   ```bash
   npx prisma db seed
   ```
   Prisma 7 no longer seeds automatically after `migrate dev` or `migrate reset`, so run it yourself after either one.

## Notes

- `generated/prisma/` is gitignored. Run `npx prisma generate` after `npm install` and after every schema change.
- If you switch the generator (`prisma-client` ↔ `prisma-client-js`), delete `generated/prisma/` before regenerating. Prisma doesn't remove the old files, and a leftover `client.ts` takes priority over `client.d.ts` in the editor.
