# Local Environment Setup (XAMPP + MySQL)

This guide will help you set up the Real Property Tax Calculator on your local machine using XAMPP and MySQL.

## Prerequisites

1.  **Node.js** installed (v18 or higher).
2.  **XAMPP** installed and running.
3.  **Git** (optional, for cloning).

## Step 1: Database Setup

1.  Open **XAMPP Control Panel** and start **Apache** and **MySQL**.
2.  Open your browser and go to `http://localhost/phpmyadmin`.
3.  Create a new database named `tax_calculator_db`.
4.  Select the database, go to the **Import** tab.
5.  Choose the `database.sql` file from this project and click **Go**.
    *   This will create the tables and a default admin user.
    *   **Default Admin:** `jmtalavers@gmail.com` / `admin123`

## Step 2: Project Configuration

1.  Create a `.env` file in the root directory (if it doesn't exist).
2.  Add the following environment variables:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=tax_calculator_db
JWT_SECRET=your-secret-key
```

## Step 3: Install Dependencies

Open your terminal in the project folder and run:

```bash
npm install
```

## Step 4: Run the Application

To start the development server (Express + Vite):

```bash
npm run dev
```

The application will be accessible at `http://localhost:3000`.

## Features Migrated to MySQL

*   **Authentication:** Users are now stored in the `users` table.
*   **Blog Posts:** Managed via the `blogPosts` table.
*   **LGU Rates:** Managed via the `lguRates` table.
*   **Locations:** Managed via the `locations` table (including dynamic assessment levels stored as JSON).

## Notes

*   The application is configured to use the local API by default when running in the local environment.
*   Make sure MySQL is running in XAMPP before starting the Node.js server.
