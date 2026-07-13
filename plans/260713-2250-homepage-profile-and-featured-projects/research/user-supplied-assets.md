---
type: research
title: "User-supplied homepage media manifest"
date: 2026-07-13
status: verified
---

# User-Supplied Homepage Media Manifest

## Summary

Authoritative implementation inputs supplied and approved in the conversation. Sources were verified locally by hash/dimensions; machine-local clipboard paths are intentionally not persisted. If an attachment is unavailable at Phase 1 preflight, stop and request reattachment rather than substitute media.

## Media

| Role | Source | SHA-256 | Source dimensions | Repository output |
|---|---|---|---:|---|
| Nguyễn NLT avatar | Conversation attachment | `7d40280ad6d8c673a40de97675565d12c46530ef10d9a1401263b04e884b050a` | 2048×2048 | `public/images/profile/nguyen-nlt.webp` |
| MultiClaude | Conversation attachment | `39d35a1040d5b8587f67d9123852e0596f3c2e16482e0cc4951635eaa06791b5` | 2032×1077 | `public/images/projects/multiclaude.webp` |
| Sapo MCP | Conversation attachment | `b84d3be6b883407b2589a439e578ae4237b620e7a0688556feaa039c9ad64aa0` | 646×349 | `public/images/projects/sapo-mcp.webp` |
| Pancake MCP | Conversation attachment | `0650d7b73b4e549bb229f725de2d4b24bc3c07cfc5db507824d0f4ff27f9cbf5` | 1218×745 | `public/images/projects/pancake-mcp.webp` |
| GoClaw | Conversation attachment | `f5432a4590c234d049aeea5e761c7d4d8ec950207df72ed077acda88173e5d6a` | 1408×768 | `public/images/projects/goclaw.webp` |

## Project Destinations

| Project | Approved URL |
|---|---|
| GoClaw | `https://github.com/nextlevelbuilder/goclaw` |
| MultiClaude | `https://github.com/nguyennguyenit/MultiClaude` |
| Sapo MCP | `https://sapo-mcp-overview.pages.dev/` |
| Pancake MCP | `https://pancake-pos-mcp-overview.pages.dev/` |

## Verification Notes

- Source hashes and dimensions were measured locally before plan creation.
- Avatar already contains the visible Vietnam flag graphic; do not add a second badge.
- Screenshots have mixed aspect ratios; use contained rendering and preserve all meaningful text/UI.
- No GoClaw overview URL was supplied; the explicitly approved repository URL is authoritative.

## Unresolved Questions

None.
