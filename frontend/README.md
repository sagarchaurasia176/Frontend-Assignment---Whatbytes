# WhatBytes Frontend Assignment

An e-commerce product listing app built with Next.js, as part of the WhatBytes frontend assignment.

**Live Demo:** <your-vercel-url>

## Pages

- `/` - Product listing with search, category filter and price slider
- `/product/[id]` - Product detail page with quantity selector
- `/cart` - Cart page with quantity controls, remove item and price summary

## Features

- Filter by category, price range and search text
- Filters are stored in the URL (e.g. `/?category=electronics&price=0-500&search=phone`), so links can be shared
- Cart state managed with Redux Toolkit and saved in localStorage
- Responsive grid: 3 columns on desktop, 2 on tablet, 1 on mobile
- "No products found" message for empty results
- Toast notifications for cart actions

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Redux Toolkit
- Axios and FakeStore API
- lucide-react and React Hot Toast

## Getting Started

```bash
git clone <your-repo-url>
cd <your-repo-folder>
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Author

Sagar Chaurasia
[GitHub](https://github.com/sagarchaurasia176) | [Portfolio](https://sagar.dev-saga.in/)