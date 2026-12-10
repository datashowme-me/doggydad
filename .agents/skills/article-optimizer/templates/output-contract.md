# Structured deliverables v2

Use this bundle when the user requests a formal before/after evaluation or structured export. For ordinary edits and review-only requests, use the requested output format. Store separate review bundles outside the DoggyDad content collection.

## optimized.md
Full article, no editorial notes embedded. Preserve source language. If overall FAIL, clearly label draft not publication-ready outside article. Omit this file for BLOCKED balanced/deep; do not overwrite an existing artifact (use fresh output folder).
## review.md
Mode, genre, audience/platform, scope and assumptions; reader context; content sufficiency and missing material; original diagnosis with source anchors; originality classification; adversarial review and logical relation checks; change log and bidirectional claim ledger; voice preservation; gate evidence, scores and limitations. For BLOCKED, provide targeted questions and safe alternatives instead of a rewritten draft. Distinguish source fidelity from external verification.
## evaluation.json
Fields: version ("2.0"), mode (formatting/balanced/deep), genre (nonempty string), content_status (PASS/LIMITED/BLOCKED), status (PASS/FAIL/BLOCKED), dimensions (array), before_total and after_total (number or null), gates (array), unresolved_issues (array of strings), external_fact_check_performed (boolean).
Each dimension: id, weight, before and after (integer 0–4 or both null), reason (nonempty anchored rationale). All seven IDs and exact mode weights from evaluation-rubric.md; zero-weight dimensions null. Each gate: id G1–G11 exactly once, status PASS/FAIL/NA, reason. BLOCKED without revision: dimensions=[], both totals=null; revision-only gates NA with explanation, G11 FAIL, unresolved_issues nonempty. Formatting with blocked content must produce FAIL and G11 FAIL. PASS requires no failed gates, no unresolved material issues, and nonblocked content. LIMITED may pass only for a faithful narrower scope and no unresolved material issues. Record nonmaterial limitations in review.md.
## visual-plan.md (optional)
Purpose, placement anchor, type, source data/asset, caption, alt text, attribution, caveats and status (existing/proposed/generated). Do not imply a proposal is a finished visual.
