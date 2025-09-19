import swaggerJsdoc from "swagger-jsdoc";

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "JWT Authentication API",
            version: "1.0.0",
            description:
                "A basic JWT authentication system with user registration, login, and token management",
            contact: {
                name: "API Support",
                email: "support@api.com",
            },
            license: {
                name: "MIT",
                url: "https://opensource.org/licenses/MIT",
            },
        },
        servers: [
            {
                url: "http://localhost:3000/api",
                description: "Development server",
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: "http",
                    scheme: "bearer",
                    bearerFormat: "JWT",
                    description:
                        "Enter JWT token in the format: Bearer <token>",
                },
            },
            schemas: {
                User: {
                    type: "object",
                    required: ["username", "email", "password"],
                    properties: {
                        id: {
                            type: "string",
                            example: "507f1f77bcf86cd799439011",
                            description: "Unique user identifier",
                        },
                        username: {
                            type: "string",
                            example: "johndoe",
                            description: "Unique username for authentication",
                        },
                        email: {
                            type: "string",
                            format: "email",
                            example: "john@example.com",
                            description: "User email address",
                        },
                        role: {
                            type: "string",
                            enum: ["admin", "user"],
                            default: "user",
                            example: "user",
                            description: "User role determining access level",
                        },
                        createdAt: {
                            type: "string",
                            format: "date-time",
                            example: "2024-01-01T00:00:00.000Z",
                            description: "User creation timestamp",
                        },
                        updatedAt: {
                            type: "string",
                            format: "date-time",
                            example: "2024-01-01T00:00:00.000Z",
                            description: "User last update timestamp",
                        },
                    },
                },
                RegisterRequest: {
                    type: "object",
                    required: ["username", "email", "password"],
                    properties: {
                        username: {
                            type: "string",
                            example: "johndoe",
                            description: "Unique username",
                        },
                        email: {
                            type: "string",
                            format: "email",
                            example: "john@example.com",
                            description: "Valid email address",
                        },
                        password: {
                            type: "string",
                            format: "password",
                            example: "securePassword123",
                            description: "Password (min 6 characters)",
                        },
                        role: {
                            type: "string",
                            enum: ["admin", "user"],
                            default: "user",
                            example: "user",
                            description: "Optional user role",
                        },
                    },
                },
                LoginRequest: {
                    type: "object",
                    required: ["username", "password"],
                    properties: {
                        username: {
                            type: "string",
                            example: "johndoe",
                            description: "Username or email",
                        },
                        password: {
                            type: "string",
                            format: "password",
                            example: "securePassword123",
                            description: "User password",
                        },
                    },
                },
                AuthResponse: {
                    type: "object",
                    properties: {
                        user: {
                            $ref: "#/components/schemas/User",
                        },
                        accessToken: {
                            type: "string",
                            example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                            description:
                                "JWT access token for API authentication",
                        },
                        refreshToken: {
                            type: "string",
                            example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                            description:
                                "JWT refresh token for obtaining new access tokens",
                        },
                    },
                },
                TokenRefreshRequest: {
                    type: "object",
                    required: ["refreshToken"],
                    properties: {
                        refreshToken: {
                            type: "string",
                            example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                            description: "Valid refresh token",
                        },
                    },
                },
                TokenRefreshResponse: {
                    type: "object",
                    properties: {
                        accessToken: {
                            type: "string",
                            example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                            description: "New JWT access token",
                        },
                        refreshToken: {
                            type: "string",
                            example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                            description: "New JWT refresh token",
                        },
                    },
                },
                LogoutRequest: {
                    type: "object",
                    required: ["refreshToken"],
                    properties: {
                        refreshToken: {
                            type: "string",
                            example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                            description: "Refresh token to invalidate",
                        },
                    },
                },
                Error: {
                    type: "object",
                    properties: {
                        success: {
                            type: "boolean",
                            example: false,
                            description:
                                "Indicates if the request was successful",
                        },
                        message: {
                            type: "string",
                            example: "Invalid credentials",
                            description: "Human-readable error message",
                        },
                        error: {
                            type: "string",
                            example: "AUTH_ERROR",
                            description: "Machine-readable error code",
                        },
                    },
                },
                SuccessResponse: {
                    type: "object",
                    properties: {
                        success: {
                            type: "boolean",
                            example: true,
                            description:
                                "Indicates if the request was successful",
                        },
                        message: {
                            type: "string",
                            example: "Operation completed successfully",
                            description: "Success message",
                        },
                        data: {
                            type: "object",
                            description: "Response data payload",
                        },
                    },
                },
            },
            responses: {
                UnauthorizedError: {
                    description: "Access token is missing or invalid",
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Error",
                            },
                            example: {
                                success: false,
                                message: "Access token required",
                                error: "UNAUTHORIZED",
                            },
                        },
                    },
                },
                ForbiddenError: {
                    description:
                        "User doesn't have permission to access this resource",
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Error",
                            },
                            example: {
                                success: false,
                                message: "Insufficient permissions",
                                error: "FORBIDDEN",
                            },
                        },
                    },
                },
                ValidationError: {
                    description: "Request validation failed",
                    content: {
                        "application/json": {
                            schema: {
                                $ref: "#/components/schemas/Error",
                            },
                            example: {
                                success: false,
                                message: "Validation failed",
                                error: "VALIDATION_ERROR",
                            },
                        },
                    },
                },
            },
        },
        tags: [
            {
                name: "Authentication",
                description: "User registration, login, and token management",
            }
        ],
        externalDocs: {
            description: "API Documentation",
            url: "https://github.com/your-username/jwt-auth-api",
        },
    },
    apis: ["./src/routes/*.js"],
};

export default swaggerJsdoc(options);
