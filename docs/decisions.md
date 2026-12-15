# Decision notes

**Server Component for the page, React Query for the panel.** I could have done everything one way, but in real projects I use both: the initial read happens on the server, and anything that needs to update without a reload stays on the client. Leaving both here helps me compare them when I come back to the code.

**Mock behind the route, not in the component.** If the fake data were scattered across the components, swapping it for a real API later would mean hunting strings all over the project. With the route in the middle, the swap happens in one place. The cost is one extra file to maintain, which is fine.

**Tailwind without a component library.** For a dashboard this size, building the card by hand was faster than learning a library's API. If it grows, then bringing one in starts to make sense.

**Tests only on StatCard.** I'm not going to pretend I tested everything. The card is the reused piece, so that's where a bug would repeat in several places. The rest I checked by running it.
