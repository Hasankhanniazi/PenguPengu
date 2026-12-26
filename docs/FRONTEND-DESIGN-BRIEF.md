# PenguPengu Search — Frontend Design Brief

## Objective

Create the first polished homepage for PenguPengu Search. The homepage is the first development priority. Crawler, storage, indexing, and search ranking are explicitly out of scope for this design milestone.

## Design direction

Take inspiration from the simplicity and familiarity of Google Search's layout, without copying Google's logo, branding, exact visual identity, or colours.

The result should feel friendly but professional, calm, welcoming, memorable, simple, fast, lightweight, accessible, and responsive.

## Brand identity

The brand uses two separate visual assets:

- **PenguPengu wordmark:** the homepage title is the wordmark alone. Do not place the penguin mascot, an emoji, or another icon beside it.
- **Penguin mark:** a separate mascot/favicon asset for browser tabs and appropriate brand uses. It is not displayed beside the homepage title.

### Approved logo refinement direction

The current Gemini-created assets are the starting point. Preserve their recognisable character rather than replacing them with unrelated designs.

**Penguin mark**
- Preserve the existing penguin's overall silhouette, side-facing pose, navy body, white belly, and orange beak/chest accents.
- Simplify the circular rings into a restrained ocean-inspired detail. Use fewer, cleaner shapes and less visual weight so the penguin remains the unmistakable focus.
- Avoid a complicated multi-ring badge, heavy gradients, textured backgrounds, and tiny details that disappear at favicon size.
- Prepare a clean transparent-background master suitable for small-size exports.

**Wordmark**
- Preserve the existing lowercase lettering personality, rounded forms, proportions, and friendly feel.
- Clean the presentation rather than redesigning the lettering: remove the photographic/textured background, dimensional appearance, glow, and heavy shadow.
- Use a flat, crisp treatment with strong legibility at homepage-header size.
- Keep the wordmark as text only, with no mascot or extra symbol attached.

**Asset quality and delivery**
- Prefer editable vector masters (SVG) for the wordmark and simplified mascot where practical.
- Export appropriately sized, optimised PNG assets for browser use.
- Check the mascot at 16×16, 32×32, and larger touch-icon sizes; it must remain recognisable at small sizes.
- Keep the original Gemini-generated PNGs unchanged as source/reference files until replacement assets have been reviewed and approved.
- Do not claim guaranteed originality or trademark clearance; conduct similarity and trademark checks before commercial launch.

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

- PenguPengu wordmark only (no mascot beside it).
- A prominent search input.
- Search action.
- Clear-search control.
- Optional links such as About, Privacy, and Settings.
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
- [ ] Logo assets have clean backgrounds and remain legible at small sizes.
- [ ] Wordmark and mascot remain separate assets.
- [ ] Layout works on narrow mobile screens.
- [ ] Keyboard and touch interactions work.
- [ ] Placeholder search behaviour is clearly labelled.
- [ ] No paid services or external search API have been added.
