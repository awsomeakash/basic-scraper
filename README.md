# PricePulse Scraper

This project is a web scraping application designed to fetch product listings, process them, and store them in a PostgreSQL database using Prisma ORM.

## Project Structure

```
.env
.gitignore
package-lock.json
package.json
schema.prisma
src/
│   buddie_scrape.js
│   db.js
│   index.js
test1.js
```

- `.env`: Environment variables for database connection and other configurations.
- `.gitignore`: Specifies intentionally untracked files to ignore.
- `package.json`: Contains project metadata and defines dependencies and scripts.
- `schema.prisma`: Defines the Prisma schema for the PostgreSQL database, including `Store`, `Listing`, and `ScraperHistory` models.
- <mcfile name="index.js" path="g:\Akash\node\Scraping\pricepulse\src\index.js"></mcfile>: The main entry point of the application, responsible for handling API requests, initiating data fetching with pagination, and processing the scraped data.
- <mcfile name="db.js" path="g:\Akash\node\Scraping\pricepulse\src\db.js"></mcfile>: Handles database connection testing.
- <mcfile name="buddie_scrape.js" path="g:\Akash\node\Scraping\pricepulse\src\buddie_scrape.js"></mcfile>: Contains logic for processing API responses.
- <mcfile name="test1.js" path="g:\Akash\node\Scraping\pricepulse\test1.js"></mcfile>: A module responsible for fetching data.

## Technologies Used

- **Node.js**: JavaScript runtime environment.
- **Express.js**: Web framework for Node.js.
- **Prisma**: ORM for database interaction (PostgreSQL).
- **Puppeteer**: Headless Chrome browser automation (likely used within `test1.js` or `buddie_scrape.js` for scraping).
- **Cheerio**: Fast, flexible, and lean implementation of core jQuery specifically designed for the server to parse and manipulate HTML and XML.
- **Axios**: Promise-based HTTP client for the browser and node.js.
- **Dotenv**: Loads environment variables from a `.env` file.
- **Nodemon**: Utility that monitors for any changes in your source and automatically restarts your server.

## Database Schema

The <mcfile name="schema.prisma" path="g:\Akash\node\Scraping\pricepulse\schema.prisma"></mcfile> file defines the following models:

- **Store**:
  - `id`: Unique identifier (UUID).
  - `name`: Store name.
  - `location`: Store location (optional).
  - `vendorDetail`, `vendorContactNo`, `vendorEmail`: Vendor contact information (optional).
  - `createdAt`, `updatedAt`: Timestamps.

- **Listing**:
  - `id`: Unique identifier (UUID).
  - `sourceId`: Hashed ID combining URL and domain (unique).
  - `url`: Listing URL.
  - `title`: Listing title.
  - `category`: Product category.
  - `price`: Current price.
  - `location`: Listing location.
  - `status`: `available` or `sold` (enum `ListingStatus`).
  - `storeIds`: JSONB array of foreign keys to `Store`.
  - `type`, `discounts`, `variant`, `stock`, `variantType`, `listedPrice`, `sku`, `tac`, `thc`, `cbd`: Additional product details.
  - `createdAt`, `updatedAt`: Timestamps.
  - `store`: Relation to the `Store` model.

- **ScraperHistory**:
  - `id`: Unique identifier (UUID).
  - `listingId`: Foreign key to `Listing`.
  - `sourceId`, `url`, `title`, `category`, `price`, `location`, `status`, `storeIds`, `type`, `discounts`, `variant`, `stock`, `variantType`, `listedPrice`, `sku`, `tac`, `thc`, `cbd`: Duplicates `Listing` fields for historical tracking.
  - `scrapedAt`, `createdAt`, `updatedAt`: Timestamps.
  - `listing`: Relation to the `Listing` model.

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- PostgreSQL database

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd pricepulse
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory and configure your database connection string:
   ```
   DATABASE_URL="postgresql://user:password@host:port/database?schema=public"
   PORT=3000
   ```
   Replace `user`, `password`, `host`, `port`, and `database` with your PostgreSQL credentials.

### Database Setup

1. Generate Prisma client:
   ```bash
   npm run prisma:generate
   ```

2. Push the Prisma schema to your database (creates tables):
   ```bash
   npm run db:push
   ```
   Alternatively, you can use `npm run db:migrate` for more controlled migrations.

### Running the Application

- **Development Mode (with Nodemon for auto-restarts):**
  ```bash
  npm run dev
  ```

- **Production Mode:**
  ```bash
  npm start
  ```

The server will start on the port specified in your `.env` file (default: 3000).

### Usage

Once the server is running, you can access the scraping functionality by making a GET request to the root endpoint:

```
GET http://localhost:3000/
```

This will initiate the data scraping and processing in the background with pagination. You will receive an immediate response indicating that processing has started. The console will log the progress of the pagination.