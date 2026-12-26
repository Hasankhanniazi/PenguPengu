# PenguPengu Search — Frontend Design Brief

## Objective

Create the first polished homepage for PenguPengu Search. The homepage is the first development priority. Crawler, storage, indexing, and search ranking are explicitly out of scope for this design milestone.

## Design direction

Take inspiration from the simplicity and familiarity of Google Search's layout, without copying Google's logo, branding, exact visual identity, or colours.

The result should feel friendly but professional, calm, welcoming, memorable, simple, fast, lightweight, accessible, and responsive.

## Main scene: ocean, island, and penguins

The central visual concept is a peaceful ocean with a small piece of land or island and a group of penguins.

Possible scene details:
- Calm blue ocean and gentle waves.
- A small green island or shoreline.
- Several original penguin characters in different poses.
- A few restrained details such as rocks, plants, or clouds.

The search bar must remain the main focus. Artwork should frame and support the search experience rather than make the interface busy. The penguins must be original illustrations, not copies or close imitations of existing mascots or characters.

## Initial colour palette

| Name | Hex |
|---|---|
| Penguin Navy | #183C4B |
| Snow White | #FFFFFF |
| Ice Blue | #DCEEF2 |
| Penguin Orange | #F39A42 |
| Deep Slate | #344650 |

This is a starting palette and can be refined after seeing the first design.

## Homepage elements

- PenguPengu logo and name.
- A prominent search input.
- Search action.
- Clear-search control.
- Optional links such as About, Privacy, and Settings.
- Short tagline: **Search with curiosity.**
- Simple footer.

## Behaviour for the prototype

- Users can type a query.
- Enter and the Search button submit the query.
- Since the index does not exist yet, show an honest placeholder state or a temporary results screen.
- Include keyboard accessibility, visible focus states, and usable touch targets.
- Use subtle transitions only where they improve usability.
- Do not imply that placeholder results come from a live search engine.

## Technical constraints

- Inspect the repository and existing framework before editing.
- Work in the existing PenguPengu repository; do not create another repository.
- Preserve existing working files.
- Use the current stack if one has already been chosen.
- Avoid paid APIs, trackers, analytics, and unnecessary dependencies.
- Test small Android/mobile layouts as well as desktop.
- Keep components and styles maintainable so the visual design can evolve.

## Review checklist

- [ ] Search field is immediately obvious.
- [ ] Ocean/island/penguin scene supports rather than competes with search.
- [ ] Mascot and illustrations are original.
- [ ] Layout works on narrow mobile screens.
- [ ] Keyboard and touch interactions work.
- [ ] Placeholder search behaviour is clearly labelled.
- [ ] No paid services or external search API have been added.
