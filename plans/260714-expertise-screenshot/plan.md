---
title: 'Expertise Screenshot Fidelity'
description: 'Match the homepage expertise block to the supplied heading, code icon, and five-chip reference while preserving the topics content below.'
status: completed
priority: P2
effort: 1h
branch: feature/namethatui-site-redesign
tags: [frontend, feature]
blockedBy: []
blocks: []
created: 2026-07-14
---

# Expertise Screenshot Fidelity

## Overview

Refine only the homepage expertise/topics panel. Render a semantic “Chuyên môn” heading with a small cobalt code/brackets icon, then five monospace chips in the approved order. Preserve “Chủ đề chính” and its existing topic list below.

## Phase

| Phase                                                 | Status    | Effort |
| ----------------------------------------------------- | --------- | ------ |
| [Match expertise screenshot](./phase-01-expertise.md) | Completed | 1h     |

## Dependencies

- Existing `Author.expertise` array remains the content source; no schema change.
- Reuse semantic color, typography, border, radius, spacing, and shadow tokens from `src/styles/tokens.css`.
- No new dependency, asset, token, route, or component unless implementation proves the inline markup materially harms clarity.

## Acceptance Criteria

- Heading reads “Chuyên môn” and uses correct heading hierarchy with a decorative, accessibility-hidden cobalt code/brackets icon.
- Chips appear in this exact order: Facebook Ads, Google Ads, Tiktok Ads, AI & Automation, Vibe Coding.
- Chips use the existing monospace and chip/card styling language and wrap without horizontal overflow on narrow viewports.
- Existing “Chủ đề chính” heading and topic content remain visible and unchanged.
- Focused author unit tests and homepage E2E assertions pass; mobile and desktop visual checks match the supplied reference.
