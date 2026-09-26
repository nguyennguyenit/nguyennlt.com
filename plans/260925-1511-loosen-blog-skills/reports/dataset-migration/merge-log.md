# Merge log — 531 raw fragments → consolidated rule set

- raw entries: 531
- merged.json entries: 243 (non-guide 160, guide 83)
- merged away: 332
- deleted: 12
- retiered to guide: 6
- kept unchanged: 110
- kept with extended text: 71

## Packet budgets (`packetForStage`, guide excluded)

- non-guide total: 160 (cap 200)
| stage | non-guide entries | budget |
| --- | --- | --- |
| draft | 54 | 55 |
| outline | 19 | 30 |
| audit | 83 | 90 |
| visuals | 38 | 45 |
| publish | 21 | 30 |
| research | 16 | 25 |
| brief | 18 | 20 |
| links | 9 | 20 |
| learn | 13 | 15 |

## Raw id → outcome

| raw id | fragment | outcome |
| --- | --- | --- |
| `audit-severity-judge-by-reader-impact` | audit | kept |
| `audit-severity-blocker-definition` | audit | kept |
| `audit-severity-major-definition` | audit | kept |
| `audit-severity-minor-definition` | audit | kept, text extended |
| `audit-default-deviation-with-reason-passes` | audit | merged into `deviate-from-defaults-with-stated-reason` |
| `audit-repeated-minor-cumulative` | audit | merged into `audit-severity-minor-definition` (guide) |
| `audit-punctuation-never-blocks` | audit | merged into `lint-finding-severity` |
| `audit-verdict-pass` | audit | kept |
| `audit-verdict-revise` | audit | kept |
| `audit-verdict-block` | audit | kept |
| `audit-no-numeric-quality-score` | audit | kept, text extended |
| `audit-no-promise-ranking-or-ai-citations` | audit | merged into `no-ai-visibility-promises-or-artifacts` |
| `audit-no-required-quotas` | audit | merged into `no-vanity-pass-conditions` |
| `audit-title-caps-are-project-limits` | audit | merged into `title-and-meta-defaults` |
| `audit-google-snippet-facts` | audit | merged into `snippet-selection-and-controls` (guide) |
| `audit-no-llms-txt-or-chunking` | audit | merged into `no-ai-visibility-promises-or-artifacts` |
| `audit-tool-output-is-evidence-not-verdict` | audit | kept |
| `audit-humor-qualitative` | audit | kept |
| `audit-revision-words-not-synonyms` | audit | kept |
| `audit-newer-longer-not-better` | audit | kept |
| `audit-eeat-no-scoring` | audit | merged into `audit-no-numeric-quality-score` (guide) |
| `audit-passing-build-not-approval` | audit | kept |
| `audit-publication-checklist-authority` | audit | deleted: meta-rule pointing at a repo artifact that stays in the project contract |
| `audit-snippet-absence-not-failure` | audit | merged into `no-citation-as-proof` |
| `audit-geo-pipeline-stages` | audit | kept, text extended |
| `audit-geo-citation-not-ranking` | audit | merged into `no-citation-as-proof` |
| `audit-geo-evidence-boundary` | audit | merged into `geo-effects-are-conditional` (guide) |
| `audit-visual-scope-boundary` | audit | kept |
| `audit-site-identity-load-or-stop` | audit | merged into `load-identity-file-before-work` |
| `audit-evidence-vs-claim` | audit | kept |
| `audit-brief-defaults-are-baseline` | audit | merged into `brief-card-one-vietnamese-handoff` |
| `audit-ymyl-needs-explicit-owner-reply` | audit | merged into `ymyl-line-needs-explicit-owner-reply` |
| `audit-do-not-prime-independent-reviewer` | audit | kept |
| `audit-callout-missing-or-misplaced` | audit | merged into `opening-callout-and-h1` |
| `audit-callout-as-heading-major` | audit | merged into `opening-callout-and-h1` |
| `audit-title-promise-severity` | audit | merged into `title-meta-name-topic` |
| `audit-promise-and-reader-outcome` | audit | merged into `title-meta-name-topic` |
| `audit-last-h2-closes-funnel-job` | audit | merged into `last-h2-closes-funnel-job` |
| `audit-audience-voice-funnel-drift` | audit | merged into `audience-voice-funnel-drift` |
| `audit-register-problems-by-impact` | audit | merged into `audience-voice-funnel-drift` |
| `audit-sapo-judged-by-reader-effect` | audit | merged into `sapo-default-and-jobs` |
| `audit-running-example-through-line` | audit | merged into `examples-consistency` |
| `audit-trust-italics-and-first-figure-allowed` | audit | merged into `sapo-trust-italic-optional-no-disclaimer` |
| `audit-claim-inventory` | audit | merged into `claim-inventory-and-ledger` |
| `audit-verify-claim-against-source` | audit | merged into `verify-material-facts-and-reopen-sources` |
| `audit-source-hierarchy` | audit | merged into `source-hierarchy-and-claim-types` |
| `audit-secondary-source-distortion` | audit | merged into `never-fill-sourcing-gaps` |
| `audit-distinguish-claim-types` | audit | merged into `source-hierarchy-and-claim-types` |
| `audit-recalculate-and-run-commands` | audit | merged into `recalculate-and-run-commands` |
| `audit-never-fill-gaps-with-plausible-detail` | audit | merged into `never-fill-sourcing-gaps` |
| `audit-claim-ledger-statuses` | audit | merged into `claim-inventory-and-ledger` |
| `audit-unconfirmed-answer-is-trust-finding` | audit | merged into `never-promise-answers-that-do-not-exist` |
| `audit-clarity-retell-evidence` | audit | merged into `clarity-retell-and-picture` |
| `audit-clarity-picture-evidence` | audit | merged into `clarity-retell-and-picture` |
| `audit-clarity-no-drift-evidence` | audit | merged into `h2-chain-and-joints` |
| `audit-clarity-no-dangling-thought` | audit | merged into `clarity-no-dangling-thought` |
| `audit-definitions-stable` | audit | merged into `definitions-stable` |
| `audit-h3-grouping-criterion` | audit | merged into `h2-h3-bridge` |
| `audit-necessary-vs-sufficient` | audit | merged into `clarity-necessary-sufficient-and-scoped` (guide) |
| `audit-absolutes-scoped` | audit | merged into `clarity-necessary-sufficient-and-scoped` (guide) |
| `audit-alternatives-and-limitations` | audit | merged into `limits-and-alternatives` |
| `audit-examples-consistency` | audit | merged into `examples-consistency` |
| `audit-framework-faq-close-agree` | audit | merged into `faq-section` |
| `audit-voice-depth-through-media` | audit | merged into `visuals-caption-and-alt-complete-claim` |
| `audit-added-value-test` | audit | merged into `reader-first-non-commodity` |
| `audit-why-this-article-holds` | audit | merged into `scaled-variation-pages-are-spam` |
| `audit-terminology-finding-severity` | audit | merged into `lint-finding-severity` |
| `audit-punctuation-leftover-severity` | audit | merged into `lint-finding-severity` |
| `audit-target-length-deviation` | audit | merged into `no-vanity-pass-conditions` |
| `audit-h2-h3-bridge-reader-effect` | audit | merged into `h2-h3-bridge` |
| `audit-heading-distinctness` | audit | merged into `semantic-heading-hierarchy` (guide) |
| `audit-faq-presence-not-required` | audit | merged into `faq-section` |
| `audit-tables-and-lists` | audit | deleted: generic readability advice; no threshold, owner decision, or site constraint |
| `audit-long-paragraphs-and-toc` | audit | deleted: generic readability advice; a strong model already flags unreadable tables, long paragraphs, and a bloated TOC |
| `audit-text-not-only-in-images` | audit | merged into `essential-info-as-text` |
| `audit-structured-data-matches-visible` | audit | merged into `structured-data-matches-visible` |
| `audit-crawler-control-contradicts-goal` | audit | merged into `live-url-fetchable-and-indexable` |
| `audit-aeo-applicability-classification` | audit | merged into `classify-aeo-geo-applicability` |
| `audit-aeo-question-owns-section` | audit | merged into `answer-owns-section` |
| `audit-aeo-extraction-fidelity` | audit | merged into `claim-passages-accurate` |
| `audit-aeo-natural-structure` | audit | merged into `structure-only-when-natural` (guide) |
| `audit-faq-answers-leftover-questions` | audit | merged into `faq-section` |
| `audit-geo-applicability-classification` | audit | merged into `classify-aeo-geo-applicability` |
| `audit-geo-discovery-indexing` | audit | merged into `live-url-fetchable-and-indexable` |
| `audit-geo-generative-ai-eligibility` | audit | merged into `google-ai-feature-eligibility` (guide) |
| `audit-geo-crawler-allowlist` | audit | kept, text extended |
| `audit-geo-retrieval-relevance` | audit | merged into `retrieval-fit-and-text-exposure` |
| `audit-geo-citable-claims` | audit | merged into `source-hierarchy-and-claim-types` |
| `audit-geo-extraction-fidelity` | audit | merged into `claim-passages-accurate` |
| `audit-geo-manual-test-record` | audit | merged into `record-ai-visibility-test-conditions` |
| `audit-first-hand-artifacts` | audit | merged into `never-invent-experience-or-data` |
| `audit-first-hand-scope` | audit | merged into `first-hand-scope` |
| `audit-expertise-depth` | audit | merged into `review-criteria-and-eeat` |
| `audit-authoritativeness-and-recorded-roles` | audit | merged into `identity-authority-and-product-conflation` |
| `audit-trust-controls-verdict` | audit | merged into `trust-controls-verdict` |
| `audit-insider-insight-and-product-conflation` | audit | merged into `identity-authority-and-product-conflation` |
| `audit-ai-model-as-author` | audit | merged into `identity-exact-and-responsible-byline` |
| `audit-ai-process-link-when-relevant` | audit | merged into `link-ai-process-page-when-asked` |
| `audit-review-criteria-and-evidence` | audit | merged into `review-criteria-and-eeat` |
| `audit-best-tested-claims` | audit | merged into `review-criteria-and-eeat` |
| `audit-sponsorship-disclosure` | audit | merged into `sponsored-links-disclosure-and-rel` |
| `audit-validate-link-destinations` | audit | merged into `links-live-and-canonical` |
| `audit-rel-qualifiers` | audit | merged into `sponsored-links-disclosure-and-rel` |
| `audit-visual-manifest-required` | audit | merged into `visuals-manifest-one-per-article` |
| `audit-visual-brief-traceability` | audit | merged into `visuals-brief-per-candidate-with-evidence` |
| `audit-blocked-visual-stops-readiness` | audit | merged into `required-visual-without-evidence-blocked` |
| `audit-image-need-not-quota` | audit | merged into `visuals-not-a-quota` |
| `audit-owner-must-see-images` | audit | merged into `images-shown-in-chat-before-audit` |
| `audit-representative-image-slot` | audit | merged into `visuals-representative-image-slot` |
| `audit-image-placement-and-caption` | audit | merged into `visuals-licensed-slots` |
| `audit-reject-fabricated-media` | audit | merged into `visuals-never-manufacture-evidence` |
| `audit-asset-quality-checks` | audit | merged into `visuals-optimise-and-name-assets` |
| `audit-complex-visual-equivalent-text` | audit | merged into `visuals-alt-text-contextual` |
| `audit-social-preview-suitability` | audit | merged into `visuals-report-limitations` |
| `audit-manifest-privacy-leak` | audit | merged into `visuals-manifest-sanitized-summary-only` |
| `audit-reproduce-render-checks` | audit | merged into `visuals-subject-layer-and-handoff` |
| `audit-rendered-accessibility` | audit | merged into `rendered-accessibility` |
| `audit-frontmatter-and-schema` | audit | merged into `rendered-page-verification` |
| `audit-draft-true-until-pass` | audit | merged into `draft-true-until-pass-and-visuals-shown` |
| `audit-rendered-page-verification` | audit | merged into `rendered-page-verification` |
| `audit-live-content-matches-reviewed-version` | audit | merged into `rendered-page-verification` |
| `audit-regression-metrics-diff` | audit | merged into `revision-metrics-and-cost` |
| `audit-regression-content-diff` | audit | merged into `revision-content-diff` |
| `audit-regression-promise-coherence` | audit | merged into `revision-metrics-and-cost` |
| `audit-regression-cost-justification` | audit | merged into `revision-metrics-and-cost` |
| `audit-finding-record-completeness` | audit | kept, text extended |
| `audit-findings-before-strengths` | audit | merged into `audit-report-order-and-separation` |
| `audit-separate-observation-from-recommendation` | audit | merged into `audit-report-order-and-separation` |
| `audit-explicit-none-for-empty-sections` | audit | merged into `audit-learning-notes` |
| `audit-explain-material-deltas` | audit | merged into `audit-finding-record-completeness` |
| `audit-learning-notes` | audit | kept, text extended |
| `audit-fix-only-when-requested` | audit | kept |
| `callout-qa-form` | owner | kept |
| `callout-no-unexplained-concepts` | owner | kept |
| `sapo-no-example-drift` | owner | kept |
| `example-needs-lead-in` | owner | kept |
| `no-access-date-prose` | owner | kept |
| `internal-link-in-sentence` | owner | kept |
| `cta-only-related` | owner | kept |
| `external-link-natural` | owner | kept |
| `close-heading-ket-luan` | owner | kept |
| `close-reader-decides` | owner | kept |
| `digits-for-numbers` | owner | kept |
| `name-the-referent` | owner | kept |
| `no-stock-transitions` | owner | kept |
| `keep-common-english` | owner | kept |
| `la-gi-covers-decide` | owner | kept |
| `no-thin-coverage` | owner | kept |
| `misconception-table` | owner | kept |
| `draft-away-from-old-posts` | owner | kept |
| `visuals-never-manufacture-evidence` | visuals | kept, text extended |
| `visuals-no-first-hand-screenshot-raster` | visuals | kept |
| `visuals-brief-per-candidate-with-evidence` | visuals | kept, text extended |
| `visuals-take-writing-handoff-immediately` | visuals | kept |
| `visuals-bounded-ownership` | visuals | kept, text extended |
| `visuals-representative-image-slot` | visuals | kept, text extended |
| `visuals-licensed-slots` | visuals | kept, text extended |
| `visuals-prohibited-placements` | visuals | merged into `visuals-licensed-slots` |
| `visuals-representative-never-dropped-silently` | visuals | merged into `visuals-manifest-one-per-article` |
| `visuals-route-imagegen-for-explaining` | visuals | kept |
| `visuals-route-deterministic-only-for-exactness` | visuals | kept, text extended |
| `visuals-deterministic-never-a-sketchnote` | visuals | merged into `visuals-route-deterministic-only-for-exactness` |
| `visuals-route-verified-chart` | visuals | kept, text extended |
| `visuals-route-verified-screenshot` | visuals | merged into `visuals-route-verified-chart` |
| `visuals-essential-text-outside-pixels` | visuals | merged into `essential-info-as-text` |
| `visuals-imagegen-never-verified` | visuals | merged into `visuals-never-manufacture-evidence` |
| `visuals-opus-prompt-pass` | visuals | kept, text extended |
| `visuals-opus-unavailable-blocks` | visuals | merged into `visuals-opus-prompt-pass` |
| `visuals-manifest-one-per-article` | visuals | kept, text extended |
| `visuals-manifest-blocked-not-no-visual` | visuals | merged into `required-visual-without-evidence-blocked` |
| `visuals-manifest-private-storage` | visuals | merged into `visuals-manifest-sanitized-summary-only` |
| `visuals-manifest-sanitized-summary-only` | visuals | kept, text extended |
| `visuals-manifest-no-secrets` | visuals | merged into `visuals-manifest-sanitized-summary-only` |
| `visuals-provenance-evidence-per-route` | visuals | merged into `visuals-route-verified-chart` |
| `visuals-provenance-record-rights` | visuals | merged into `visuals-route-verified-chart` |
| `visuals-alt-text-contextual` | visuals | kept, text extended |
| `visuals-long-description-for-complex-visuals` | visuals | merged into `visuals-alt-text-contextual` |
| `visuals-ogimage-crop-gate` | visuals | kept, text extended |
| `visuals-inspect-factual-purity` | visuals | merged into `visuals-never-manufacture-evidence` |
| `visuals-audit-verdict-is-external` | visuals | merged into `visuals-bounded-ownership` |
| `visuals-banned-style-families` | visuals | kept, text extended |
| `visuals-no-fourth-hand-drawn-variant` | visuals | merged into `visuals-banned-style-families` |
| `visuals-integrate-as-img-tag` | visuals | merged into `image-elements-and-lazy-loading` |
| `visuals-on-image-content-prohibitions` | visuals | merged into `visuals-never-manufacture-evidence` |
| `visuals-show-assets-in-chat` | visuals | merged into `images-shown-in-chat-before-audit` |
| `visuals-chat-state-no-visual-and-blocked` | visuals | kept |
| `visuals-not-a-quota` | visuals | kept, text extended |
| `visuals-density-sanity-guide` | visuals | kept, text extended |
| `visuals-no-visual-needs-a-reason` | visuals | merged into `visuals-not-a-quota` |
| `visuals-no-visual-route` | visuals | merged into `visuals-not-a-quota` |
| `visuals-add-heading-instead-of-second-lead-image` | visuals | merged into `visuals-representative-image-slot` |
| `visuals-running-example-scene` | visuals | kept |
| `visuals-nontech-no-stack-jargon-on-image` | visuals | merged into `visuals-caption-and-alt-complete-claim` |
| `visuals-audience-and-voice-card` | visuals | kept, text extended |
| `visuals-caption-and-alt-complete-claim` | visuals | kept, text extended |
| `visuals-one-variant-per-article` | visuals | kept, text extended |
| `visuals-recommend-one-variant-with-reason` | visuals | kept, text extended |
| `visuals-owner-named-look-locks-variant` | visuals | merged into `visuals-recommend-one-variant-with-reason` |
| `visuals-brand-constants` | visuals | kept |
| `visuals-tone-matches-voice-card` | visuals | kept, text extended |
| `visuals-no-category-identities` | visuals | merged into `visuals-tone-matches-voice-card` |
| `visuals-drawing-language-stable` | visuals | merged into `visuals-one-variant-per-article` |
| `visuals-title-treatment-per-sheet` | visuals | kept, text extended |
| `visuals-layout-max-two-patterns` | visuals | kept, text extended |
| `visuals-layout-avoid-adjacent-repeat` | visuals | merged into `visuals-layout-max-two-patterns` |
| `visuals-layout-nearest-match` | visuals | merged into `visuals-layout-max-two-patterns` |
| `visuals-image-labels-only-caption-owns-claim` | visuals | merged into `visuals-title-treatment-per-sheet` |
| `visuals-image-text-per-visual-type` | visuals | merged into `visuals-title-treatment-per-sheet` |
| `visuals-vietnamese-labels-allowed` | visuals | kept |
| `visuals-inspect-at-display-sizes` | visuals | kept, text extended |
| `visuals-optimise-and-name-assets` | visuals | kept, text extended |
| `visuals-inspection-results-before-handoff` | visuals | merged into `visuals-subject-layer-and-handoff` |
| `visuals-check-legibility-at-800px` | visuals | merged into `visuals-inspect-at-display-sizes` |
| `visuals-check-subject-layer` | visuals | merged into `visuals-subject-layer-and-handoff` |
| `visuals-check-variant-consistency` | visuals | merged into `visuals-one-variant-per-article` |
| `visuals-homepage-suitability-values` | visuals | merged into `visuals-ogimage-crop-gate` |
| `visuals-report-limitations` | visuals | kept, text extended |
| `visuals-audit-revise-scope` | visuals | merged into `visuals-bounded-ownership` |
| `visuals-inspect-opus-prompt-then-asset` | visuals | merged into `visuals-opus-prompt-pass` |
| `visuals-constraint-packet-fields` | visuals | kept |
| `visuals-terminology-labels` | visuals | → guide |
| `visuals-caption-alt-punctuation` | visuals | merged into `language-scope` |
| `style-whiteboard-doodle` | visuals | kept |
| `style-colorful-learning-poster` | visuals | kept |
| `style-conceptual-metaphor-sketch` | visuals | kept |
| `visuals-icon-metaphor-vocabulary` | visuals | kept |
| `layout-two-column-compare` | visuals | kept |
| `layout-linear-vs-branch` | visuals | kept |
| `layout-compare-plus-when` | visuals | kept |
| `layout-three-blocks` | visuals | kept |
| `layout-radial-hub` | visuals | kept |
| `layout-hub-spoke` | visuals | kept |
| `layout-equal-cards` | visuals | kept |
| `layout-two-band` | visuals | kept |
| `layout-ltr-flow` | visuals | kept |
| `layout-vertical-step-columns` | visuals | kept |
| `layout-grid-2x3` | visuals | kept |
| `layout-s-path` | visuals | kept |
| `layout-taxonomy-grid` | visuals | kept |
| `layout-challenge-grid` | visuals | kept |
| `layout-problem-method-outcome` | visuals | kept |
| `layout-funnel-branch` | visuals | kept |
| `layout-backward-trace` | visuals | kept |
| `layout-same-data-many-views` | visuals | kept |
| `layout-modular-page` | visuals | kept |
| `layout-prompt-block` | visuals | kept |
| `layout-title-pairing` | visuals | kept |
| `layout-reading-order-first` | visuals | kept |
| `visuals-style-precise-routes` | visuals | kept |
| `visuals-prompt-style-lock-block` | visuals | kept |
| `visuals-prompt-negative-list` | visuals | kept |
| `visuals-prompt-four-blocks` | visuals | kept |
| `visuals-example-prompt-colorful-poster` | visuals | kept |
| `visuals-example-prompt-two-band-architecture` | visuals | kept |
| `visuals-example-prompt-equal-capability-cards` | visuals | kept |
| `visuals-example-prompt-ten-steps` | visuals | kept |
| `visuals-google-preview-image-facts` | visuals | kept, text extended |
| `visuals-route-matrix-no-material-benefit` | visuals | kept |
| `language-scope` | write-language | kept, text extended |
| `punctuation-no-em-dash` | write-language | merged into `punctuation-vietnamese-basics` |
| `punctuation-pick-one-joint-side` | write-language | merged into `punctuation-vietnamese-basics` |
| `punctuation-series-no-comma-before-va` | write-language | merged into `punctuation-vietnamese-basics` |
| `punctuation-en-dash-licensed` | write-language | merged into `punctuation-mark-licensed-uses` (guide) |
| `punctuation-hyphen-word-internal` | write-language | merged into `punctuation-mark-licensed-uses` (guide) |
| `punctuation-slash-licensed` | write-language | merged into `punctuation-mark-licensed-uses` (guide) |
| `punctuation-semicolon` | write-language | merged into `punctuation-marks-and-quotes` (guide) |
| `punctuation-question-mark` | write-language | merged into `punctuation-marks-and-quotes` (guide) |
| `punctuation-exclamation-mark` | write-language | merged into `punctuation-marks-and-quotes` (guide) |
| `punctuation-ellipsis` | write-language | merged into `punctuation-marks-and-quotes` (guide) |
| `punctuation-nested-quotes` | write-language | merged into `punctuation-quote-specs` (guide) |
| `punctuation-quotes-not-emphasis` | write-language | merged into `punctuation-quote-specs` (guide) |
| `punctuation-list-marker` | write-language | merged into `punctuation-vietnamese-basics` |
| `punctuation-bold-label-colon` | write-language | merged into `punctuation-vietnamese-basics` |
| `punctuation-ordinary-marks` | write-language | deleted: generic punctuation basics (`.`, `,`, `:`, `()`, `[]`) a strong model already knows |
| `punctuation-density` | write-language | kept |
| `punctuation-severity-scale` | write-language | merged into `lint-finding-severity` |
| `punctuation-authority-basis` | write-language | kept |
| `term-lookup-lexicon` | write-language | kept |
| `term-one-working-term` | write-language | merged into `definitions-stable` |
| `term-three-buckets` | write-language | merged into `terminology-working-terms` |
| `term-keep-english-bucket` | write-language | merged into `terminology-working-terms` |
| `term-gloss-once-bucket` | write-language | merged into `terminology-working-terms` |
| `term-vietnamese-bucket` | write-language | merged into `terminology-working-terms` |
| `term-decision-questions` | write-language | → guide |
| `term-bucket-outcomes` | write-language | merged into `term-decision-questions` (guide) |
| `term-audience-glossing` | write-language | merged into `voice-and-depth` |
| `term-abbreviation-first-use` | write-language | merged into `term-form-specs` (guide) |
| `term-no-calque` | write-language | merged into `terminology-working-terms` |
| `term-first-use-format` | write-language | merged into `term-form-specs` (guide) |
| `term-english-casing` | write-language | merged into `term-form-specs` (guide) |
| `term-after-first-use` | write-language | merged into `definitions-stable` |
| `term-title-and-meta` | write-language | merged into `term-form-specs` (guide) |
| `term-code-and-product-names` | write-language | → guide |
| `term-no-fourth-translation` | write-language | merged into `term-code-and-product-names` (guide) |
| `load-identity-file-before-work` | write-method | kept, text extended |
| `record-identity-gaps-in-identity-file` | write-method | kept |
| `never-reuse-other-site-identity` | write-method | merged into `load-identity-file-before-work` |
| `never-assume-pronouns` | write-method | merged into `load-identity-file-before-work` |
| `ymyl-line-needs-explicit-owner-reply` | write-method | kept, text extended |
| `brief-hard-stops-only` | write-method | kept |
| `mark-ymyl-topic` | write-method | merged into `ymyl-claims-qualified-with-sources` |
| `qualifiable-ymyl-continue-with-sources` | write-method | merged into `ymyl-claims-qualified-with-sources` |
| `ymyl-limits-and-no-outcome-promises` | write-method | merged into `ymyl-claims-qualified-with-sources` |
| `unqualifiable-ymyl-stop-or-reframe` | write-method | kept |
| `trust-controls-qualify-high-impact-claims` | write-method | merged into `ymyl-claims-qualified-with-sources` |
| `verify-material-facts-and-reopen-sources` | write-method | kept, text extended |
| `never-invent-experience-or-data` | write-method | kept, text extended |
| `identity-roles-disclosures-exact` | write-method | merged into `identity-exact-and-responsible-byline` |
| `callout-first-body-element` | write-method | merged into `opening-callout-and-h1` |
| `callout-never-a-heading` | write-method | merged into `opening-callout-and-h1` |
| `opening-is-callout-then-sapo` | write-method | merged into `opening-callout-and-h1` |
| `one-h1` | write-method | merged into `opening-callout-and-h1` |
| `title-meta-name-topic-plainly` | write-method | merged into `title-meta-name-topic` |
| `title-h1-og-same-promise` | write-method | merged into `title-meta-name-topic` |
| `last-h2-closes-funnel-job` | write-method | kept, text extended |
| `draft-true-until-pass-and-visuals-shown` | write-method | kept, text extended |
| `owner-approves-and-merges` | write-method | kept, text extended |
| `verify-live-url-after-merge` | write-method | kept, text extended |
| `images-shown-in-chat-before-audit` | write-method | kept, text extended |
| `required-visual-without-evidence-blocked` | write-method | kept, text extended |
| `serp-audience-conflict-stops` | write-method | kept |
| `first-hand-co-needs-usable-detail` | write-method | merged into `first-hand-scope` |
| `first-hand-weave-only-supplied-material` | write-method | merged into `first-hand-scope` |
| `byline-is-responsible-human` | write-method | merged into `identity-exact-and-responsible-byline` |
| `review-test-claims-need-first-hand-evidence` | write-method | merged into `review-criteria-and-eeat` |
| `sponsored-link-rel-and-top-disclosure` | write-method | merged into `sponsored-links-disclosure-and-rel` |
| `never-trade-links-for-followed-link` | write-method | merged into `sponsored-links-disclosure-and-rel` |
| `brand-invite-only-recorded-brand` | write-method | merged into `identity-exact-and-responsible-byline` |
| `never-promise-answers-that-do-not-exist` | write-method | kept, text extended |
| `draft-model-writes-from-packet-only` | write-method | kept, text extended |
| `draft-model-stop-if-unavailable` | write-method | merged into `draft-model-writes-from-packet-only` |
| `running-example-never-first-hand` | write-method | merged into `first-hand-scope` |
| `never-invent-employer-or-company` | write-method | merged into `identity-exact-and-responsible-byline` |
| `voice-forbidden-patterns` | write-method | merged into `audience-voice-funnel-drift` |
| `eeat-four-dimensions-mapped` | write-method | merged into `review-criteria-and-eeat` |
| `adult-beginner-reader-goal` | write-method | merged into `voice-and-depth` |
| `deviate-from-defaults-with-stated-reason` | write-method | kept, text extended |
| `human-condition-outranks-extraction-format` | write-method | merged into `reader-first-non-commodity` |
| `record-aeo-geo-applicability-with-reason` | write-method | merged into `classify-aeo-geo-applicability` |
| `brief-card-one-vietnamese-handoff` | write-method | kept, text extended |
| `ask-brief-line-only-when-material` | write-method | merged into `brief-card-one-vietnamese-handoff` |
| `weak-why-this-article-is-a-flag` | write-method | merged into `why-this-article-reader-and-angle` |
| `why-this-article-reader-and-angle` | write-method | kept, text extended |
| `flag-search-only-motives-for-owner` | write-method | merged into `why-this-article-reader-and-angle` |
| `infer-funnel-stage-from-content` | write-method | merged into `funnel-stage-inference` |
| `bofu-means-help-decide-not-lead-gen` | write-method | merged into `close-no-buried-action-or-bare-cta` |
| `propose-voice-and-default-audience` | write-method | merged into `voice-card-pronouns-and-audience` |
| `voice-address-and-stance-pronouns-recorded` | write-method | merged into `voice-card-pronouns-and-audience` |
| `voice-register-spoken-vietnamese` | write-method | merged into `voice-and-depth` |
| `voice-invitation-speaker` | write-method | merged into `voice-card-pronouns-and-audience` |
| `voice-depth-matches-audience` | write-method | merged into `voice-and-depth` |
| `examples-in-reader-everyday-work` | write-method | deleted: generic writing advice; covered by voice-and-depth |
| `run-the-four-clarity-tests` | write-method | deleted: meta-rule about running tests; each test is its own entry (clarity-retell-and-picture, clarity-no-dangling-thought) |
| `retell-main-causal-chain-3-5-steps` | write-method | merged into `clarity-retell-and-picture` |
| `picture-one-scene-per-hard-concept` | write-method | merged into `clarity-retell-and-picture` |
| `literal-meaning-before-analogy` | write-method | merged into `clarity-retell-and-picture` |
| `adult-dignity-no-baby-talk` | write-method | merged into `clarity-retell-and-picture` |
| `distinct-questions-no-swappable-h2s` | write-method | merged into `h2-chain-and-joints` |
| `no-dangling-thought` | write-method | merged into `clarity-no-dangling-thought` |
| `sapo-three-jobs` | write-method | merged into `sapo-default-and-jobs` |
| `sapo-is-orientation-not-toc` | write-method | merged into `sapo-default-and-jobs` |
| `sapo-picture-types` | write-method | merged into `sapo-picture-beat-optional` |
| `label-hypothetical-minh-hoa` | write-method | merged into `sapo-picture-beat-optional` |
| `sapo-doors-from-the-job` | write-method | merged into `sapo-picture-beat-optional` |
| `sapo-no-restated-answer-or-audience-announcement` | write-method | merged into `sapo-default-and-jobs` |
| `sapo-trust-italic-optional-no-disclaimer` | write-method | kept, text extended |
| `first-h2-is-the-first-real-question` | write-method | merged into `h2-chain-and-joints` |
| `sections-serve-the-reader-job` | write-method | → guide |
| `title-descriptive-not-hype` | write-method | merged into `title-and-meta-defaults` |
| `title-humor-only-if-promise-clear` | write-method | merged into `title-and-meta-defaults` |
| `meta-description-unique-factual` | write-method | merged into `title-and-meta-defaults` |
| `title-length-caps` | write-method | merged into `title-and-meta-defaults` |
| `lead-with-answer-and-criteria` | write-method | merged into `originality-lead-with-answer` (guide) |
| `remove-ai-cliches-and-keyword-stuffing` | write-method | kept |
| `make-limits-and-uncertainty-visible` | write-method | merged into `limits-and-alternatives` |
| `non-commodity-content` | write-method | merged into `reader-first-non-commodity` |
| `finish-the-job-no-second-search` | write-method | merged into `originality-lead-with-answer` (guide) |
| `no-padding-no-ai-chunking` | write-method | kept, text extended |
| `h2-joint-recorded-as-one-line` | write-method | merged into `h2-chain-and-joints` |
| `no-appended-vendor-or-glossary` | write-method | merged into `sections-serve-the-reader-job` (guide) |
| `h2-h3-bridge-default` | write-method | merged into `h2-h3-bridge` |
| `h2-h3-bridge-orients-only` | write-method | merged into `h2-h3-bridge` |
| `h2-h3-bridge-skip-with-reason` | write-method | merged into `h2-h3-bridge` |
| `h2-without-h3-opens-with-answer` | write-method | merged into `h2-h3-bridge` |
| `outline-prerequisites-before-advanced` | write-method | deleted: generic outline advice a strong model already follows |
| `outline-comparisons-use-explicit-criteria` | write-method | deleted: generic outline advice a strong model already follows |
| `outline-evidence-mapped-to-claims` | write-method | kept |
| `outline-differentiator-visible` | write-method | merged into `sections-serve-the-reader-job` (guide) |
| `outline-no-keyword-only-section` | write-method | merged into `sections-serve-the-reader-job` (guide) |
| `close-no-buried-action-or-bare-cta` | write-method | kept, text extended |
| `faq-default-on-la-gi-tofu` | write-method | merged into `faq-section` |
| `faq-shape-and-position` | write-method | merged into `faq-section` |
| `faq-no-quota-schema-or-narrative` | write-method | merged into `faq-section` |
| `aeo-one-owning-section-per-question` | write-method | merged into `answer-owns-section` |
| `geo-entity-and-passage-discipline` | write-method | merged into `retrieval-fit-and-text-exposure` |
| `never-imitate-engine-artifacts` | write-method | merged into `no-ai-visibility-promises-or-artifacts` |
| `running-example-when-to-propose` | write-method | kept, text extended |
| `running-example-not-for-howto-news-lists` | write-method | merged into `running-example-when-to-propose` |
| `running-example-keep-one-scene` | write-method | merged into `examples-consistency` |
| `first-hand-default-khong` | write-method | kept |
| `intent-model-six-fields` | write-method | merged into `define-desired-human-outcome` |
| `serp-sample-up-to-10-pages` | write-method | kept, text extended |
| `serp-exclusions-and-substitutions` | write-method | merged into `serp-sample-up-to-10-pages` |
| `serp-inspect-pages-not-snippets` | write-method | merged into `serp-sample-up-to-10-pages` |
| `use-current-sources-cross-check-claims` | write-method | merged into `verify-material-facts-and-reopen-sources` |
| `distinguish-fact-analysis-opinion` | write-method | merged into `claim-passages-accurate` |
| `define-who-how-why` | write-method | merged into `identity-authority-and-product-conflation` |
| `link-ai-process-page-when-asked` | write-method | kept, text extended |
| `no-boilerplate-ai-label` | write-method | merged into `link-ai-process-page-when-asked` |
| `reviews-state-criteria-and-evidence-method` | write-method | merged into `review-criteria-and-eeat` |
| `link-job-and-authority` | write-method | merged into `link-quality-not-count` |
| `link-anchor-describes-destination` | write-method | merged into `link-quality-not-count` |
| `link-live-and-canonical-at-final-review` | write-method | merged into `links-live-and-canonical` |
| `internal-links-from-live-inventory` | write-method | merged into `links-live-and-canonical` |
| `avoid-repeated-exact-match-anchors` | write-method | merged into `link-quality-not-count` |
| `external-links-to-primary-sources` | write-method | merged into `sources-near-consequential-claims` |
| `reopen-time-sensitive-sources-before-review` | write-method | merged into `verify-material-facts-and-reopen-sources` |
| `editorial-links-carry-no-rel` | write-method | merged into `link-quality-not-count` |
| `cluster-links-out-and-reverse-back` | write-method | merged into `cluster-links-both-ways` |
| `reverse-link-owed-tracking` | write-method | merged into `cluster-links-both-ways` |
| `never-force-unrelated-reverse-link` | write-method | merged into `cluster-links-both-ways` |
| `no-mandatory-link-count` | write-method | merged into `link-quality-not-count` |
| `image-has-a-job` | write-method | merged into `visuals-not-a-quota` |
| `image-density-about-600-words` | write-method | merged into `visuals-density-sanity-guide` |
| `representative-image-after-sapo` | write-method | merged into `visuals-representative-image-slot` |
| `captions-and-alt-follow-voice-card` | write-method | merged into `visuals-audience-and-voice-card` |
| `draft-model-user-owned` | write-method | merged into `draft-model-user-owned-and-recorded` |
| `record-draft-model-in-packet-and-pr` | write-method | merged into `draft-model-user-owned-and-recorded` |
| `fix-mechanical-lint-before-audit` | write-method | kept, text extended |
| `gloss-specialist-term-on-first-use` | write-method | merged into `terminology-working-terms` |
| `punctuation-marks-are-lint-not-taste` | write-method | merged into `fix-mechanical-lint-before-audit` |
| `no-locked-transition-stem` | write-method | deleted: vague lint with no threshold and no owner decision behind it |
| `identity-fields-to-record` | write-method | kept |
| `brief-card-template` | write-method | merged into `brief-card-one-vietnamese-handoff` |
| `funnel-stage-table` | write-method | merged into `funnel-stage-inference` |
| `close-heading-is-free` | write-method | deleted: conflicts with the owner's close-heading-ket-luan decision (owner entry governs) |
| `serp-matrix-columns` | write-method | merged into `serp-sample-up-to-10-pages` |
| `featured-snippet-recorded-once` | write-method | merged into `serp-sample-up-to-10-pages` |
| `google-trends-is-relative-interest` | write-method | kept |
| `evidence-hierarchy` | write-method | merged into `source-hierarchy-and-claim-types` |
| `google-writes-own-title-and-snippet` | write-method | merged into `snippet-selection-and-controls` (guide) |
| `google-people-first-and-scaled-abuse` | write-method | merged into `scaled-variation-pages-are-spam` |
| `host-routing-for-draft-model` | write-method | deleted: host/runtime routing table: a project fact, not an editorial rule |
| `callout-never-repeated-later` | write-method | merged into `opening-callout-and-h1` |
| `no-ai-visibility-guarantees` | write-search | merged into `no-ai-visibility-promises-or-artifacts` |
| `no-citation-as-proof` | write-search | kept, text extended |
| `scaled-variation-pages-are-spam` | write-search | kept, text extended |
| `protect-readers-before-extraction` | write-search | merged into `reader-first-non-commodity` |
| `close-job-in-last-h2` | write-search | merged into `last-h2-closes-funnel-job` |
| `identify-who-produced-content` | write-search | merged into `identity-authority-and-product-conflation` |
| `no-invented-evidence` | write-search | merged into `never-invent-experience-or-data` |
| `no-ai-visibility-artifacts` | write-search | merged into `no-ai-visibility-promises-or-artifacts` |
| `live-url-fetchable-and-indexable` | write-search | kept, text extended |
| `dates-change-only-with-substantive-update` | write-search | kept |
| `sanitize-learning-entries` | write-search | kept |
| `draft-until-audit-pass` | write-search | merged into `draft-true-until-pass-and-visuals-shown` |
| `owner-merges-never-agent` | write-search | merged into `owner-approves-and-merges` |
| `verify-production-after-merge` | write-search | merged into `verify-live-url-after-merge` |
| `weight-ai-search-evidence` | write-search | kept |
| `reopen-official-sources-before-claims` | write-search | merged into `verify-material-facts-and-reopen-sources` |
| `classify-aeo-geo-applicability` | write-search | kept, text extended |
| `one-owning-section-per-question` | write-search | merged into `answer-owns-section` |
| `answer-first-then-evidence` | write-search | merged into `answer-owns-section` |
| `semantic-heading-hierarchy` | write-search | → guide |
| `later-h2-answers-next-question` | write-search | merged into `h2-chain-and-joints` |
| `faq-only-for-explainers` | write-search | merged into `faq-section` |
| `define-terms-on-first-use` | write-search | merged into `definitions-stable` |
| `claim-sized-accurate-passages` | write-search | merged into `claim-passages-accurate` |
| `structure-only-when-natural` | write-search | → guide |
| `answer-usable-in-isolation` | write-search | merged into `answer-owns-section` |
| `retrieval-fit-and-text-exposure` | write-search | kept, text extended |
| `sources-near-consequential-claims` | write-search | kept, text extended |
| `separate-fact-from-analysis` | write-search | merged into `claim-passages-accurate` |
| `define-desired-human-outcome` | write-search | kept, text extended |
| `record-ai-visibility-test-conditions` | write-search | kept, text extended |
| `repeat-ai-visibility-tests` | write-search | merged into `record-ai-visibility-test-conditions` |
| `measure-visibility-pipeline-separately` | write-search | merged into `audit-geo-pipeline-stages` (guide) |
| `no-causality-from-single-observation` | write-search | merged into `no-citation-as-proof` |
| `no-vanity-pass-conditions` | write-search | kept, text extended |
| `rendered-metadata-present` | write-search | merged into `rendered-page-verification` |
| `one-self-referencing-canonical` | write-search | merged into `canonical-and-slug` |
| `sitemap-only-canonical-urls` | write-search | merged into `canonical-and-slug` |
| `stable-readable-slug` | write-search | merged into `canonical-and-slug` |
| `title-h1-og-same-promise-write-search` | write-search | merged into `title-meta-name-topic` |
| `visible-publication-date-matches-markup` | write-search | merged into `structured-data-matches-visible` |
| `article-markup-matches-page` | write-search | merged into `structured-data-matches-visible` |
| `representative-preview-image` | write-search | merged into `image-elements-and-lazy-loading` |
| `img-elements-with-real-src` | write-search | merged into `image-elements-and-lazy-loading` |
| `first-visible-image-not-lazy` | write-search | merged into `image-elements-and-lazy-loading` |
| `hreflang-only-real-alternates` | write-search | deleted: generic SEO basics a strong model already knows |
| `search-console-review-cadence` | write-search | kept, text extended |
| `traffic-drop-triage` | write-search | kept, text extended |
| `core-update-comparison-window` | write-search | kept |
| `post-publication-index-checks` | write-search | merged into `search-console-review-cadence` |
| `no-skill-edits-during-a-run` | write-search | kept |
| `log-causes-not-findings` | write-search | kept |
| `prefer-revising-rules-over-adding` | write-search | kept |
| `when-to-log-a-learning` | write-search | kept |
| `apply-accepted-learnings-at-brief` | write-search | kept |
| `skill-gap-promotion-threshold` | write-search | merged into `learning-promotion-thresholds` |
| `tool-bug-fix-with-behavior-test` | write-search | kept |
| `one-skill-change-per-root-cause` | write-search | merged into `learning-promotion-thresholds` |
| `revert-promotions-that-do-not-stick` | write-search | merged into `learning-promotion-thresholds` |
| `geo-effects-are-conditional` | write-search | kept, text extended |
| `google-ai-features-are-seo` | write-search | merged into `google-ai-feature-eligibility` (guide) |
| `google-ai-feature-eligibility` | write-search | kept, text extended |
| `google-no-style-length-chunking-requirement` | write-search | merged into `no-padding-no-ai-chunking` |
| `snippet-selection-and-controls` | write-search | kept, text extended |
| `no-faq-rich-results` | write-search | kept |
| `openai-search-crawler-controls` | write-search | merged into `audit-geo-crawler-allowlist` |
| `perplexity-crawler-facts` | write-search | merged into `audit-geo-crawler-allowlist` |
| `bing-discovery-and-ai-performance` | write-search | kept |
| `aeo-applicability-criteria` | write-search | merged into `classify-aeo-geo-applicability` |
| `geo-applicability-criteria` | write-search | merged into `classify-aeo-geo-applicability` |
| `measurement-surfaces` | write-search | kept |
| `google-must-crawl-to-read-controls` | write-search | kept |
| `valid-head-and-js-canonical` | write-search | merged into `canonical-is-a-hint` (guide) |
| `canonical-is-a-hint` | write-search | kept, text extended |
| `discover-large-image-thresholds` | write-search | merged into `visuals-google-preview-image-facts` (guide) |
| `core-web-vitals-thresholds` | write-search | kept |
| `language-detected-from-visible-text` | write-search | kept |
| `embedded-video-is-not-a-watch-page` | write-search | kept |
| `google-ignored-artifacts` | write-search | kept |
| `retired-google-features` | write-search | kept |
| `insights-are-prompts-not-verdicts` | write-search | kept |
| `search-console-vs-analytics` | write-search | merged into `traffic-drop-triage` |
| `third-party-seo-metrics-are-estimates` | write-search | kept |
| `recrawl-request-timing` | write-search | merged into `search-console-review-cadence` |
| `learning-entry-format` | write-search | kept, text extended |
| `learning-classes` | write-search | merged into `learning-entry-format` (guide) |
| `learning-status-lifecycle` | write-search | kept |

