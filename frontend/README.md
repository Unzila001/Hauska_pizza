# Hauska Pizza

Hauska Pizza, website for ordering pizza

## Run

```shell
npm install
npm run dev
```

API base URL: `VITE_API_URL` in `.env.development` 

## Auth API

### POST `/auth/login`

```json
{
  "email": "john@example.com",
  "password": "secret"
}
```

### POST `/auth/register`

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@example.com",
  "phoneNumber": "+358401234567",
  "address": "Mannerheimintie 12 A 4",
  "city": "Helsinki",
  "postalCode": "00100",
  "password": "secret"
}
```

Both endpoints return `200`/`201` with a token and user. Registration must also log the user in:

```json
{
  "token": "<jwt>",
  "user": {
    "id": 42,
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phoneNumber": "+358401234567",
    "address": "Mannerheimintie 12 A 4",
    "city": "Helsinki",
    "postalCode": "00100",
    "userType": 1
  }
}
```


### JWT

Claims: `sub`, `firstName`, `lastName`, `email`, `userType`, `exp`.

The frontend reads the claims but does not verify the signature. Authenticated requests send:

```http
Authorization: Bearer <jwt>
```

## Notes

- `postalCode` and `phoneNumber` are sent as strings.
- Development CORS: allow `http://localhost:5173` with `Content-Type` and `Authorization` headers.
