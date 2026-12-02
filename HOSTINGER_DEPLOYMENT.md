# Hostinger Node.js + MySQL Production Deployment Guide

**Krishi Vigyan Kendra, Anjora — Durg (Chhattisgarh)**

This application is built as a single unified **React + Vite + Node.js (Express) + MySQL** full-stack web application designed specifically for **Hostinger Node.js Web App** hosting and **Hostinger MySQL**.

---

## 1. Architecture Overview

- **Frontend:** React 19 + TypeScript + Vite + Tailwind CSS (`dist/` production bundle)
- **Backend API & Static Server:** Node.js 22.x + Express (`server.ts` compiled to `server.js` during `npm run build`)
- **Database:** Hostinger MySQL (`mysql2/promise` connection pool + parameterized SQL queries)
- **Port Binding:** Uses `process.env.PORT` assigned by Hostinger automatically (defaults to `3000` locally)

---

## 2. Step-by-Step Hostinger Deployment

### Step 1: Create Hostinger MySQL Database
1. Log in to **Hostinger hPanel** → **Databases** → **Management**.
2. Create a new MySQL Database and Database User (note down the **Database Name**, **Username**, and **Password**).
3. *(Optional manual import)* Open **phpMyAdmin** for the newly created database and import `database/schema.sql`.
   > Note: The Express server also automatically runs `CREATE TABLE IF NOT EXISTS` on startup, so tables are ensured even if you skip manual phpMyAdmin import.

### Step 2: Configure Environment Variables in Hostinger
In Hostinger hPanel → **Websites** → **Manage** → **Node.js Web App** → **Environment Variables**, add:

```env
NODE_ENV=production
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=u123456789_kvkdurg
DB_PASSWORD=YOUR_STRONG_MYSQL_PASSWORD
DB_NAME=u123456789_kvkdurg
AUTH_SECRET=GENERATE_A_LONG_RANDOM_32_PLUS_CHAR_SECRET
```

Optional environment override for Administrator Sign-In:
```env
ADMIN_EMAIL=kvkanjora@gmail.com
ADMIN_PASSCODE=YOUR_STRONG_ADMIN_PASSCODE
```
*(If `ADMIN_PASSCODE` is omitted, visit `https://yourdomain.com/admin` immediately after deployment to claim the primary administrator account once via the First-Run Setup screen.)*

> Note: Check Hostinger's database panel for the exact MySQL hostname if your plan assigns a dedicated hostname instead of `127.0.0.1` or `localhost`. Do **not** set `PORT` manually unless instructed by Hostinger, as Hostinger injects `process.env.PORT` dynamically.

### Step 3: Upload Code & Configure Node.js App
1. Select **Node.js 22.x** as the Node runtime version in Hostinger hPanel.
2. Upload the repository (or connect your Git repository). Never commit a `.env` file with live credentials.
3. Build & Startup settings:
   - **Install command:** `npm ci` (or `npm install`)
   - **Build command:** `npm run build` (builds `dist/` and `server.js`)
   - **Start command:** `npm start` (executes `node server.js`)

### Step 4: Verify Live Deployment on Your Hostinger Domain
1. Open `https://your-domain.com/api/health` and confirm `"ok": true` and `"database": "mysql"`.
2. Open `https://your-domain.com/farmer-registration`, submit a test registration, and confirm the receipt ID (`KVK-DRG-2026-XXXXXX`) appears.
3. Verify duplicate prevention by attempting to submit the same mobile number a second time (should return a duplicate notice).
4. Open `https://your-domain.com/admin`, complete first-run setup (or sign in with `ADMIN_PASSCODE`), verify the test registration appears, test search/filtering/editing/status update, test CSV export, and delete the test entry if desired.

---

## 3. MySQL Backup & Restoration

### Automated / Manual Backup (phpMyAdmin or SSH)
- **Via Hostinger hPanel / phpMyAdmin:** Open **phpMyAdmin** → select your KVK database → **Export** → **Quick / SQL** → download `.sql` backup regularly.
- **Via SSH (`mysqldump`):**
  ```bash
  mysqldump -h "$DB_HOST" -u "$DB_USER" -p "$DB_NAME" > kvk_durg_backup_$(date +%F).sql
  ```

### Restoration
- **Via phpMyAdmin:** Select target database → **Import** → choose `.sql` backup file.
- **Via SSH:**
  ```bash
  mysql -h "$DB_HOST" -u "$DB_USER" -p "$DB_NAME" < kvk_durg_backup_YYYY-MM-DD.sql
  ```
