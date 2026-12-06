# Shared assets

Reusable assets that belong to the studio, not to a client. Client material never goes here: it stays in its project, with design exports in `projects/<slug>/06-design/exports/` and shipped files in `projects/<slug>/site/public/`.

## What goes where

| Folder | Holds | Does not hold |
| :- | :- | :- |
| `brand/` | The studio's own marks and document styling (report covers, scorecard styling) | Client logos |
| `fonts/` | Font families whose licence allows reuse across projects, each with its licence file beside it | A font bought for one client. That lives in the client's project |
| `icons/` | Icon sets cleared for reuse, as SVG | Lucide: it is installed per project from npm, not copied here |
| `illustrations/` | Illustration systems and parts made by the studio | Illustrations seen on a reference site |
| `images/` | Placeholders and test images for wireframes and QA fixtures | Stock photography without its licence record |
| `motion/` | Reusable motion pieces made by the studio: easing sets, small animation files | Files exported from a client project |

## Rules

- **Every file has a licence record.** Add a row to the register below before the file is used anywhere. No row, no use.
- **Nothing is lifted.** Fonts, photographs, illustrations and icons seen on another website are someone's licensed property (`.claude/rules/references-and-originality.md`). Find the licence or choose something else.
- **Paying needs the owner.** Paid fonts, stock licences and paid image generation are purchases: ask first (`.claude/rules/safety-and-approvals.md`).
- **Generated images are labelled.** Record the tool and the date, and follow the imagery direction of the project that uses them.
- **Production formats.** Fonts as WOFF2. Vector art as optimised SVG. Photographs as the largest clean source; the project produces the web formats and sizes.
- The Visual Designer owns the image, icon and font files of a project. This folder is curated by the Creative Director.

## Licence register

| File or family | Folder | Source | Licence | Obtained | Approved by | Notes |
| :- | :- | :- | :- | :- | :- | :- |
| (none yet) | | | | | | |
