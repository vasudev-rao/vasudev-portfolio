# Blog archive integration

- Imported all 22 full Markdown article bodies from the supplied `vasudev-portfolio-main.zip` source project.
- Preserved existing themed portfolio routes, blog listing, search, category/tag filters, article metadata and related-article navigation.
- Migrated article bodies into `content/blog/<slug>.md`, matching the target site's existing `marked` renderer.
- Set all 22 `bodyIsSummary` metadata flags to false.
- Removed the summary notice and outbound "read full article" CTA from individual article pages so the content is read on this site.
- Added responsive image/code/link refinements to `.prose`.

Source archive and destination archive use the same 22 slugs, so no article was dropped or renamed.
