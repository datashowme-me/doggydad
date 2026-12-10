# Fact preservation and hard gates

## Baseline ledger
For each material assertion capture ID, exact source anchor, proposition, type (fact / inference / opinion / hypothesis), qualifiers, numbers with units and dates, evidence link and any associated counterexample. Record direct quotes, code, equations, captions, and protected text separately. A fact label denotes how the source presents it, not external verification. Preserve attribution and distinguish source assertions from verified facts.

## Hard gates
| ID | Requirement | Failure example |
|---|---|---|
| G1 | No unsupported new factual claims, figures, quotes, citations or experiences | adding invented revenue or a dramatic failure |
| G2 | Preserve material claims and author stance | replacing a tentative thesis with a definitive conclusion |
| G3 | Preserve numerical values, units, dates, denominators and scope | changing percentage points to percent |
| G4 | Preserve caveats, risks, counterexamples, uncertainty and evidence proximity | moving risk into an obscure footnote |
| G5 | Preserve attribution, citation targets and quotation accuracy | attaching a citation to a different proposition |
| G6 | No causal inflation, false dilemma or misleading framing | turning observational association into causality |
| G7 | Preserve technical semantics: code, formula, definitions and procedure order | reordering dependent commands |
| G8 | Respect selected mode and explicit constraints; no unapproved deletion or source overwrite | rewriting in formatting-only mode |
| G9 | Visual integrity: actual data only for factual charts; label schematic/simulated visuals; preserve accessible context | fabricating chart points |
| G10 | Do not manufacture author originality, voice, stance or reader evidence | invented personal anecdote or forced conviction |
| G11 | Content sufficient for delivered scope; no unresolved essential evidence gap | polished unsupported thesis presented as ready |

Use PASS, FAIL, or NA (with reason). Missing evidence needed to establish preservation is FAIL, not PASS. For each gate include source/revision anchor or scope and rationale. External fact checking is a separate task: not performed by default. If errors are suspected, flag them in review; do not silently repair them.

## Bidirectional audit
Source → revision: check all material items for retention and unchanged meaning. Revision → source: map all new or transformed claims to supporting source anchors; flag unsupported content. A rhetorical question may be new but must not smuggle in unsupported premises. Consolidate duplicates only if no distinct qualifier or evidence is lost. Preserve protected spans verbatim.
