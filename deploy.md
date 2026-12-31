# Rela Institute -- Deployment Guide

This guide documents the **current** production setup for the Rela
Institute website. It replaces all earlier documentation referencing the
old `relainstitute.designagency.in` server — that server and its
deployment workflow are no longer in use.

## 1. Production environment

  ------------------------------------------------------------------
  Item                          Value
  ------------------------------ -------------------------------------
  Live website                  https://www.relainstitute.com/
  Server hostname                srv2299100
  Server IP                      62.72.56.14
  Application directory          /var/www/staging.relainstitute.com
  PM2 process name                rela-staging
  PM2 ecosystem config            /etc/rela/ecosystem.config.js
  Node.js runtime (PM2 + CI/CD)   v22.23.5
  Next.js internal port           3010
  Production database             rela_production (PostgreSQL)
  Database host                   127.0.0.1:5432
  Database user                   rela_user
  Deployment script               /usr/local/sbin/deploy-rela
  GitHub repository               Rithishabinav-pixel/rela-institute
  Deployment branch               main
  GitHub Actions workflow         .github/workflows/deploy.yml
  GitHub Actions environment      "staging" (name is historical — this
                                   environment deploys the live
                                   production site; there is no
                                   separate staging deployment)
  ------------------------------------------------------------------

Do not use or reference, anywhere in docs or commands:
- `relainstitute.designagency.in`
- `/var/www/relainstitute.designagency.in/public`
- PM2 process `rela-frontend`

## 2. How a deployment happens

Deployment is **CI/CD-driven**, not manual. Pushing to `main` is the
only step a developer takes:

```bash
git add .
git commit -m "Describe the change"
git push origin main
```

GitHub Actions ("Deploy Rela to Production") then connects to
`62.72.56.14` over verified SSH (host and hostname are checked before
anything runs) and executes:

```bash
sudo -n /usr/local/sbin/deploy-rela
```

That script performs, in order:

1. Production environment verification.
2. Deployment locking (prevents overlapping deploys).
3. Git working-tree validation.
4. Git fetch and fast-forward code update.
5. Production PostgreSQL backup.
6. Dependency installation (`npm ci`).
7. Pending Prisma migrations (`prisma migrate deploy`).
8. Prisma migration status verification.
9. Prisma Client generation.
10. Next.js production build.
11. Restart of the `rela-staging` PM2 process.
12. Application health checks.
13. Automatic rollback attempt if any step fails.

**Do not** run `git pull`, `npm install`, `prisma migrate deploy`,
`npm run build`, or a PM2 restart manually on the server for a routine
deployment — the script above already does this. Manual intervention is
only for the exceptional cases below.

### What the deployment script does NOT do

- It does not restore `rela-db.sql.age` or any other backup file.
- It does not replace, import, or reset the production database.
- The local and production databases are completely independent —
  pushing code never transfers local data to production.
- Routine deployments only ever touch application code and Prisma
  migrations. Content and patient enquiry records already in production
  are preserved.

## 3. Prisma migrations

Create and commit migrations locally, the same as any other code change:

```bash
npx prisma migrate dev --name describe_the_change
git add .
git commit -m "Add <whatever> migration"
git push origin main
```

The deployment script applies pending migrations with
`prisma migrate deploy` (never `migrate dev` or `migrate reset`) as part
of its normal run — no separate manual step.

### If `prisma migrate deploy` ever reports a failed migration (P3009)

Don't assume anything about *why* — verify first, on the server, every
time this happens:

```bash
cd /var/www/staging.relainstitute.com
npx prisma migrate status
```

Compare the failed migration's `migration.sql` against what's actually
in the `rela_production` database (tables, columns, constraints). Only
if every change in that file is confirmed already present and correct,
mark it resolved:

```bash
npx prisma migrate resolve --applied <migration_name>
```

Never run `migrate resolve --rolled-back`, delete tables, or reset the
database to work around a failed migration without first confirming
exactly what state the database is actually in.

## 4. Data changes vs. schema changes

  -----------------------------------------------------------------------
  Change                              How it ships
  ----------------------------------- -----------------------------------
  Page, component, CSS, API route     Push to main — CI/CD builds and
                                       restarts automatically.

  New Prisma table/column/relation    Commit the migration, push to main
                                       — CI/CD applies it automatically.

  Update existing records             Use the admin panel, an API route,
                                       or a reviewed, one-off script — not
                                       a database restore.

  SEO admin account                   Set `SEO_ADMIN_USERNAME` /
                                       `SEO_ADMIN_PASSWORD` in the
                                       production `.env` and restart PM2
                                       — see §7. No script, no migration.

  Full database restore               Never part of a routine deploy.
                                       Requires a verified backup and an
                                       explicit, deliberate decision —
                                       see §6.
  -----------------------------------------------------------------------

## 5. Verifying a deployment

After a push, check the run in the GitHub Actions tab of the repository
(workflow: "Deploy Rela to Production"). Once it finishes, on the
server:

```bash
pm2 status
pm2 logs rela-staging --lines 50
curl -I http://127.0.0.1:3010
```

The app should respond successfully on its internal port, and `pm2
status` should show `rela-staging` as `online`.

## 6. Full database restore (exceptional, not routine)

Only when explicitly intended:

1. Confirm that replacing production data is actually intended.
2. Take a fresh backup of the current production database first.
3. Verify the replacement backup file is the correct, intended one.
4. Restore it through a planned, reviewed procedure.
5. Verify the application and its data afterwards.

Never perform this as part of a routine code deployment.

## 7. Managing the SEO admin login

The restricted SEO admin account is not stored in the database — it
authenticates purely against two environment variables, the same way the
super-admin account does against `ADMIN_USERNAME`/`ADMIN_PASSWORD`:

```
SEO_ADMIN_USERNAME="..."
SEO_ADMIN_PASSWORD="..."
```

To create, change, or disable the SEO login in production:

1. Edit the production `.env` on the server to set (or change, or
   remove) `SEO_ADMIN_USERNAME` and `SEO_ADMIN_PASSWORD`.
2. Restart the existing PM2 process so it picks up the new values:
   ```bash
   pm2 restart rela-staging
   ```

That's it — no script, no database migration, no seeding. Leaving
either variable unset or empty disables SEO login entirely. This is not
part of the automatic CI/CD deployment; it's a manual server step,
same as any other env var change.

## 8. Environment variables

Production environment variables (`SITE_URL`, `ALLOW_SEARCH_INDEXING`,
`TURNSTILE_ALLOWED_HOSTNAMES`, `WORDPRESS_API_URL`, database connection
details, session secrets, etc.) are configured directly on the server
and in GitHub Actions secrets — never in this repository. See
`.env.example` for the list of variable *names* the application expects;
it must never contain real values.

## 9. WordPress integration

Article content is sourced from a separately hosted WordPress site at
`https://articles.relainstitute.com/`. This deployment process does not
touch that WordPress installation, its database, or its hosting in any
way.


git add .

git commit -m "Update Latest Codes to Live"

git push origin main