# Hermes Frontend

E-commerce storefront built with Next.js 16, React 19, and Tailwind CSS. Connects to a Spring Boot backend REST API.
The backend for this frontend project is available at: https://github.com/Enelrith/hermes

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **HTTP Client:** Axios (with JWT interceptors)
- **Icons:** Font Awesome

## Prerequisites

- Node.js 18+
- npm
- A running instance of the Hermes backend

## Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/Enelrith/hermes-frontend.git
   cd hermes-frontend
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Fill in the values in `.env.local` (see [Environment Variables](#environment-variables)).

4. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

| Variable                   | Description                                                        |
| -------------------------- | ------------------------------------------------------------------ |
| `NEXT_PUBLIC_BACKEND_URL`  | Base URL of the Spring Boot backend (e.g. `http://localhost:8080`) |
| `NEXT_PUBLIC_FRONTEND_URL` | Base URL of this frontend (e.g. `http://localhost:3000`)           |
| `NEXT_PUBLIC_SHIPPING_FEE` | Default shipping fee displayed to users                            |

## Project Structure

```
hermes-frontend/
├── app/                    # App Router pages and layouts
│   ├── actions/            # Server actions (login, logout, register)
│   ├── types/              # Shared TypeScript interfaces
│   ├── layout.tsx          # Root layout with Navbar
│   └── page.tsx            # Home page (product listing)
├── components/             # Reusable UI components
├── lib/
│   ├── axios.ts            # Axios instance with JWT auth + refresh interceptors
│   └── utils.ts            # Helper functions (URL builders)
└── public/                 # Static assets
```

## Routes

| Route                    | Description                                   | Auth Required |
| ------------------------ | --------------------------------------------- | ------------- |
| `/`                      | Product listing with search and price filters | No            |
| `/login`                 | Login form                                    | No            |
| `/register`              | Registration form                             | No            |
| `/cart`                  | Shopping cart with order placement            | Yes           |
| `/orders`                | Order history                                 | Yes           |
| `/products/[id]/summary` | Product detail page with add-to-cart          | Yes           |

## Subject to Change

- **Hardcoded delivery address** — `app/cart/page.tsx` currently uses a hardcoded fictional address (`createAddress()`). This was done for testing purposes and will change.
- **`localStorage` for auth** — tokens are stored in `localStorage`. Will change to http-only cookies.

## Available Scripts

| Script          | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Build for production     |
| `npm run start` | Start production server  |
| `npm run lint`  | Run ESLint               |

## Authentication

Authentication is handled via JWT tokens stored in `localStorage`. The Axios instance in `lib/axios.ts` automatically:

- Attaches the `Authorization: Bearer <token>` header to every request
- Refreshes the access token on `403` responses using the stored refresh token
- Redirects to `/login` if the refresh attempt fails
