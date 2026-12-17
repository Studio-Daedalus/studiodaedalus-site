# AGENTS.md: Studio Daedalus website

This is a static site. No framework, no bundler, no back end. Keep it that way unless Chris asks otherwise.

- The design brief is Chris's "Studio Daedalus site: build and launch brief" (Claude Doc). The homepage is a mood piece: the only exit is Knock (support@studiodaedalus.co.uk, an alias of Chris's inbox). Stir and Docket were removed at Chris's request (17 Dec 2026). Don't add sections, product cards, pricing, testimonials or sign-up forms.
- Two blues by Chris's choice: Cobalt for the panel and star window, Sea for the logo.
- Colours and fonts come only from `styles/tokens.css`. Wax (#F6C343) appears only as the plumb line in the logo on dark grounds.
- The mark is the approved plumb-line "refined barrel" (concept 2e). Don't put it on the cursor, animate it swinging, or use the old labyrinth, wing or statue imagery.
- No flashing or beat-driven motion. Respect `prefers-reduced-motion` (one still frame, no wipes) and pause canvases when the tab is hidden.
- Use relative paths everywhere except `404.html`.
- Check every change at 1440, 1280, 1024, 768 and 390 px wide. Desktop (over 900 px) must fit one screen with no scrolling; under 900 px the panel stacks above the field.
