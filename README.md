# LinkOrg VoIP Platform

VoIP platform . Built with Next.js 14 and integrating with ProVu's telecom infrastructure for real-time VoIP provisioning and management.

### Tech Stack

This project implements a comprehensive telecom platform with modern web technologies and enterprise integrations.

**Core Technologies**

- **[Next.js 14](https://nextjs.org/)**: React framework with App Router, Server Actions, and SSR optimization.
- **[React 18](https://reactjs.org/)**: With Suspense boundaries and concurrent features for real-time updates.
- **[TypeScript](https://www.typescriptlang.org/)**: Strict type safety with generated database types and API contracts.

**Database & ORM**

- **[Supabase](https://supabase.com/)**: PostgreSQL with real-time subscriptions, Row Level Security (RLS), and authentication.
- **[Drizzle ORM](https://orm.drizzle.team/)**: Type-safe database operations with generated schemas and migrations.
- **[PostgreSQL](https://www.postgresql.org/)**: ACID-compliant database with JSON columns for complex data structures.

**State Management & Caching**

- **[TanStack Query](https://tanstack.com/query/latest)**: Server state management with sophisticated caching strategies (2hr-48hr TTL).
- **[Zustand](https://github.com/pmndrs/zustand)**: Global client state with persistence and hydration.

**UI Framework**

- **[Tailwind CSS](https://tailwindcss.com/)**: Utility-first styling with design tokens and responsive design.
- **[shadcn/ui](https://ui.shadcn.com/)**: Component library with Radix UI primitives and accessibility features.
- **[Framer Motion](https://www.framer.com/motion/)**: Motion graphics for interactive UI elements and page transitions.
- **[Lucide React](https://lucide.dev/)**: Consistent icon system throughout the platform.

**Form Management**

- **[React Hook Form](https://react-hook-form.com/)**: Performant forms with real-time validation and error handling.
- **[Zod](https://zod.dev/)**: Runtime type validation with TypeScript integration.

**Payment Infrastructure**

- **[Stripe](https://stripe.com/)**: Payment processing with webhooks, subscriptions, and refund management.

**Communication Services**

- **[Microsoft Graph](https://developer.microsoft.com/en-us/graph)**: Enterprise email delivery with OAuth2 authentication and token caching.
- **[React Email](https://react.email/)**: Templated email system with responsive HTML generation.
- **[ProVu API](https://secure.provu.co.uk/)**: VoIP provisioning, number allocation, and telecom service management.

**Development Infrastructure**

- **[Drizzle Kit](https://orm.drizzle.team/kit-docs/overview)**: Database schema migrations and type generation.
- **[Supabase CLI](https://supabase.com/docs/guides/cli)**: Local development and deployment management.

## App Router Conventions

- Route groups are organized with parentheses: `(Auth)`, `(Payment)`, `(Website)`
- Dynamic routes use square brackets: `[transaction_id]`
- API routes are in the `api/` directory
- Middleware handles authentication and redirects

### Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

**Prerequisites**

Before you begin, ensure you have the following installed on your system:

- [Node.js](https://nodejs.org/) (v18.x or later recommended)
- [npm](https://www.npmjs.com/) (v8.x or later recommended)
- [Supabase CLI](https://supabase.com/docs/guides/cli) (for local development)

**Installation Instructions**

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/linkorg-voip.git
    cd linkorg-voip
    ```

2.  **Install dependencies:**
    Use `npm` to install the project dependencies.
    ```bash
    npm install
    ```

**Environment Setup**

The project requires certain environment variables to be set up to run correctly.

1.  Create a `.env.local` file in the root of your project directory.

2.  Add the following environment variables to your `.env.local` file. Please replace the placeholder values with your actual configuration details.

    ```dotenv
    # Supabase Configuration
    NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
    SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

    # Stripe Configuration
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxx
    STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxxxxxxxxxxx
    STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxxxxxxxxxxxxxxx

    # Microsoft Graph (Email Services)
    OAUTH_CLIENT_ID=your_microsoft_client_id
    OAUTH_CLIENT_SECRET=your_microsoft_client_secret
    OAUTH_TENANT_ID=your_microsoft_tenant_id

    # ProVu Telecom API (VoIP Services)
    PROVU_API_USERNAME=your_provu_username
    PROVU_API_PASSWORD=your_provu_password

    # Database Configuration
    DATABASE_URL=your_postgresql_connection_string

    # Application Configuration
    NEXT_PUBLIC_APP_URL=http://localhost:3000
    ```

    > **Note:** The `.env.local` file should not be committed to version control.

**Database Setup**

1.  **Generate database types:**

    ```bash
    npm run generate:types
    ```

2.  **Run database migrations:**
    ```bash
    npx drizzle-kit migrate
    ```

**Running the Application**

Once the installation and environment setup are complete, you can start the development server:

```bash
npm run dev
```

This will start the application with Turbo mode enabled, typically on `http://localhost:3000`.

### Project Structure

This project follows Next.js App Router architecture with feature-based organization designed to be scalable and maintainable. Below is an overview of the key directories and files, along with architectural notes.

#### File/Folder Overview

- `src/app/`: Main application directory using Next.js App Router.

  - `(Auth)/`: Authentication-related pages and routes.
    - `auth/`: Supabase auth callbacks and error handling.
  - `(Payment)/`: Payment processing and transaction management.
    - `transactions/`: Individual transaction pages with payment flows.
  - `(Website)/`: Public-facing website pages.
    - `about/`, `contact/`, `packages/`, `store/`: Marketing and sales pages.
  - `api/`: API routes for server-side functionality.
    - `create-payment-intent/`: Stripe payment processing.
    - `submit-order/`: Order processing logic.
    - `emails/`: Email sending endpoints.
    - `crons/`: Scheduled tasks including weekly ProVu product synchronization.
  - `layout.tsx`: Root layout with font configuration and providers.
  - `globals.css`: Global styles and CSS variables.

- `src/components/`: Reusable React components organized by feature.

  - `ui/`: Base UI components from shadcn/ui and custom components.
  - `dialogs/`: Modal and dialog components for user interactions.
  - `navigation/`: Website navigation components.
  - `page-sections/`: Feature-specific page sections.
    - `landing/`: Homepage sections (hero, features, pricing).
    - `checkout/`: Payment flow components.
    - `store/`: E-commerce related components.
  - `sheets/`: Sliding panel components (cart, wishlist).
  - `layouts/`: Layout wrapper components.
  - `email-templates/`: React Email templates.

- `src/hooks/`: Custom React hooks for state management and side effects.

  - `use-user.tsx`: User authentication and profile management.
  - `use-payment.tsx`: Payment processing logic.
  - `use-products.tsx`: Product and package management.
  - `use-wishlist.tsx`: User wishlist functionality.

- `src/services/`: External service integrations and data access.

  - `db/`: Database configuration and schema definitions.
    - `schema/`: Drizzle ORM schema files.
    - `supabase/`: Supabase client configurations.
  - `ms-graph/`: Microsoft Graph integration for email services.

- `src/actions/`: Server actions for form handling and data mutations.

  - `auth.actions.ts`: Authentication-related server actions.
  - `payment.actions.ts`: Payment processing actions.
  - `user.actions.ts`: User management actions.

- `src/types/`: TypeScript type definitions and interfaces.

#### Architecture Notes

- **Server Actions Pattern**: Utilizes Next.js Server Actions for secure server-side data mutations with automatic error handling and type safety.

- **Multi-Schema Database**: Complex relational schema with junction tables for cart/wishlist items and transaction management with delivery tracking.

- **External API Integration**: Deep integration with ProVu's XML-based telecom API for VoIP service provisioning and order fulfillment.

- **Sophisticated Caching Strategy**: Multi-tier caching with TanStack Query using different TTL values (2hr-48hr) based on data volatility.

- **Row Level Security**: Supabase RLS policies for user-based access control with JWT-based authentication.

- **Real-time State Management**: Auth state subscribers pattern with automatic session management and route protection.

- **Modular Component Architecture**:
  - **Database Layer**: Drizzle ORM with generated types and schema management
  - **Business Logic**: Server Actions with comprehensive error handling
  - **State Management**: Custom hooks bridging server actions with TanStack Query
  - **UI Layer**: shadcn/ui components with strict styling conventions

#### Data Flow with Examples

The application follows a modern React data flow pattern combining server and client state management. Here's how data flows through the system using the VoIP package purchasing process as an example.

**Server State Flow (Package Purchase):**

1.  **UI Component** (e.g., `PackagesPage`): User browses available VoIP packages.
2.  **Custom Hook** (e.g., `useProducts`): Fetches packages using TanStack Query.
3.  **Server Action** (e.g., `getProducts`): Retrieves data from Supabase database.
4.  **Database**: Returns package information with pricing and features.

**Payment Processing Flow:**

1.  **Checkout Component**: User initiates purchase of a VoIP package.
2.  **Payment Hook** (`usePayment`): Manages payment state and Stripe integration.
3.  **Stripe Service**: Creates payment intent and processes transaction.
4.  **Server Action** (`submitOrder`): Saves order details to database.
5.  **Email Service**: Sends confirmation via Microsoft Graph integration.

**Database Schema Implementation:**

The application uses a sophisticated relational schema with proper foreign keys and junction tables:

```typescript
// Complex transaction schema with JSON delivery addresses
export const transactions = pgTable("transactions", {
  id: uuid("id").primaryKey().defaultRandom(),
  intentId: text("intent_id").unique(),
  ownerId: uuid("owner_id").notNull(),
  amount: integer("amount").notNull(),
  deliveryAddress: jsonb("delivery_address").$type<{
    houseNumber: string;
    address: string;
    city: string;
    postCode: string;
  }>(),
  status: transactionStatus("payment_status").default("pending"),
  recieverFirstName: text("reciever_first_name"),
  recieverEmail: text("reciever_email"),
});

// Junction table for transaction items
export const transactionItems = pgTable("transaction_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  transactionId: uuid("transaction_id").references(() => transactions.id, {
    onDelete: "cascade",
  }),
  itemId: uuid("item_id")
    .references(() => products.id)
    .notNull(),
  quantity: integer("quantity").notNull().default(1),
  priceAtTime: integer("price_at_time").notNull(),
});
```

**Cart Management with Duplicate Prevention:**

Server actions implement business logic for cart state management:

```typescript
export const addProductToCart = async (
  product: typeof cartItems.$inferInsert,
) => {
  // Check if product already exists in cart
  const existingItem = await db
    .select()
    .from(cartItems)
    .where(
      and(
        eq(cartItems.productId, product.productId),
        eq(cartItems.ownerId, product.ownerId),
      ),
    );

  // Update quantity if exists, otherwise create new item
  if (existingItem.length > 0) {
    return await getSingle(
      db
        .update(cartItems)
        .set({ quantity: existingItem[0].quantity + product.quantity })
        .where(eq(cartItems.id, existingItem[0].id))
        .returning(),
    );
  }

  return await getSingle(db.insert(cartItems).values(product).returning());
};
```

**Multi-tier Caching Strategy:**

Different cache durations based on data volatility:

```typescript
// Sophisticated caching with different TTL values
const cache_6_hours = {
  staleTime: 1000 * 60 * 60 * 6,
  gcTime: 1000 * 60 * 60 * 6,
};

const cache_24_hours = {
  staleTime: 1000 * 60 * 60 * 24,
  gcTime: 1000 * 60 * 60 * 24,
};

// Applied strategically in hooks
const { data: userCart } = useQuery({
  queryKey: ["cart-items"],
  queryFn: () => getUserCartItems(user.id),
  ...cache_6_hours, // Short cache for dynamic cart data
  refetchOnReconnect: true,
});

const { data: addresses } = useQuery({
  queryKey: ["user-addresses", user?.id],
  queryFn: () => getAddressesAction(user?.id ?? ""),
  ...cache_24_hours, // Long cache for stable address data
});
```

**ProVu Telecom Integration:**

Real-world API integration for VoIP service provisioning:

```typescript
export async function POST(request: NextRequest) {
  const { transaction_id } = await request.json();

  const transaction = await getTransactionById(transaction_id);
  const transactionItems = await getTransactionsAndItemsById(transaction_id);

  const simpleOrder = simpleOrderCreator({
    order: {
      OrderRef: transaction_id,
      Name: `${transaction.recieverFirstName} ${transaction.recieverLastName}`,
      Address: `${transaction.deliveryAddress?.houseNumber} ${transaction.deliveryAddress?.address}`,
      PostCode: transaction.deliveryAddress?.postCode,
      lines: {
        line: transactionItems.items.map((item) => ({
          Item: item.product.item,
          Quantity: item.quantity.toString(),
        })),
      },
    },
  });

  // Real ProVu API integration
  const response = await axios.post(
    "https://secure.provu.co.uk/prosys/xml.php",
    simpleOrder,
    {
      headers: { "Content-Type": "application/xml" },
      auth: {
        username: process.env.PROVU_API_USERNAME,
        password: process.env.PROVU_API_PASSWORD,
      },
    },
  );
}
```

**Authentication with Subscriber Pattern:**

Real-time auth state management with automatic session handling:

```typescript
// Global subscriber pattern for auth state
const subscribers = new Set<
  (user: User | null, isAnonymous: boolean) => void
>();

// Subscribe to all auth events with automatic session management
supabase.auth.onAuthStateChange((event, session) => {
  if (session?.user) {
    subscribers.forEach((callback) =>
      callback(session.user, session.user.is_anonymous === true),
    );
  } else {
    subscribers.forEach((callback) => callback(null, true));
  }
});
```

This implementation demonstrates enterprise-grade patterns with real external API integrations, sophisticated caching strategies, and comprehensive error handling throughout the data flow.

### Coding Conventions

To maintain a clean, consistent, and readable codebase, we adhere to the following conventions. These are largely enforced by our tooling (ESLint and Prettier), but it's important for all contributors to be familiar with them.

**1. Naming Conventions**

- **Files and Directories**: Use `kebab-case` for all files and directories (e.g., `payment-method.tsx`, `page-sections`).
- **Components**: Use `PascalCase` for React components (e.g., `PaymentMethod`, `VoipPhonePicker`).
- **Hooks**: Custom hooks must be prefixed with `use` and written in `camelCase` (e.g., `usePayment`, `useProducts`).
- **Server Actions**: Use `camelCase` for action functions (e.g., `createPaymentIntent`, `submitOrder`).
- **Types and Interfaces**: Use `PascalCase` for type and interface definitions (e.g., `PackagePlan`, `TransactionStatus`).

**2. Component Structure**

- **Functional Components**: All components should be written as functional components using arrow functions.
- **Props**: Always destructure props at the top of the component. Define prop types using TypeScript interfaces.
- **Server Components**: Leverage Next.js server components for data fetching when possible.
- **Client Components**: Use `"use client"` directive only when necessary for interactivity.

**3. State Management**

- **Server State**: All server data must be managed through TanStack Query via custom hooks. Never use `useState` for server data.
- **Client State**: For component-specific UI state, use `useState` or `useReducer`.
- **Global State**: Use Zustand stores for global client state (user preferences, cart state, etc.).

**4. Database Operations**

- **Server Actions**: All database mutations must go through server actions.
- **Type Safety**: Use generated Supabase types for all database operations.
- **Error Handling**: Implement proper error handling and validation in all server actions.

### Authentication & Authorization

The application implements a comprehensive authentication system supporting multiple user types and secure session management through Supabase Auth.

**Authentication Flow:**

1.  **Sign Up/Sign In**: Users authenticate via email/password or OAuth providers.
2.  **Session Management**: Supabase handles JWT tokens and session persistence.
3.  **Route Protection**: Middleware ensures protected routes require authentication.
4.  **Role-based Access**: Different user roles have varying levels of access to features.

**Key Authentication Components:**

- **`middleware.ts`**: Handles route protection and redirects.
- **`src/hooks/use-user.tsx`**: Manages user state and authentication methods.
- **`src/actions/auth.actions.ts`**: Server-side authentication logic.
- **Sign-in Dialog**: Modal authentication component for seamless UX.

### Payment Processing

The platform integrates Stripe for secure payment processing with comprehensive transaction management.

**Payment Features:**

- **Multiple Payment Methods**: Credit cards, digital wallets, and bank transfers.
- **Subscription Management**: Recurring billing for VoIP service plans.
- **Transaction Tracking**: Complete audit trail for all payments.
- **Refund Processing**: Automated and manual refund capabilities.
- **Webhook Integration**: Real-time payment status updates.

**Payment Flow:**

1.  Package selection and cart management
2.  Checkout form with address and payment details
3.  Stripe payment intent creation
4.  Secure payment processing
5.  Order confirmation and email notifications
6.  Service activation

### Email System

Email functionality leverages Microsoft Graph OAuth2 with sophisticated token caching and React Email for template management.

**Email Implementation:**

- **OAuth2 Token Management**: Automatic token refresh with 1-minute safety buffer for API reliability.
- **React Email Templates**: Responsive HTML generation with transaction itemization and branding.
- **Microsoft Graph Integration**: Enterprise-grade email delivery with proper error handling.
- **Purchase Confirmation System**: Comprehensive order details with product images and delivery information.

**Token Caching Implementation:**

```typescript
let cachedToken: { token: string; expiresAt: number } | null = null;

export const getGraphToken = async (): Promise<string> => {
  // Check if we have a valid cached token
  if (cachedToken && Date.now() < cachedToken.expiresAt) {
    return cachedToken.token;
  }

  // Request new token with 1-minute safety buffer
  const response = await axios.post(
    `https://login.microsoftonline.com/${OAUTH_TENANT_ID}/oauth2/v2.0/token`,
    {
      grant_type: "client_credentials",
      client_id: OAUTH_CLIENT_ID,
      client_secret: OAUTH_CLIENT_SECRET,
      scope: "https://graph.microsoft.com/.default",
    },
  );

  cachedToken = {
    token: response.data.access_token,
    expiresAt: Date.now() + response.data.expires_in * 1000 - 60000,
  };

  return cachedToken.token;
};
```

### VoIP Service Management

The platform integrates with ProVu's telecommunications infrastructure for real-time VoIP provisioning and service management.

**ProVu Integration Features:**

- **Scheduled Product Sync**: Automated cron job runs every Sunday at midnight to synchronize product catalog.
- **Provider Filtering**: Focuses on specific telecom providers (Cisco, Yealink, Fanvil, Grandstream).
- **XML Order Processing**: Sophisticated order XML generation with customer details and delivery addresses.
- **Service Provisioning**: Direct integration with ProVu's telecom infrastructure for immediate service activation.
- **Transaction Tracking**: Complete audit trail from cart to service delivery.

**Automated Product Synchronization (Cron Job):**

The platform includes a scheduled cron job (`/api/crons/update-products`) that runs every Sunday at midnight to keep the product catalog synchronized with ProVu's latest pricing and availability:

```typescript
export async function GET() {
  const providers = ["cisco", "yealink", "fanvil", "grandstream"];

  try {
    // Fetch latest product data from ProVu API
    const response = await axios.get(
      "https://secure.provu.co.uk/prosys/price_list.php?LongDesc=yes&json=yes",
      {
        auth: {
          username: process.env.PROVU_API_USERNAME as string,
          password: process.env.PROVU_API_PASSWORD as string,
        },
      },
    );

    if (response.data?.items) {
      // Clear existing products for fresh sync
      await db.delete(products);

      // Filter by supported providers and transform to schema
      const availableProducts = Object.values(response.data.items)
        .filter(
          (item: unknown): item is ApiProduct =>
            typeof item === "object" &&
            item !== null &&
            "class" in item &&
            "image_url" in item &&
            providers.includes((item as ApiProduct).class),
        )
        .map(mapProductToSchema);

      // Insert updated product catalog
      await db.insert(products).values(availableProducts);

      return Response.json({ success: true, count: availableProducts.length });
    }
  } catch (error) {
    console.error("Error updating products:", error);
    return Response.json(
      { success: false, error: "Failed to update products" },
      { status: 500 },
    );
  }
}
```

**Cron Schedule Configuration:**

The cron job is configured to run weekly on Sundays at midnight, ensuring the product catalog stays current with ProVu's inventory and pricing updates. This automated synchronization maintains data accuracy while minimizing API calls to the external service.

**Schema-Driven Architecture:**

The database schema supports complex VoIP service management:

```typescript
export const products = pgTable("products", {
  id: uuid("id").primaryKey().defaultRandom(),
  item: varchar("item", { length: 255 }).unique(),
  webName: text("web_name"),
  class: text("class").notNull(),
  subclass: text("subclass"),
  retailPrice: decimal("retail_price", { precision: 10, scale: 2 }),
  priceEach: decimal("price_each", { precision: 10, scale: 2 }),
  inStock: boolean("in_stock").default(false),
  availability: text("availability"),
  features: text("features"),
  imageUrl: text("image_url").notNull(),
});
```

### Development Scripts

```bash
# Development server with Turbo mode
npm run dev

# Production build
npm run build

# Start production server
npm start

# Code linting
npm run lint

# Generate Supabase types
npm run generate:types

# Database migrations
npx drizzle-kit generate
npx drizzle-kit migrate
```
