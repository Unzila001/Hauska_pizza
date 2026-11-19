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

### POST `/orders`

Creates an order from the current cart. The frontend sends the request whether or not the user is logged in; an `Authorization: Bearer <jwt>` header is included when a session exists.

```json
{
  "customer": {
    "userId": 42,
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phoneNumber": "+358401234567",
    "address": "Mannerheimintie 12 A 4",
    "city": "Helsinki",
    "postalCode": "00100"
  },
  "items": [
    {
      "menuItemId": 1,
      "quantity": 2,
      "size": 1,
      "toppingIds": []
    }
  ],
  "comment": "No garlic",
  "orderType": "delivery",
  "totalPrice": 41.7
}
```

Success `201`:

```json
{
  "orderId": 123,
  "message": "Order created"
}
```

The backend must recalculate prices and totals. If the customer is not logged in, `customer` is `null`.

## Notes

- `postalCode` and `phoneNumber` are sent as strings.
- Development CORS: allow `http://localhost:5173` with `Content-Type` and `Authorization` headers.