## Rules rewritten for owner conflicts (old → new)

### `opening-callout-and-h1` (was `callout-first-body-element`)

**Old:**

> The first body element is `> **Trả lọi nhanh:**`: 2–4 sentences giving a straight answer to the primary intent — no humor, no greeting, no heading.

**New:**

> Use exactly one H1. After frontmatter the body opens with exactly two things — the callout, then the sapo — and nothing else: the first body element is `> **Trả lời nhanh:**` with 2–4 sentences giving a straight answer to the primary intent, or one defining sentence plus at most 4 one-line question → answer bullets when the SERP shows ≥3 must-answer sub-intents (see callout-qa-form) — no humor, no greeting, no heading, because a heading would enter the table of contents, and never a second callout later.

### `sapo-default-and-jobs` (was `sapo-three-jobs`)

**Old:**

> Default the sapo to 2–3 paragraphs after the callout and before the first H2, doing three jobs: hình dung (one picture the reader can hold), giá của sự nhầm (what breaks if the wrong picture persists), and hợp đồng đi tiếp (what the piece will settle).

**New:**

> Default the sapo to 2–3 paragraphs after the callout and before the first H2, carrying why the reader needs this now and what the article settles (hợp đồng đi tiếp), plus giá của sự nhầm when it earns its place. Keep it orientation, not a table of contents or a second summary of the callout, and keep out restated answers, audience announcements, and heading-list previews.

### `sapo-trust-italic-optional-no-disclaimer` (was `sapo-trust-italic-optional-no-disclaimer`)

**Old:**

> Trust italic under the sapo is optional; with no first-hand material, do not add a public-docs disclaimer.

**New:**

> Trust italic under the sapo is optional and stays one line; never turn it into an access-date note or a "lưu ý minh bạch" paragraph (put a needed date once where the number lives — a table caption, the section heading, or the sentence stating the number), and with no first-hand material do not add a public-docs disclaimer.

### `first-hand-default-khong` (was `first-hand-default-khong`)

**Old:**

> Default first-hand experience to `không`: write from sources and analysis, and keep the missing-evidence marker wherever a claim would need first-hand material.

**New:**

> Default first-hand experience to `không`: write from sources and analysis. The missing-evidence marker is a private drafting aid — keep it in the draft and in notes, and in the article cut or rewrite the sentence that would need first-hand material, so no marker, placeholder, or "chưa có trải nghiệm" note ever reaches the reader.

