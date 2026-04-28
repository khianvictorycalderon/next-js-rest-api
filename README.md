# Next.js REST API
Testing different routes with REST API using next.js.

## API Endpoints:
- **GET** - `/api/user` - Returns all mock users.
- **POST** - `/api/user` - Mock user creation.
- **PATCH** - `/api/user/<id>` - Mock user data update.
- **DELETE** - `/api/user/<id>` - Mock user deletion.

## Preview
![Preview](preview.png)

## To run this project:
1. Clone this repository `git clone https://github.com/khianvictorycalderon/next-js-rest-api.git`
2. Create an `.env` file that contains:
    ```env
    DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DATABASE
    ```
    *NOTE: Replace it with your actual database credentials*
3. Go yout PostgreSQL query (via CLI or `pgadmin`) and run the following query:
    ```sql
    CREATE TABLE users (
        id SERIAL PRIMARY KEY,
        first_name VARCHAR(200) NOT NULL,
        last_name VARCHAR(200) NOT NULL,
        age INT NOT NULL
    );
    ```
4. Run `npm install`
5. Run `npm run dev`

---

## Prerequisites
- NodeJS

---

## Dependencies & Configuration
The following is a list of installed dependencies and configuration settings used in this project.
You don’t need to install anything manually, as all dependencies are already managed through `package.json`.
This section is provided for reference only, to give you insight into how the project was set up.

## Dependencies
- `npm install pg`
- `npm install --save-dev @types/pg`
- `npm install axios`