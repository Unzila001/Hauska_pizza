const schema = (name) => ({ $ref: `#/components/schemas/${name}` });

const jsonContent = (schemaName, example) => ({
  "application/json": {
    schema: schema(schemaName),
    ...(example === undefined ? {} : { example }),
  },
});

const jsonBody = (schemaName, example, description) => ({
  required: true,
  ...(description ? { description } : {}),
  content: jsonContent(schemaName, example),
});

const jsonResponse = (description, schemaName, example) => ({
  description,
  content: jsonContent(schemaName, example),
});

const errorResponse = (description, message, errors) => ({
  description,
  content: {
    "application/json": {
      schema: schema("Error"),
      example: {
        message,
        ...(errors ? { errors } : {}),
      },
    },
  },
});

const customerSecurity = [{ cookieAuth: [] }, { bearerAuth: [] }];

const idParameter = (name = "id", description = "Numeric record ID.") => ({
  name,
  in: "path",
  required: true,
  description,
  schema: { type: "integer", minimum: 1 },
  example: 1,
});

const commonResponses = {
  BadRequest: errorResponse(
    "The request body or path parameter failed validation.",
    "Please check the submitted details.",
    { email: ["Enter a valid email address."] },
  ),
  Unauthorized: errorResponse(
    "Authentication is required or the session has expired.",
    "Authentication required.",
  ),
  Forbidden: errorResponse(
    "The authenticated user does not have administrator access.",
    "Admin access required.",
  ),
  NotFound: errorResponse("The requested record was not found.", "Not found."),
  Conflict: errorResponse(
    "The request conflicts with the current state of the resource.",
    "An account with this email already exists.",
  ),
  Unavailable: errorResponse(
    "The service is temporarily unavailable.",
    "Restaurant settings unavailable.",
  ),
  ServerError: errorResponse(
    "An unexpected server error occurred.",
    "Internal server error.",
  ),
};

