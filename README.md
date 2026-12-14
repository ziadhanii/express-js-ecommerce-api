# Express.js E-Commerce Catalog API

An Express 5 + MongoDB REST API for the catalog side of an e-commerce backend: validated CRUD for categories, subcategories and brands, with slug generation, search, sorting and pagination.

That is all it does today. There is no authentication, no products, no cart and no orders yet.

## Stack

- Node.js with ES modules
- Express 5
- MongoDB with Mongoose
- `express-validator` for request validation, `slugify` for slugs
- `morgan` for request logs, `dotenv` for configuration
- ESLint + Prettier for linting and formatting

## Structure

```text
server.js                     app setup, /api/v1 mounts, 404 + error handler
config/database.config.js     Mongoose connection
routes/                       category, subCategory, brand routers
services/                     the request handlers for each resource
models/                       Category, SubCategory, Brand schemas
middlewares/                  global error handler, validator middleware
utils/                        ApiError, QueryBuilder, per-resource validator arrays
requests.http                 sample calls for every endpoint
```

## Design notes

- Everything is mounted under `/api/v1`. Handlers live in `services/*.service.js` and are wired straight to routers, so a "service" file here is the route handler rather than a separate business layer.
- Each resource has validator arrays built with `express-validator`, all ending in a shared `validatorMiddleware` that answers `400 { errors: [...] }`.
- Slugs come from `slugify(name, { lower: true })`. Brands and subcategories look for an existing name or slug before writing and answer `409`; for subcategories that check is scoped to the parent category. Categories have no such check: `name` and `slug` are unique in the schema, so a duplicate is rejected by the index and comes back as `409` from the global duplicate-key handler.
- Subcategories are also a nested resource: `/categories/:categoryId/subcategories` uses `mergeParams`, `setCategoryIdToBody` for POST and `createFilterObject` for GET. Creating or moving a subcategory verifies that the parent category exists.
- `QueryBuilder` gives the list endpoints the same contract: escaped case-insensitive regex `search` over whitelisted fields (capped at 100 characters), `sort=field,dir` (default `createdAt` descending), and `page` / `size` (default 10, capped at 100). List responses include `metadata` with `total`, `totalPages`, `currentPage` and `pageSize`.
- One global error handler turns `ApiError`, Mongoose `CastError`, `ValidationError` and duplicate-key errors into JSON, with the stack included only when `NODE_ENV` is `development`; unknown routes get a 404 from a fallback middleware.

## Status

Working: categories, subcategories and brands, all with validation, search, sort and pagination.

Not built:

- No users or authentication (no JWT, bcrypt or role checks anywhere in the code).
- No products, reviews, wishlist, addresses, cart, coupons, orders, payments or image uploads.
- No automated tests.
- `package.json` only defines `npm run start:dev`; there is no `npm start` script.
- `.env.example` lists `JWT_SECRET` and `JWT_EXPIRES_IN`, but nothing reads them yet.

## Run it

Requires Node.js and a running MongoDB instance.

```bash
npm install
cp .env.example .env     # fill in the values
npm run start:dev        # nodemon
```

`.env`:

```env
PORT=8080
NODE_ENV=development
DATABASE_URL=mongodb://localhost:27017/ecommerce
```

The server logs `App running on http://localhost:8080`. `requests.http` has a ready call for each endpoint.
