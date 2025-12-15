# Crypto Checkout UI

A modern, responsive crypto checkout widget built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**. This project demonstrates a clean, component-driven approach to implementing a pixel-perfect payment interface based on the provided Figma design.

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm/yarn

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Chinweike99/crypto-checkout-ui.git
    cd crypto-checkout-ui
    ```

2.  **Install dependencies:**
    ```bash
    pnpm install
    # or
    npm install
    ```

3.  **Run the development server:**
    ```bash
    pnpm dev
    # or
    npm run dev
    ```

4.  **Open the app:**
    Visit `http://localhost:3000` in your browser.

## Tech Stack

-   **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
-   **Language:** [TypeScript](https://www.typescriptlang.org/)
-   **Styling:** [Tailwind CSS](https://tailwindcss.com/) + `clsx` / `tailwind-merge` for utility management.
-   **Forms:** [React Hook Form](https://react-hook-form.com/) for state management.
-   **Icons:** [Lucide React](https://lucide.dev/) + Custom Asset Icons.
-   **Font:** [Outfit](https://fonts.google.com/specimen/Outfit) (via `next/font/google`).

## Design Decisions & Features

-   **Component Component Architecture:** The UI is broken down into reusable atoms (`Button`, `Input`, `Card`) and complex molecules (`SearchableSelect`, `CryptoForm`).
-   **Responsive Design:**
    -   The layout caters to mobile devices with adjusted padding and font sizes.
    -   Dropdowns are width-constrained and positioned intelligently to prevent overflow on small screens.
-   **Visual Fidelity:**
    -   Implemented a soft, modern aesthetic (`#2C2C2C` background, white card).
    -   Custom shadows and border treatments to match the provided Figma design specs (Radius: 30px, Width: 640px).
    -   "Pill" variant for currency selectors for a sleek look.
-   **State Management:**
    -   Form inputs are fully controlled via `react-hook-form`.
    -   Currency selection toggles between "Crypto" and "Fiat" contexts.
    -   *Note: Backend integration is mocked. Currency conversion logic is currently disabled to maintain static 1:1 values as requested.*

## Assessment Requirements Met

-   **Tech Stack:** React/Next.js + TypeScript.
-   **Responsiveness:** Validated on Desktop & Mobile views.
-   **Component Structure:** Clean separation of concerns (`/components/ui` vs `/components/feature`).
output on submit.
-   **Styling:** Detail-oriented implementation (Fonts, Colors `#013941`, spacing).

## Project Structure

```
├── app/
│   ├── globals.css      # Global styles and Tailwind directives
│   ├── layout.tsx       # Root layout with Font configuration
│   └── page.tsx         # Main entry point rendering CryptoForm
├── components/
│   ├── feature/
│   │   └── crypto-form.tsx  # Main form container and logic
│   └── ui/
│       ├── button.tsx       # Reusable Button component
│       ├── card.tsx         # Layout container
│       ├── input.tsx        # Styled input field
│       ├── searchable-select.tsx # Custom dropdown with search
│       └── tabs.tsx         # Navigation tabs
├── public/
│   └── images/          # Currency flags and icons
└── tailwind.config.ts   # Tailwind configuration
```

## Future Improvements

-   **Backend Integration:** Connect to a real crypto payment gateway API.
-   **Live Rates:** Fetch real-time exchange rates for ETH/USD conversions.
-   **Wallet Connection:** Integrate wagmi/viem for actual wallet connection and transaction signing.

---