export const openApiDocument = {
  openapi: "3.0.3",
  info: {
    title: "Hauska Pizza API",
    version: "1.0.0",
    description: [
      "Interactive documentation for the Hauska Pizza REST API.",
      "",
      "All paths are relative to `/api/v1`. Request bodies include example values and **Try it out** is enabled, so an operation can be executed directly from this page.",
      "",
      "For authenticated operations, call `POST /auth/login` first. The API sets the HttpOnly `hauska_session` cookie and Swagger UI sends it automatically with later same-origin requests. API clients can alternatively send `Authorization: Bearer <token>`.",
    ].join("\n"),
  },
  servers: [
    {
      url: "/api/v1",
      description: "Current server",
    },
  ],
  tags: [
    {
      name: "Authentication",
      description: "Registration, login, logout, and profile management.",
    },
    {
      name: "Menu",
      description: "Public menu data.",
    },
    {
      name: "Orders",
      description: "Customer order creation and order history.",
    },
    {
      name: "Favorites",
      description: "Menu items saved by the signed-in customer.",
    },
    {
      name: "Settings",
      description: "Public restaurant settings.",
    },
    {
      name: "Admin",
      description: "Administrator-only menu, order, customer, and settings management.",
    },
    {
      name: "System",
      description: "API metadata and health checks.",
    },
  ],
  paths: {
    "/": {
      get: {
        tags: ["System"],
        operationId: "getApiRoot",
        summary: "API root",
        description: "Return the API name and version.",
        responses: {
          200: jsonResponse("API metadata.", "ApiRootResponse", {
            message: "Hauska Pizza API v1",
          }),
        },
      },
    },
    "/health": {
      get: {
        tags: ["System"],
        operationId: "getHealth",
        summary: "Health check",
        description: "Return `ok` when the API process is running.",
        responses: {
          200: jsonResponse("The API is running.", "HealthResponse", {
            status: "ok",
          }),
        },
      },
    },
    "/auth/register": {
      post: {
        tags: ["Authentication"],
        operationId: "register",
        summary: "Create a customer account",
        description:
          "Create an account and start a session. On success the API sets the HttpOnly `hauska_session` cookie.",
        requestBody: jsonBody(
          "RegisterRequest",
          {
            firstName: "Matti",
            lastName: "Meikäläinen",
            email: "matti.meikalainen@example.com",
            phoneNumber: "+358 40 123 4567",
            address: "Mannerheimintie 1",
            city: "Helsinki",
            postalCode: "00100",
            password: "Salasana123",
            rememberMe: true,
          },
          "The new account details. `rememberMe` extends the session cookie to seven days.",
        ),
        responses: {
          201: jsonResponse(
            "The account was created and a session cookie was set.",
            "UserResponse",
            {
              user: {
                id: 7,
                firstName: "Matti",
                lastName: "Meikäläinen",
                email: "matti.meikalainen@example.com",
                phoneNumber: "+358 40 123 4567",
                address: "Mannerheimintie 1",
                city: "Helsinki",
                postalCode: "00100",
                userType: 1,
                isAdmin: false,
              },
            },
          ),
          400: { $ref: "#/components/responses/BadRequest" },
          409: { $ref: "#/components/responses/Conflict" },
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
    },
    "/auth/login": {
      post: {
        tags: ["Authentication"],
        operationId: "login",
        summary: "Log in",
        description:
          "Verify credentials and start a session. On success the API sets the HttpOnly `hauska_session` cookie.",
        requestBody: jsonBody(
          "LoginRequest",
          {
            email: "matti.meikalainen@example.com",
            password: "Salasana123",
            rememberMe: true,
          },
          "Use the credentials of an existing account.",
        ),
        responses: {
          200: jsonResponse("Login succeeded and a session cookie was set.", "UserResponse", {
            user: {
              id: 7,
              firstName: "Matti",
              lastName: "Meikäläinen",
              email: "matti.meikalainen@example.com",
              phoneNumber: "+358 40 123 4567",
              address: "Mannerheimintie 1",
              city: "Helsinki",
              postalCode: "00100",
              userType: 1,
              isAdmin: false,
            },
          }),
          400: { $ref: "#/components/responses/BadRequest" },
          401: errorResponse(
            "The email or password is incorrect.",
            "Invalid email or password.",
          ),
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
    },
    "/auth/logout": {
      post: {
        tags: ["Authentication"],
        operationId: "logout",
        summary: "Log out",
        description: "Clear the session cookie. Calling this without a session is harmless.",
        responses: {
          204: {
            description: "The session cookie was cleared.",
          },
        },
      },
    },
    "/auth/me": {
      get: {
        tags: ["Authentication"],
        operationId: "getCurrentUser",
        summary: "Get the current session user",
        description:
          "Return the signed-in user, or `{ \"user\": null }` when there is no valid session.",
        responses: {
          200: jsonResponse("The current user or `null`.", "NullableUserResponse", {
            user: {
              id: 7,
              firstName: "Matti",
              lastName: "Meikäläinen",
              email: "matti.meikalainen@example.com",
              phoneNumber: "+358 40 123 4567",
              address: "Mannerheimintie 1",
              city: "Helsinki",
              postalCode: "00100",
              userType: 1,
              isAdmin: false,
            },
          }),
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
      patch: {
        tags: ["Authentication"],
        operationId: "updateCurrentUser",
        summary: "Update the current user's profile",
        description: "Update one or more profile fields for the signed-in user.",
        security: customerSecurity,
        requestBody: jsonBody(
          "UpdateProfileRequest",
          {
            firstName: "Matti",
            city: "Espoo",
          },
          "Provide at least one profile field. Omitted fields are left unchanged.",
        ),
        responses: {
          200: jsonResponse("The updated user.", "UserResponse", {
            user: {
              id: 7,
              firstName: "Matti",
              lastName: "Meikäläinen",
              email: "matti.meikalainen@example.com",
              phoneNumber: "+358 40 123 4567",
              address: "Mannerheimintie 1",
              city: "Espoo",
              postalCode: "00100",
              userType: 1,
              isAdmin: false,
            },
          }),
          400: { $ref: "#/components/responses/BadRequest" },
          401: { $ref: "#/components/responses/Unauthorized" },
          409: { $ref: "#/components/responses/Conflict" },
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
    },
    "/auth/password": {
      patch: {
        tags: ["Authentication"],
        operationId: "changePassword",
        summary: "Change the current user's password",
        security: customerSecurity,
        requestBody: jsonBody("ChangePasswordRequest", {
          currentPassword: "Salasana123",
          newPassword: "UusiSalasana123",
        }),
        responses: {
          200: jsonResponse("The password was updated.", "MessageResponse", {
            message: "Password updated.",
          }),
          400: { $ref: "#/components/responses/BadRequest" },
          401: errorResponse(
            "The current password is incorrect or the session has expired.",
            "Current password is incorrect.",
          ),
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
    },
    "/menu": {
      get: {
        tags: ["Menu"],
        operationId: "getMenu",
        summary: "Get the public menu",
        description:
          "Return every menu item together with pre-filtered pizza and drink lists.",
        responses: {
          200: jsonResponse("The current menu.", "MenuResponse", {
            items: [
              {
                id: 1,
                name: "Margherita",
                description: "Tomato, mozzarella, fresh basil, olive oil.",
                priceCents: 1290,
                price: "€12.90",
                tag: "Vegetarian",
                category: "Classic",
                itemType: "Pizza",
                image: "/assets/pizza/margherita.webp",
                canColor: "#f9e5e7",
                canAccent: "#a91f43",
              },
            ],
            pizzas: [],
            drinks: [],
          }),
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
    },
    "/orders": {
      get: {
        tags: ["Orders"],
        operationId: "listMyOrders",
        summary: "List the current customer's orders",
        security: customerSecurity,
        responses: {
          200: jsonResponse("Orders belonging to the signed-in customer.", "OrdersResponse", {
            orders: [
              {
                id: 12,
                customer: "Matti Meikäläinen",
                orderType: "delivery",
                status: "preparing",
                amount: 25.8,
                itemCount: 2,
                comment: "No onions",
                createdAt: "2026-12-08T12:00:00.000Z",
                updatedAt: "2026-12-08T12:05:00.000Z",
              },
            ],
          }),
          401: { $ref: "#/components/responses/Unauthorized" },
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
      post: {
        tags: ["Orders"],
        operationId: "createOrder",
        summary: "Place a guest or customer order",
        description:
          "Create an order. Guest checkout is allowed unless `requireAccount` is `true`. The submitted `totalPrice` must match the current menu prices plus the delivery fee; replace the dummy `menuItemId` and `totalPrice` values before executing the example.",
        requestBody: jsonBody(
          "CreateOrderRequest",
          {
            customer: {
              firstName: "Matti",
              lastName: "Meikäläinen",
              email: "matti.meikalainen@example.com",
              phoneNumber: "+358 40 123 4567",
              address: "Mannerheimintie 1",
              city: "Helsinki",
              postalCode: "00100",
            },
            requireAccount: false,
            items: [
              {
                menuItemId: 1,
                quantity: 2,
                size: 1,
                toppingIds: [],
              },
            ],
            comment: "No onions",
            orderType: "delivery",
            totalPrice: 25.8,
          },
          "Order contents and contact details. `requestId` is optional and prevents duplicate submissions.",
        ),
        responses: {
          201: jsonResponse("The order was created.", "CreateOrderResponse", {
            orderId: 12,
            message: "Order created",
          }),
          400: { $ref: "#/components/responses/BadRequest" },
          401: { $ref: "#/components/responses/Unauthorized" },
          404: { $ref: "#/components/responses/NotFound" },
          409: { $ref: "#/components/responses/Conflict" },
          503: { $ref: "#/components/responses/Unavailable" },
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
    },
    "/orders/{id}": {
      get: {
        tags: ["Orders"],
        operationId: "getMyOrder",
        summary: "Get one of the current customer's orders",
        description:
          "Return the order and its items. Personal contact details are omitted from this response.",
        security: customerSecurity,
        parameters: [idParameter("id", "Order ID.")],
        responses: {
          200: jsonResponse("The order with its items.", "OrderResponse", {
            order: {
              id: 12,
              status: "preparing",
              amount: 25.8,
              itemCount: 2,
              orderType: "delivery",
              comment: "No onions",
              createdAt: "2026-12-08T12:00:00.000Z",
              updatedAt: "2026-12-08T12:05:00.000Z",
              items: [],
            },
          }),
          401: { $ref: "#/components/responses/Unauthorized" },
          404: { $ref: "#/components/responses/NotFound" },
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
    },
    "/favorites": {
      get: {
        tags: ["Favorites"],
        operationId: "listFavorites",
        summary: "List favourite menu item IDs",
        security: customerSecurity,
        responses: {
          200: jsonResponse("The customer's favourite menu item IDs.", "FavoritesResponse", {
            favoriteIds: [1, 4],
          }),
          401: { $ref: "#/components/responses/Unauthorized" },
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
    },
    "/favorites/{menuItemId}": {
      post: {
        tags: ["Favorites"],
        operationId: "addFavorite",
        summary: "Add a favourite",
        security: customerSecurity,
        parameters: [idParameter("menuItemId", "Menu item ID.")],
        responses: {
          201: jsonResponse("The updated list of favourite IDs.", "FavoritesResponse", {
            favoriteIds: [1, 4],
          }),
          401: { $ref: "#/components/responses/Unauthorized" },
          404: { $ref: "#/components/responses/NotFound" },
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
      delete: {
        tags: ["Favorites"],
        operationId: "removeFavorite",
        summary: "Remove a favourite",
        security: customerSecurity,
        parameters: [idParameter("menuItemId", "Menu item ID.")],
        responses: {
          200: jsonResponse("The updated list of favourite IDs.", "FavoritesResponse", {
            favoriteIds: [4],
          }),
          401: { $ref: "#/components/responses/Unauthorized" },
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
    },
    "/settings": {
      get: {
        tags: ["Settings"],
        operationId: "getSettings",
        summary: "Get public restaurant settings",
        responses: {
          200: jsonResponse("Current restaurant settings.", "SettingsResponse", {
            settings: {
              restaurantName: "Hauska Pizza",
              phoneNumber: "+358 40 123 4567",
              email: "info@hauskapizza.fi",
              address: "Mannerheimintie 1, Helsinki",
              weekdayOpening: "10:00",
              weekdayClosing: "21:00",
              weekendOpening: "11:00",
              weekendClosing: "22:00",
              isRestaurantOpen: true,
              acceptOnlineOrders: true,
              pickupAvailable: true,
              deliveryAvailable: true,
              preparationTime: 25,
              deliveryFee: 390,
              minimumOrder: 1500,
            },
          }),
          404: { $ref: "#/components/responses/NotFound" },
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
    },
    "/admin/customers": {
      get: {
        tags: ["Admin"],
        operationId: "listCustomers",
        summary: "List customer accounts",
        security: customerSecurity,
        responses: {
          200: jsonResponse("All user accounts.", "CustomersResponse", {
            customers: [
              {
                id: 7,
                firstName: "Matti",
                lastName: "Meikäläinen",
                email: "matti.meikalainen@example.com",
                phoneNumber: "+358 40 123 4567",
                address: "Mannerheimintie 1",
                city: "Helsinki",
                postalCode: "00100",
                userType: 1,
              },
            ],
          }),
          401: { $ref: "#/components/responses/Unauthorized" },
          403: { $ref: "#/components/responses/Forbidden" },
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
    },
    "/admin/orders": {
      get: {
        tags: ["Admin"],
        operationId: "listAdminOrders",
        summary: "List all orders",
        security: customerSecurity,
        responses: {
          200: jsonResponse("Every order with customer contact details.", "OrdersResponse", {
            orders: [
              {
                id: 12,
                customer: "Matti Meikäläinen",
                email: "matti.meikalainen@example.com",
                phoneNumber: "+358 40 123 4567",
                address: "Mannerheimintie 1",
                city: "Helsinki",
                postalCode: "00100",
                orderType: "delivery",
                status: "preparing",
                amount: 25.8,
                itemCount: 2,
                createdAt: "2026-12-08T12:00:00.000Z",
              },
            ],
          }),
          401: { $ref: "#/components/responses/Unauthorized" },
          403: { $ref: "#/components/responses/Forbidden" },
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
    },
    "/admin/orders/{id}": {
      get: {
        tags: ["Admin"],
        operationId: "getAdminOrder",
        summary: "Get any order",
        security: customerSecurity,
        parameters: [idParameter("id", "Order ID.")],
        responses: {
          200: jsonResponse("The order with customer details and items.", "OrderResponse", {
            order: {
              id: 12,
              customer: "Matti Meikäläinen",
              email: "matti.meikalainen@example.com",
              phoneNumber: "+358 40 123 4567",
              address: "Mannerheimintie 1",
              city: "Helsinki",
              postalCode: "00100",
              orderType: "delivery",
              status: "preparing",
              amount: 25.8,
              itemCount: 2,
              comment: "No onions",
              createdAt: "2026-12-08T12:00:00.000Z",
              updatedAt: "2026-12-08T12:05:00.000Z",
              items: [],
            },
          }),
          401: { $ref: "#/components/responses/Unauthorized" },
          403: { $ref: "#/components/responses/Forbidden" },
          404: { $ref: "#/components/responses/NotFound" },
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
    },
    "/admin/orders/{id}/status": {
      patch: {
        tags: ["Admin"],
        operationId: "updateOrderStatus",
        summary: "Update an order status",
        security: customerSecurity,
        parameters: [idParameter("id", "Order ID.")],
        requestBody: jsonBody("UpdateOrderStatusRequest", {
          status: "preparing",
        }),
        responses: {
          200: jsonResponse("The updated order.", "OrderResponse", {
            order: {
              id: 12,
              customer: "Matti Meikäläinen",
              orderType: "delivery",
              status: "preparing",
              amount: 25.8,
              itemCount: 2,
              createdAt: "2026-12-08T12:00:00.000Z",
              updatedAt: "2026-12-08T12:05:00.000Z",
            },
          }),
          400: { $ref: "#/components/responses/BadRequest" },
          401: { $ref: "#/components/responses/Unauthorized" },
          403: { $ref: "#/components/responses/Forbidden" },
          404: { $ref: "#/components/responses/NotFound" },
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
    },
    "/admin/menu": {
      get: {
        tags: ["Admin"],
        operationId: "getAdminMenu",
        summary: "Get the menu for administration",
        security: customerSecurity,
        responses: {
          200: jsonResponse("The current menu.", "MenuResponse", {
            items: [],
            pizzas: [],
            drinks: [],
          }),
          401: { $ref: "#/components/responses/Unauthorized" },
          403: { $ref: "#/components/responses/Forbidden" },
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
      post: {
        tags: ["Admin"],
        operationId: "createMenuItem",
        summary: "Create a menu item",
        security: customerSecurity,
        requestBody: jsonBody("MenuItemRequest", {
          name: "Test Pizza",
          description: "Tomato, mozzarella and fresh basil.",
          priceCents: 1290,
          tag: "Vegetarian",
          category: "Classic",
          itemType: "Pizza",
          image: null,
          canColor: "#f9e5e7",
          canAccent: "#a91f43",
        }),
        responses: {
          201: jsonResponse("The created menu item.", "MenuItemResponse", {
            item: {
              id: 21,
              name: "Test Pizza",
              description: "Tomato, mozzarella and fresh basil.",
              priceCents: 1290,
              price: "€12.90",
              tag: "Vegetarian",
              category: "Classic",
              itemType: "Pizza",
              image: null,
              canColor: "#f9e5e7",
              canAccent: "#a91f43",
            },
          }),
          400: { $ref: "#/components/responses/BadRequest" },
          401: { $ref: "#/components/responses/Unauthorized" },
          403: { $ref: "#/components/responses/Forbidden" },
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
    },
    "/admin/menu/{id}": {
      patch: {
        tags: ["Admin"],
        operationId: "updateMenuItem",
        summary: "Update a menu item",
        description: "The current schema expects every menu item field, not a partial patch.",
        security: customerSecurity,
        parameters: [idParameter("id", "Menu item ID.")],
        requestBody: jsonBody("MenuItemRequest", {
          name: "Updated Pizza",
          description: "Tomato, mozzarella, basil and olives.",
          priceCents: 1390,
          tag: "Vegetarian",
          category: "Classic",
          itemType: "Pizza",
          image: null,
          canColor: "#f9e5e7",
          canAccent: "#a91f43",
        }),
        responses: {
          200: jsonResponse("The updated menu item.", "MenuItemResponse", {
            item: {
              id: 21,
              name: "Updated Pizza",
              description: "Tomato, mozzarella, basil and olives.",
              priceCents: 1390,
              price: "€13.90",
              tag: "Vegetarian",
              category: "Classic",
              itemType: "Pizza",
              image: null,
              canColor: "#f9e5e7",
              canAccent: "#a91f43",
            },
          }),
          400: { $ref: "#/components/responses/BadRequest" },
          401: { $ref: "#/components/responses/Unauthorized" },
          403: { $ref: "#/components/responses/Forbidden" },
          404: { $ref: "#/components/responses/NotFound" },
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
      delete: {
        tags: ["Admin"],
        operationId: "deleteMenuItem",
        summary: "Delete a menu item",
        security: customerSecurity,
        parameters: [idParameter("id", "Menu item ID.")],
        responses: {
          204: { description: "The menu item was deleted." },
          401: { $ref: "#/components/responses/Unauthorized" },
          403: { $ref: "#/components/responses/Forbidden" },
          404: { $ref: "#/components/responses/NotFound" },
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
    },
    "/admin/uploads/menu": {
      post: {
        tags: ["Admin"],
        operationId: "uploadMenuImage",
        summary: "Upload a menu image",
        description: "Upload a JPEG, PNG, or WebP image up to 5 MB.",
        security: customerSecurity,
        requestBody: {
          required: true,
          content: {
            "multipart/form-data": {
              schema: {
                type: "object",
                required: ["image"],
                properties: {
                  image: {
                    type: "string",
                    format: "binary",
                    description: "JPEG, PNG, or WebP image, maximum 5 MB.",
                  },
                },
              },
            },
          },
        },
        responses: {
          201: jsonResponse("The public URL of the uploaded image.", "UploadResponse", {
            image:
              "https://my-web-server-2026.swedencentral.cloudapp.azure.com/uploads/menu/example.webp",
          }),
          400: { $ref: "#/components/responses/BadRequest" },
          401: { $ref: "#/components/responses/Unauthorized" },
          403: { $ref: "#/components/responses/Forbidden" },
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
    },
    "/admin/settings": {
      patch: {
        tags: ["Admin"],
        operationId: "updateSettings",
        summary: "Update restaurant settings",
        security: customerSecurity,
        requestBody: jsonBody(
          "RestaurantSettings",
          {
            restaurantName: "Hauska Pizza",
            phoneNumber: "+358 40 123 4567",
            email: "info@hauskapizza.fi",
            address: "Mannerheimintie 1, Helsinki",
            weekdayOpening: "10:00",
            weekdayClosing: "21:00",
            weekendOpening: "11:00",
            weekendClosing: "22:00",
            isRestaurantOpen: true,
            acceptOnlineOrders: true,
            pickupAvailable: true,
            deliveryAvailable: true,
            preparationTime: 25,
            deliveryFee: 390,
            minimumOrder: 1500,
          },
          "Every restaurant setting is required.",
        ),
        responses: {
          200: jsonResponse("The updated restaurant settings.", "SettingsResponse", {
            settings: {
              restaurantName: "Hauska Pizza",
              phoneNumber: "+358 40 123 4567",
              email: "info@hauskapizza.fi",
              address: "Mannerheimintie 1, Helsinki",
              weekdayOpening: "10:00",
              weekdayClosing: "21:00",
              weekendOpening: "11:00",
              weekendClosing: "22:00",
              isRestaurantOpen: true,
              acceptOnlineOrders: true,
              pickupAvailable: true,
              deliveryAvailable: true,
              preparationTime: 25,
              deliveryFee: 390,
              minimumOrder: 1500,
            },
          }),
          400: { $ref: "#/components/responses/BadRequest" },
          401: { $ref: "#/components/responses/Unauthorized" },
          403: { $ref: "#/components/responses/Forbidden" },
          404: { $ref: "#/components/responses/NotFound" },
          500: { $ref: "#/components/responses/ServerError" },
        },
      },
    },
  },
  components: {
    securitySchemes: {
      cookieAuth: {
        type: "apiKey",
        in: "cookie",
        name: "hauska_session",
        description:
          "HttpOnly session cookie set by login or registration. Swagger UI sends it automatically for same-origin requests.",
      },
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        description:
          "Optional `Authorization: Bearer <token>` header for API clients that cannot use cookies.",
      },
    },
    responses: commonResponses,
    schemas: {
      Error: {
        type: "object",
        required: ["message"],
        properties: {
          message: {
            type: "string",
            example: "Please check the submitted details.",
          },
          errors: {
            type: "object",
            additionalProperties: {
              type: "array",
              items: { type: "string" },
            },
            example: {
              email: ["Enter a valid email address."],
            },
          },
        },
      },
      ApiRootResponse: {
        type: "object",
        required: ["message"],
        properties: {
          message: { type: "string", example: "Hauska Pizza API v1" },
        },
      },
      HealthResponse: {
        type: "object",
        required: ["status"],
        properties: {
          status: { type: "string", example: "ok" },
        },
      },
      User: {
        type: "object",
        required: [
          "id",
          "firstName",
          "lastName",
          "email",
          "phoneNumber",
          "address",
          "city",
          "postalCode",
          "userType",
        ],
        properties: {
          id: { type: "integer", example: 7 },
          firstName: { type: "string", example: "Matti" },
          lastName: { type: "string", example: "Meikäläinen" },
          email: {
            type: "string",
            format: "email",
            example: "matti.meikalainen@example.com",
          },
          phoneNumber: {
            type: "string",
            nullable: true,
            example: "+358 40 123 4567",
          },
          address: {
            type: "string",
            nullable: true,
            example: "Mannerheimintie 1",
          },
          city: { type: "string", nullable: true, example: "Helsinki" },
          postalCode: {
            type: "string",
            nullable: true,
            example: "00100",
          },
          userType: {
            description:
              "1 (or `customer`) for customers and 2 (or `admin`) for administrators, depending on the database schema.",
            oneOf: [
              { type: "integer", example: 1 },
              { type: "string", example: "customer" },
            ],
          },
          isAdmin: {
            type: "boolean",
            description:
              "Present on authenticated user responses. Computed from `userType`.",
            example: false,
          },
        },
      },
      UserResponse: {
        type: "object",
        required: ["user"],
        properties: {
          user: schema("User"),
        },
      },
      NullableUserResponse: {
        type: "object",
        required: ["user"],
        properties: {
          user: {
            nullable: true,
            allOf: [schema("User")],
          },
        },
      },
      RegisterRequest: {
        type: "object",
        required: [
          "firstName",
          "lastName",
          "email",
          "phoneNumber",
          "address",
          "city",
          "postalCode",
          "password",
        ],
        properties: {
          firstName: { type: "string", minLength: 1, maxLength: 50, example: "Matti" },
          lastName: { type: "string", minLength: 1, maxLength: 50, example: "Meikäläinen" },
          email: {
            type: "string",
            format: "email",
            maxLength: 254,
            example: "matti.meikalainen@example.com",
          },
          phoneNumber: {
            type: "string",
            example: "+358 40 123 4567",
            description: "7–15 digits; spaces, parentheses, and dashes are allowed.",
          },
          address: { type: "string", minLength: 1, maxLength: 100, example: "Mannerheimintie 1" },
          city: { type: "string", minLength: 1, maxLength: 50, example: "Helsinki" },
          postalCode: {
            type: "string",
            pattern: "^\\d{5}$",
            example: "00100",
          },
          password: {
            type: "string",
            minLength: 8,
            maxLength: 72,
            example: "Salasana123",
          },
          rememberMe: {
            type: "boolean",
            default: false,
            example: true,
          },
        },
      },
      LoginRequest: {
        type: "object",
        required: ["email", "password"],
        properties: {
          email: {
            type: "string",
            format: "email",
            example: "matti.meikalainen@example.com",
          },
          password: { type: "string", example: "Salasana123" },
          rememberMe: {
            type: "boolean",
            default: false,
            example: true,
          },
        },
      },
      UpdateProfileRequest: {
        type: "object",
        minProperties: 1,
        properties: {
          firstName: { type: "string", minLength: 1, maxLength: 50, example: "Matti" },
          lastName: { type: "string", minLength: 1, maxLength: 50, example: "Meikäläinen" },
          email: {
            type: "string",
            format: "email",
            maxLength: 254,
            example: "matti.meikalainen@example.com",
          },
          phoneNumber: { type: "string", example: "+358 40 123 4567" },
          address: { type: "string", minLength: 1, maxLength: 100, example: "Mannerheimintie 1" },
          city: { type: "string", minLength: 1, maxLength: 50, example: "Espoo" },
          postalCode: { type: "string", pattern: "^\\d{5}$", example: "02100" },
        },
      },
      ChangePasswordRequest: {
        type: "object",
        required: ["currentPassword", "newPassword"],
        properties: {
          currentPassword: { type: "string", example: "Salasana123" },
          newPassword: {
            type: "string",
            minLength: 8,
            maxLength: 72,
            example: "UusiSalasana123",
          },
        },
      },
      MessageResponse: {
        type: "object",
        required: ["message"],
        properties: {
          message: { type: "string", example: "Password updated." },
        },
      },
      MenuItem: {
        type: "object",
        required: [
          "id",
          "name",
          "description",
          "priceCents",
          "price",
          "category",
          "itemType",
        ],
        properties: {
          id: { type: "integer", example: 1 },
          name: { type: "string", example: "Margherita" },
          description: {
            type: "string",
            example: "Tomato, mozzarella, fresh basil, olive oil.",
          },
          priceCents: { type: "integer", example: 1290 },
          price: { type: "string", example: "€12.90" },
          tag: { type: "string", nullable: true, example: "Vegetarian" },
          category: { type: "string", example: "Classic" },
          itemType: {
            type: "string",
            enum: ["Pizza", "Drink"],
            example: "Pizza",
          },
          image: {
            type: "string",
            nullable: true,
            example: "/assets/pizza/margherita.webp",
          },
          canColor: { type: "string", nullable: true, example: "#f9e5e7" },
          canAccent: { type: "string", nullable: true, example: "#a91f43" },
        },
      },
      MenuItemRequest: {
        type: "object",
        required: [
          "name",
          "description",
          "priceCents",
          "category",
          "itemType",
        ],
        properties: {
          name: { type: "string", minLength: 1, maxLength: 100, example: "Test Pizza" },
          description: {
            type: "string",
            minLength: 1,
            maxLength: 255,
            example: "Tomato, mozzarella and fresh basil.",
          },
          priceCents: {
            type: "integer",
            minimum: 1,
            maximum: 100000,
            example: 1290,
          },
          tag: {
            type: "string",
            maxLength: 50,
            nullable: true,
            example: "Vegetarian",
          },
          category: {
            type: "string",
            minLength: 1,
            maxLength: 50,
            example: "Classic",
          },
          itemType: {
            type: "string",
            enum: ["Pizza", "Drink"],
            example: "Pizza",
          },
          image: {
            type: "string",
            maxLength: 255,
            nullable: true,
            example: null,
          },
          canColor: {
            type: "string",
            maxLength: 20,
            nullable: true,
            example: "#f9e5e7",
          },
          canAccent: {
            type: "string",
            maxLength: 20,
            nullable: true,
            example: "#a91f43",
          },
        },
      },
      MenuItemResponse: {
        type: "object",
        required: ["item"],
        properties: {
          item: schema("MenuItem"),
        },
      },
      MenuResponse: {
        type: "object",
        required: ["items", "pizzas", "drinks"],
        properties: {
          items: {
            type: "array",
            items: schema("MenuItem"),
          },
          pizzas: {
            type: "array",
            items: schema("MenuItem"),
          },
          drinks: {
            type: "array",
            items: schema("MenuItem"),
          },
        },
      },
      OrderItemRequest: {
        type: "object",
        required: ["menuItemId", "quantity"],
        properties: {
          menuItemId: { type: "integer", minimum: 1, example: 1 },
          quantity: { type: "integer", minimum: 1, maximum: 99, example: 2 },
          size: {
            type: "integer",
            minimum: 1,
            maximum: 10,
            nullable: true,
            example: 1,
          },
          toppingIds: {
            type: "array",
            maxItems: 50,
            items: { type: "integer", minimum: 1 },
            example: [],
          },
        },
      },
      OrderCustomer: {
        type: "object",
        properties: {
          userId: { type: "integer", minimum: 1, nullable: true, example: 7 },
          firstName: { type: "string", maxLength: 50, example: "Matti" },
          lastName: { type: "string", maxLength: 50, example: "Meikäläinen" },
          email: {
            type: "string",
            format: "email",
            maxLength: 254,
            example: "matti.meikalainen@example.com",
          },
          phoneNumber: { type: "string", maxLength: 20, example: "+358 40 123 4567" },
          address: { type: "string", maxLength: 100, example: "Mannerheimintie 1" },
          city: { type: "string", maxLength: 50, example: "Helsinki" },
          postalCode: { type: "string", maxLength: 10, example: "00100" },
        },
      },
      CreateOrderRequest: {
        type: "object",
        required: ["items", "orderType", "totalPrice"],
        properties: {
          customer: schema("OrderCustomer"),
          requestId: {
            type: "string",
            pattern: "^[0-9a-f]{32}$",
            description: "Optional idempotency key for duplicate protection.",
            example: "0123456789abcdef0123456789abcdef",
          },
          requireAccount: {
            type: "boolean",
            default: false,
            example: false,
          },
          items: {
            type: "array",
            minItems: 1,
            maxItems: 100,
            items: schema("OrderItemRequest"),
          },
          comment: {
            type: "string",
            maxLength: 500,
            default: "",
            example: "No onions",
          },
          orderType: {
            type: "string",
            enum: ["delivery", "pickup"],
            example: "delivery",
          },
          totalPrice: {
            type: "number",
            minimum: 0,
            maximum: 100000,
            example: 25.8,
            description:
              "Must match the current menu prices plus the delivery fee, in euros.",
          },
        },
      },
      CreateOrderResponse: {
        type: "object",
        required: ["orderId", "message"],
        properties: {
          orderId: { type: "integer", example: 12 },
          message: { type: "string", example: "Order created" },
        },
      },
      OrderItemDetail: {
        type: "object",
        properties: {
          id: { type: "integer", example: 31 },
          menuItemId: { type: "integer", example: 1 },
          name: { type: "string", example: "Margherita" },
          description: {
            type: "string",
            example: "Tomato, mozzarella, fresh basil, olive oil.",
          },
          image: {
            type: "string",
            nullable: true,
            example: "/assets/pizza/margherita.webp",
          },
          quantity: { type: "integer", example: 2 },
          size: { type: "integer", nullable: true, example: 1 },
          toppingIds: {
            type: "array",
            items: { type: "integer" },
            example: [],
          },
          priceCents: { type: "integer", example: 1290 },
          lineTotal: { type: "integer", example: 2580 },
        },
      },
      OrderSummary: {
        type: "object",
        required: [
          "id",
          "orderType",
          "status",
          "amount",
          "itemCount",
          "createdAt",
        ],
        properties: {
          id: { type: "integer", example: 12 },
          userId: { type: "integer", nullable: true, example: 7 },
          customer: { type: "string", example: "Matti Meikäläinen" },
          firstName: { type: "string", nullable: true, example: "Matti" },
          lastName: { type: "string", nullable: true, example: "Meikäläinen" },
          email: {
            type: "string",
            nullable: true,
            example: "matti.meikalainen@example.com",
          },
          phoneNumber: {
            type: "string",
            nullable: true,
            example: "+358 40 123 4567",
          },
          address: {
            type: "string",
            nullable: true,
            example: "Mannerheimintie 1",
          },
          city: { type: "string", nullable: true, example: "Helsinki" },
          postalCode: { type: "string", nullable: true, example: "00100" },
          comment: { type: "string", example: "No onions" },
          orderType: {
            type: "string",
            enum: ["delivery", "pickup"],
            example: "delivery",
          },
          status: {
            type: "string",
            enum: [
              "pending",
              "preparing",
              "ready",
              "delivery",
              "completed",
              "cancelled",
            ],
            example: "preparing",
          },
          amount: { type: "number", example: 25.8 },
          itemCount: { type: "integer", example: 2 },
          createdAt: {
            type: "string",
            format: "date-time",
            example: "2026-12-08T12:00:00.000Z",
          },
          updatedAt: {
            type: "string",
            format: "date-time",
            example: "2026-12-08T12:05:00.000Z",
          },
        },
      },
      OrderDetail: {
        allOf: [
          schema("OrderSummary"),
          {
            type: "object",
            properties: {
              items: {
                type: "array",
                items: schema("OrderItemDetail"),
              },
            },
          },
        ],
      },
      OrderResponse: {
        type: "object",
        required: ["order"],
        properties: {
          order: schema("OrderDetail"),
        },
      },
      OrdersResponse: {
        type: "object",
        required: ["orders"],
        properties: {
          orders: {
            type: "array",
            items: schema("OrderSummary"),
          },
        },
      },
      FavoritesResponse: {
        type: "object",
        required: ["favoriteIds"],
        properties: {
          favoriteIds: {
            type: "array",
            items: { type: "integer" },
            example: [1, 4],
          },
        },
      },
      UpdateOrderStatusRequest: {
        type: "object",
        required: ["status"],
        properties: {
          status: {
            type: "string",
            enum: [
              "pending",
              "preparing",
              "ready",
              "delivery",
              "completed",
              "cancelled",
            ],
            example: "preparing",
          },
        },
      },
      RestaurantSettings: {
        type: "object",
        required: [
          "restaurantName",
          "phoneNumber",
          "email",
          "address",
          "weekdayOpening",
          "weekdayClosing",
          "weekendOpening",
          "weekendClosing",
          "isRestaurantOpen",
          "acceptOnlineOrders",
          "pickupAvailable",
          "deliveryAvailable",
          "preparationTime",
          "deliveryFee",
          "minimumOrder",
        ],
        properties: {
          restaurantName: {
            type: "string",
            minLength: 1,
            maxLength: 100,
            example: "Hauska Pizza",
          },
          phoneNumber: {
            type: "string",
            maxLength: 20,
            example: "+358 40 123 4567",
          },
          email: {
            type: "string",
            maxLength: 254,
            description: "May be an empty string.",
            example: "info@hauskapizza.fi",
          },
          address: {
            type: "string",
            minLength: 1,
            maxLength: 150,
            example: "Mannerheimintie 1, Helsinki",
          },
          weekdayOpening: {
            type: "string",
            pattern: "^([01]\\d|2[0-3]):[0-5]\\d$",
            example: "10:00",
          },
          weekdayClosing: {
            type: "string",
            pattern: "^([01]\\d|2[0-3]):[0-5]\\d$",
            example: "21:00",
          },
          weekendOpening: {
            type: "string",
            pattern: "^([01]\\d|2[0-3]):[0-5]\\d$",
            example: "11:00",
          },
          weekendClosing: {
            type: "string",
            pattern: "^([01]\\d|2[0-3]):[0-5]\\d$",
            example: "22:00",
          },
          isRestaurantOpen: { type: "boolean", example: true },
          acceptOnlineOrders: { type: "boolean", example: true },
          pickupAvailable: { type: "boolean", example: true },
          deliveryAvailable: { type: "boolean", example: true },
          preparationTime: {
            type: "integer",
            minimum: 1,
            maximum: 1440,
            example: 25,
          },
          deliveryFee: {
            type: "integer",
            minimum: 0,
            maximum: 100000,
            description: "Delivery fee in cents.",
            example: 390,
          },
          minimumOrder: {
            type: "integer",
            minimum: 0,
            maximum: 100000,
            description: "Minimum delivery order in cents.",
            example: 1500,
          },
        },
      },
      SettingsResponse: {
        type: "object",
        required: ["settings"],
        properties: {
          settings: schema("RestaurantSettings"),
        },
      },
      CustomersResponse: {
        type: "object",
        required: ["customers"],
        properties: {
          customers: {
            type: "array",
            items: schema("User"),
          },
        },
      },
      UploadResponse: {
        type: "object",
        required: ["image"],
        properties: {
          image: {
            type: "string",
            format: "uri",
            example:
              "https://my-web-server-2026.swedencentral.cloudapp.azure.com/uploads/menu/example.webp",
          },
        },
      },
    },
  },
};
