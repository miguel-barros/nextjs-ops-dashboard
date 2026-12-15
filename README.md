# ops dashboard (next.js)

I built this to keep, in one place I can actually re-read later, how I put screens together with Next these days. It's not a client system. The numbers are made up, the point is to show the structure working.

The home page is a Server Component, so it already arrives with the data rendered. On the client side, the panel uses React Query to fetch `/api/metrics` and handle caching and refetching, so I don't have to write that control flow by hand. The route itself is a plain App Router Route Handler returning mock JSON. Having both paths looks duplicated, but that was on purpose: day to day I end up mixing the two, and I wanted both patterns sitting side by side.

In short, what's here: Next.js with the App Router, TypeScript, Tailwind, React Query, and a card component I reuse across the indicators. The `StatCard` test uses Jest with React Testing Library, more to make sure the component renders what it receives than to chase coverage numbers.

## Running it

```bash
npm install
npm run dev
```

It opens at http://localhost:3000. To run the test: `npm test`.

## What I still want to change

- Swap the mock for a real data source behind the route (the interface is already ready for it)
- A date-range filter, which so far only exists in my head
- A decent error state in the panel. Right now, if the route fails, the screen is pretty bare

The decisions I made along the way are in [docs/decisions.md](docs/decisions.md).
