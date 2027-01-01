# Emergency Module

The Police Stations page includes the Smart City Portal online complaint submission form. This submission is not an official Maharashtra Police or government police registration.

## Local complaint API

The complaint workflow requires the repository's Express API and MongoDB. Configure and run them before starting the Emergency frontend:

1. In `Server`, run `npm install`.
2. Copy `.env.example` to `.env`, set `MONGODB_URI`, and generate a private 32-byte `AADHAAR_ENCRYPTION_KEY` (64 hexadecimal characters). Keep `.env` and the key private.
3. Start MongoDB, then run `npm run dev` in `Server`.
4. Run `npm run dev` in `Client/Emergency`. Vite proxies `/api` requests to the API while keeping the browser on the Emergency app origin.

Uploaded evidence is stored under the server's private upload directory, not served as public static files. Complaint records have no public read endpoint.
