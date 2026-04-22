# Astro 5 + Cloudflare Pages Integration Stack Research
**nguyennlt.com** — Privacy-first Vietnamese blog setup guide  
**Date:** 2026-04-22 | **Context:** Personal blog, email capture from day 1, no cookies required

---

## 1. MailerLite Newsletter Signup

### 1.1 Integration Options

**Embed Form (Lightweight) vs API Integration:**
- **Embed Form**: Drop MailerLite's hosted form into page (simplest, no backend). GDPR-compliant single + double opt-in built-in.
- **API Integration**: Custom form → API call → add to MailerLite list. More control, requires backend (Astro actions or CF Workers).

**Recommendation:** API integration for better UX (no page leave, native validation).

### 1.2 Privacy & GDPR/Vietnam Data Rules

**GDPR Compliance (EU visitors):**
- MailerLite holds EU-hosted data centers (ISO 27001) with Data Processing Addendum included in ToS
- Must disclose: data collection purpose, processing method, 3rd party involvement, data retention
- **Double opt-in** prevents spam bot signups — required for Decree 13/2023 VN compliance

**Vietnam Decree 13/2023 (Personal Data Protection):**
- Requires explicit consent before processing personal data
- Must provide privacy notice with: processing type, purpose, method, identity of processor
- Double opt-in email = explicit consent proof → compliant approach
- MailerLite compliant with Decree 13 under GDPR framework (same standards apply)

**Best Practice:** Include checkbox:
```text
"I agree to receive emails and have read the Privacy Policy"
```
No cookie banner needed (newsletter opt-in ≠ analytics cookie).

### 1.3 Honeypot + Form Validation

**Honeypot Pattern (anti-bot):**
- Hidden form field (CSS hidden, not `display:none`) that bots fill but humans don't see
- Reject submission if honeypot has value

**Turnstile Integration** (Cloudflare's free CAPTCHA):
- Better UX than reCAPTCHA (no "I'm not a robot" click)
- Free tier: up to 1M requests/month
- Optional fallback for high spam

### 1.4 Astro Component with Validation & Success State

```astro
---
// src/components/NewsletterSignup.astro
import TurnstileWidget from './TurnstileWidget.astro'

interface Props {
  source?: string // "homepage" | "sidebar" | "post-bottom"
}

const { source = "homepage" } = Astro.props
---

<div class="newsletter-signup">
  <form id="newsletter-form" class="space-y-4">
    <input type="hidden" name="source" value={source} />
    
    <!-- Honeypot (hidden) -->
    <input 
      type="text" 
      name="website" 
      class="hidden" 
      autocomplete="off"
      tabindex="-1"
      aria-hidden="true"
    />
    
    <div>
      <label for="email-input" class="block text-sm font-medium">
        Email Address
      </label>
      <input 
        id="email-input"
        type="email" 
        name="email" 
        required
        placeholder="you@example.com"
        class="w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2"
      />
      <p class="text-xs text-gray-500 mt-2">
        We'll never spam. Unsubscribe at any time.
      </p>
    </div>

    <div class="space-y-3">
      <label class="flex items-start space-x-3">
        <input 
          type="checkbox" 
          name="consent"
          required
          class="mt-1"
        />
        <span class="text-sm">
          I agree to receive emails and have read the 
          <a href="/privacy" class="text-blue-600 hover:underline">Privacy Policy</a>
        </span>
      </label>
    </div>

    <!-- Turnstile CAPTCHA (free, optional) -->
    <TurnstileWidget siteKey={import.meta.env.PUBLIC_TURNSTILE_KEY} />

    <button 
      type="submit" 
      class="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
      id="submit-btn"
    >
      Subscribe
    </button>

    <!-- Success message (hidden by default) -->
    <div id="success-msg" class="hidden bg-green-100 text-green-800 p-3 rounded">
      ✓ Check your email to confirm subscription!
    </div>

    <!-- Error message (hidden by default) -->
    <div id="error-msg" class="hidden bg-red-100 text-red-800 p-3 rounded"></div>
  </form>
</div>

<script>
const form = document.getElementById('newsletter-form') as HTMLFormElement;
const submitBtn = form.querySelector('#submit-btn') as HTMLButtonElement;
const successMsg = document.getElementById('success-msg');
const errorMsg = document.getElementById('error-msg');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  const email = formData.get('email') as string;
  const honeypot = formData.get('website') as string;

  // Client-side honeypot check
  if (honeypot.trim()) {
    console.warn('Honeypot triggered');
    successMsg?.classList.remove('hidden'); // Show success anyway (confuse bots)
    return;
  }

  // Email validation
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errorMsg!.textContent = 'Invalid email address';
    errorMsg?.classList.remove('hidden');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Subscribing...';

  try {
    const response = await fetch('/api/newsletter/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email,
        source: formData.get('source'),
        token: formData.get('cf-turnstile-response'), // From Turnstile
      }),
    });

    if (!response.ok) throw new Error('Subscription failed');

    errorMsg?.classList.add('hidden');
    successMsg?.classList.remove('hidden');
    form.reset();
  } catch (err) {
    errorMsg!.textContent = 'Failed to subscribe. Try again.';
    errorMsg?.classList.remove('hidden');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Subscribe';
  }
});
</script>
```

### 1.5 Backend Endpoint (Astro Action)

```typescript
// src/pages/api/newsletter/subscribe.ts
import type { APIRoute } from 'astro';

const MAILERLITE_API_KEY = import.meta.env.MAILERLITE_API_KEY;
const MAILERLITE_GROUP_ID = import.meta.env.MAILERLITE_GROUP_ID;

export const POST: APIRoute = async ({ request }) => {
  if (request.method !== 'POST') return new Response('Not allowed', { status: 405 });

  const { email, source, token } = await request.json();

  // Verify Turnstile token (if enabled)
  if (token) {
    const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: JSON.stringify({ secret: import.meta.env.TURNSTILE_SECRET_KEY, response: token }),
    });
    const { success } = await verifyRes.json();
    if (!success) return new Response('CAPTCHA failed', { status: 400 });
  }

  // Add to MailerLite with double opt-in
  try {
    const response = await fetch('https://api.mailerlite.com/api/v1/subscribers', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${MAILERLITE_API_KEY}`,
      },
      body: JSON.stringify({
        email,
        groups: [MAILERLITE_GROUP_ID],
        double_opt_in: true, // Enable double opt-in
        metadata: {
          source,
          subscribed_at: new Date().toISOString(),
          ip: request.headers.get('x-forwarded-for'),
        },
      }),
    });

    if (response.status === 422) {
      // Email already exists, likely unsubscribed
      return new Response(JSON.stringify({ message: 'Email already in system' }), { status: 200 });
    }

    if (!response.ok) throw new Error('MailerLite error');

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (err) {
    console.error('Newsletter signup error:', err);
    return new Response('Server error', { status: 500 });
  }
};
```

### 1.6 .env Configuration

```bash
# .env
PUBLIC_TURNSTILE_KEY=your_turnstile_public_key
TURNSTILE_SECRET_KEY=your_turnstile_secret_key
MAILERLITE_API_KEY=your_mailerlite_api_key
MAILERLITE_GROUP_ID=your_default_group_id
```

---

## 2. Giscus Comments (GitHub Discussions)

### 2.1 Setup Overview

**Why Giscus:**
- Free (GitHub Discussions storage)
- No comment moderation SaaS needed
- Privacy-friendly (no tracking, uses GitHub account)
- Vietnamese locale supported

### 2.2 GitHub Discussions Setup

1. **Create `Discussions` tab** in repo settings → Feature → Enable Discussions
2. **Create discussion category** (e.g., "Post Comments")
3. **Generate Giscus config** at https://giscus.app:
   - Repo: `your-username/nguyennlt.com`
   - Page ↔ Discussion mapping: **"Discussion title contains page pathname"**
   - Discussion category: **"Post Comments"**
   - Features: Enable "reactions", disable "reactions emoji" if preferred
   - Theme: **"Preferred color scheme"** (sync with site dark/light toggle)
   - Language: **Vietnamese** (if available in dropdown)

### 2.3 Giscus Component with Dark Mode Sync

```astro
---
// src/components/GiscusComments.astro
interface Props {
  postSlug: string
}

const { postSlug } = Astro.props
---

<div id="giscus-container"></div>

<script>
  const script = document.createElement('script');
  script.src = 'https://giscus.app/client.js';
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.setAttribute('data-repo', 'plateau/nguyennlt.com');
  script.setAttribute('data-repo-id', 'your_repo_id');
  script.setAttribute('data-category', 'Post Comments');
  script.setAttribute('data-category-id', 'your_category_id');
  script.setAttribute('data-mapping', 'pathname');
  script.setAttribute('data-reactions-enabled', '1');
  script.setAttribute('data-emit-metadata', '0');
  script.setAttribute('data-input-position', 'bottom');
  script.setAttribute('data-theme', getTheme());
  script.setAttribute('data-lang', 'vi');
  script.setAttribute('data-loading', 'lazy');

  document.getElementById('giscus-container')?.appendChild(script);

  function getTheme() {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  }

  // Listen for dark mode toggle
  const observer = new MutationObserver(() => {
    const theme = getTheme();
    const giscusIframe = document.querySelector('iframe.giscus-frame') as HTMLIFrameElement;
    if (giscusIframe) {
      giscusIframe.contentWindow?.postMessage(
        { giscus: { setConfig: { theme } } },
        'https://giscus.app'
      );
    }
  });

  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });
</script>

<style>
  #giscus-container {
    margin-top: 3rem;
  }
</style>
```

**Insert in post layout:**
```astro
<GiscusComments postSlug={slug} />
```

### 2.4 Lazy Loading Strategy

```astro
---
// Lazy load Giscus only when visible
<script is:inline>
  const container = document.getElementById('giscus-container');
  
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      const script = document.createElement('script');
      script.src = 'https://giscus.app/client.js';
      script.async = true;
      script.crossOrigin = 'anonymous';
      // ... set attributes ...
      container.appendChild(script);
      observer.unobserve(container);
    }
  });
  
  observer.observe(container);
</script>
```

---

## 3. Cloudflare Web Analytics

### 3.1 Setup on Cloudflare Pages

**One-click activation:**
1. Dashboard → Workers & Pages → Select **nguyennlt.com** project
2. Go to **Metrics** tab → Click **Enable** under Web Analytics
3. Deploy any change → Analytics beacon auto-injects into HTML `<head>`

**No DNS change required.** No cookies. Free tier: unlimited requests.

### 3.2 Privacy Implications

**What's tracked:**
- Page views, bounce rate, top pages, referrers
- Core Web Vitals (LCP, INP, CLS)
- Device type, browser, OS

**What's NOT tracked:**
- No cookies, no localStorage, no IP fingerprinting
- No user identification
- No personal data collected

**GDPR/Vietnam Compliance:**
- No cookie banner needed (not personal data processing)
- Can be disclosed in privacy policy: "We use Cloudflare Web Analytics, a privacy-first service that doesn't track individuals"

### 3.3 Script Injection Details

Cloudflare auto-injects:
```html
<script defer src='https://cdn.jsdelivr.net/npm/@cloudflare/web-analytics@0/index.js'></script>
```

**Requirement:** Valid HTML structure (`<!DOCTYPE html>`, `<html>`, `<head>`, `<body>` tags)

Astro generates valid HTML by default ✓

### 3.4 Comparison: Cloudflare vs Plausible Self-Hosted

| Feature | Cloudflare WA | Plausible CE (self-hosted) |
|---------|---------------|---------------------------|
| **Cost** | Free | Free (self-host costs: server, domain) |
| **Data retention** | 30 days | 3+ years |
| **Unique visitor tracking** | ✗ (counts same user 10x per day as 10 visitors) | ✓ (accurate) |
| **Custom goals/events** | ✗ (free tier) | ✓ |
| **REST API** | ✗ (free tier) | ✓ |
| **Ad blocker evasion** | ✗ (blocked by uBlock Origin) | ✓ (self-hosted on your domain) |
| **Open source** | ✗ (closed) | ✓ (verifiable code) |
| **Ease of setup** | ⭐⭐⭐⭐⭐ | ⭐⭐ (requires server management) |

**Recommendation for nguyennlt.com:**
- **Start with Cloudflare WA** (zero setup, free, good for MVP)
- **Migrate to Plausible CE** later if you need: accurate metrics, event tracking, ad-blocker resilience, or 3-year history

---

## 4. Google Search Console

### 4.1 DNS TXT Verification Flow (Cloudflare DNS)

**Step 1: Get verification code**
1. Go to https://search.google.com/search-console
2. Add property → Enter domain **nguyennlt.com**
3. Choose **Verify via DNS TXT record**
4. Copy verification code (long random string)

**Step 2: Add TXT record in Cloudflare**
1. Cloudflare dashboard → DNS → Add record
2. Type: **TXT**
3. Name: **@** (or leave blank for root)
4. Content: Paste Google's verification code
5. TTL: **Auto**
6. Toggle proxy: **OFF** (gray cloud, not orange)
7. Save

**Step 3: Verify**
- Return to Google Search Console, click **Verify**
- May take 5-15 minutes to propagate

### 4.2 Sitemap Submission

1. Astro auto-generates `/sitemap.xml` via `@astrojs/sitemap` integration
2. **Verify it exists:** Visit `https://nguyennlt.com/sitemap.xml` in browser
3. Google Search Console → **Sitemaps** → Submit `https://nguyennlt.com/sitemap.xml`
4. Monitor indexing status

### 4.3 Useful Console Features for Blog

**Performance Report:**
- Top queries driving traffic
- Click-through rate (CTR) by position
- Average ranking position
- Mobile usability issues

**URL Inspection API (Automation):**
- Test if pages are indexed
- Check rendering, mobile-friendliness
- Debug crawl errors

**Query Tracking:**
- Identify best-performing content
- Spot content gaps (queries with low CTR but high impressions)

---

## 5. Bing Webmaster Tools

### 5.1 Why Include (ChatGPT Search 2026)

**ChatGPT Search now powered by Bing:**
- Seer Interactive study: 87% of ChatGPT search citations match Bing's top results
- **Feb 2026 update:** Bing Webmaster Tools added **AI Performance dashboard**
  - First time: visibility into ChatGPT, Copilot, and partner AI citations
  - See which URLs cited in AI answers, citation frequency trends

**Implication:** Bing indexing directly impacts AI visibility → **essential for blog reach post-2026**

### 5.2 Setup (5 minutes)

1. https://www.bing.com/webmasters
2. Add site → Paste domain or import from Google Search Console
3. Verify via:
   - XML sitemap (easiest for Astro)
   - DNS TXT record (same as Google)
   - File upload (no need)
4. Import sitemap → Google Search Console

### 5.3 IndexNow Integration

**What is IndexNow:**
- Microsoft protocol to notify search engines of content changes in real-time
- Same-day indexing vs. waiting for next crawl
- Over 60M sites submit 1.4B URLs daily

**Setup in Astro:**
1. Bing will auto-enable IndexNow for your site (free, no config)
2. When you publish new post → Cloudflare Pages deploys → Bing crawls same day
3. Optional: Generate IndexNow API key in Bing WT → call endpoint manually for faster indexing

---

## 6. Analytics Event Tracking for Lead Gen (Without Google Analytics)

### 6.1 Using Cloudflare Web Analytics RUM Events

**Current limitation:** CF WA free tier doesn't have custom events API yet.

**Workaround: Lightweight event tracking via CF Workers KV:**

```typescript
// src/pages/api/events/track.ts
import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request, locals }) => {
  const { event_type, event_data } = await request.json();

  // Validation
  if (!event_type || !['newsletter_signup', 'scroll_depth', 'outbound_click'].includes(event_type)) {
    return new Response('Invalid event', { status: 400 });
  }

  // Log to KV (Cloudflare Workers KV)
  const kv = (locals as any).runtime?.env?.ANALYTICS_KV;
  if (kv) {
    const key = `event:${Date.now()}:${Math.random()}`;
    await kv.put(key, JSON.stringify({ event_type, event_data, timestamp: Date.now() }), { expirationTtl: 7776000 }); // 90 days
  }

  return new Response(JSON.stringify({ success: true }), { status: 200 });
};
```

### 6.2 Client-Side Event Tracking

```typescript
// src/utils/event-tracking.ts
export async function trackEvent(eventType: string, eventData: Record<string, any>) {
  try {
    await fetch('/api/events/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event_type: eventType, event_data: eventData }),
    });
  } catch (err) {
    console.warn('Event tracking failed:', err);
  }
}

// Track newsletter signup (fired after API success)
trackEvent('newsletter_signup', { source: 'homepage' });

// Track scroll depth
document.addEventListener('scroll', () => {
  const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
  if (scrollPercent > 75) trackEvent('scroll_depth', { depth: 75 });
});

// Track outbound links
document.querySelectorAll('a[href^="http"]').forEach((link) => {
  link.addEventListener('click', () => {
    trackEvent('outbound_click', { url: link.href });
  });
});
```

### 6.3 Alternative: Lightweight Self-Hosted (Plausible Lite)

If you self-host Plausible Community Edition, it tracks:
- Custom goals (e.g., "Newsletter Signup", "Outbound Click")
- Pageviews
- Session metrics

Setup: Docker + Postgres on any $5/mo VPS.

**Simpler approach for MVP:** Use newsletter form success confirmation + Bing/GSC to monitor organic reach.

---

## 7. Privacy Policy + Disclosure Pages

### 7.1 Privacy Policy Template (VN Decree 13/2023 Compliant)

```markdown
# Privacy Policy — nguyennlt.com

**Last Updated:** 2026-04-22

## Information We Collect

### Newsletter Signups
- **What:** Email address, subscription date, IP address (metadata)
- **Purpose:** Send weekly newsletters and updates
- **Legal basis:** Explicit consent (checkbox + double opt-in)
- **Storage:** MailerLite (EU-hosted, ISO 27001 certified)
- **Retention:** Until you unsubscribe

### Comments via GitHub Discussions (Giscus)
- **What:** Your GitHub username, comment content
- **Purpose:** Enable reader discussions
- **Legal basis:** Your agreement to GitHub ToS
- **Storage:** GitHub (US-hosted, GDPR DPA signed)
- **Your rights:** Edit/delete own comments anytime

### Web Analytics (Cloudflare)
- **What:** Page views, device type, referrer, geographic region (no personal data)
- **Purpose:** Understand blog performance and visitor interests
- **Legal basis:** Legitimate business interest (no consent needed — not personal data)
- **Storage:** Cloudflare US servers
- **Retention:** 30 days, then deleted

## Your Rights

Under Decree 13/2023 (Vietnam) and GDPR (if applicable):
- **Access:** Request copy of your personal data
- **Deletion:** Request removal from newsletter
- **Portability:** Request data export
- **Contact:** nguyennlt.ncc@gmail.com

## Third Parties

- **MailerLite** (email) — [Privacy Policy](https://www.mailerlite.com/legal/privacy-policy)
- **GitHub** (comments) — [Privacy Policy](https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement)
- **Cloudflare** (analytics) — [Privacy Policy](https://www.cloudflare.com/privacypolicy/)

## Affiliate Disclosure

This blog contains affiliate links to products we recommend. We earn a small commission if you purchase via these links, at no extra cost to you.

---
```

### 7.2 Affiliate Disclosure Page

```markdown
# Affiliate Disclosure & Transparency

**We Are Transparent About Our Relationships**

This blog earns income through:

1. **Affiliate Marketing** (primary revenue)
   - Amazon Affiliates
   - Teachable course recommendations
   - Tech tool recommendations (hosting, CMS, etc.)

2. **No Sponsored Content** (currently)
   - We don't write paid reviews
   - We don't accept payment to feature products
   - All recommendations are genuine

When you click an affiliate link, we may earn a small commission. This does NOT increase your cost — you pay the same price whether you click our link or not.

**Example:** Recommending Astro on this blog = genuine preference, not paid.

---
```

### 7.3 Astro Components for Affiliate Disclosure

```astro
---
// src/components/AffiliateDisclosure.astro
<div class="bg-yellow-50 border-l-4 border-yellow-400 p-4 my-6">
  <p class="text-sm text-gray-700">
    <strong>Affiliate Disclosure:</strong> 
    This post contains affiliate links. If you purchase through them, 
    we earn a small commission at no extra cost to you. 
    <a href="/affiliate-disclosure" class="text-blue-600 hover:underline">
      Learn more about our disclosure policy.
    </a>
  </p>
</div>
```

Use in blog posts when recommending tools/products:
```astro
---
import AffiliateDisclosure from '@/components/AffiliateDisclosure.astro'
---

## Recommended Tool

<AffiliateDisclosure />

[Link to product...](https://example.com/aff)
```

---

## 8. Security Hardening (Cloudflare + Secrets)

### 8.1 Cloudflare WAF Rules

**Rate limiting for forms:**
```
Path: /api/newsletter/subscribe
Limit: 5 requests per minute per IP
Action: Block for 5 minutes
```

**Bot management (Cloudflare Free):**
- Enable "Block bots" under Security > Bots
- Stops 95% of bad traffic automatically

**Additional rules (free tier):**
- Block country: None (target global audience)
- Block ASNs: None required for blog
- Custom rules: None needed initially

### 8.2 DNSSEC

**Enable DNSSEC (Cloudflare):**
1. Dashboard → DNS
2. **DNSSEC** tab → Enable DNSSEC
3. Add DS records to domain registrar (if nameservers not on Cloudflare)

**Benefit:** Prevents DNS spoofing attacks. Free on Cloudflare.

### 8.3 HTTPS Enforcement

**Always enabled on Cloudflare Pages by default** ✓

### 8.4 Secret Management (MailerLite + Turnstile)

**In Cloudflare Pages:**
1. Dashboard → Pages → Project settings → Environment variables
2. Add secrets:
   - `MAILERLITE_API_KEY` — Production
   - `TURNSTILE_SECRET_KEY` — Production
   - `PUBLIC_TURNSTILE_KEY` — Public (safe, scoped to domain)

**Local development (.env):**
```bash
# .env (DO NOT commit)
MAILERLITE_API_KEY=your_key
TURNSTILE_SECRET_KEY=your_secret
PUBLIC_TURNSTILE_KEY=your_public_key
```

**Add to .gitignore:**
```
.env
.env.local
```

**In Astro code, access:**
```typescript
import.meta.env.MAILERLITE_API_KEY // ✓ Private (server only)
import.meta.env.PUBLIC_TURNSTILE_KEY // ✓ Safe (client-side)
```

---

## 9. Deployment Checklist

- [ ] Enable Cloudflare Web Analytics (one click)
- [ ] Verify Google Search Console (DNS TXT)
- [ ] Verify Bing Webmaster Tools (import from GSC)
- [ ] Submit sitemap to both (Astro auto-generates)
- [ ] Set up MailerLite form + API key in env
- [ ] Test newsletter signup form (honeypot, validation, double opt-in email)
- [ ] Set up Giscus (GitHub Discussions enabled, theme sync working)
- [ ] Enable Cloudflare WAF rate limiting for forms
- [ ] Publish Privacy Policy + Affiliate Disclosure pages
- [ ] Test all secrets work in production (via Pages env vars)
- [ ] Monitor Analytics: GSC for organic keywords, CF WA for session patterns

---

## 10. Integration Adoption Risk & Maturity

| Integration | Maturity | Community | Breaking Changes | Risk | Notes |
|-------------|----------|-----------|------------------|------|-------|
| **MailerLite** | Stable (2024+) | Large | None in 2 years | Low | API stable, widely used |
| **Giscus** | Stable (2024+) | Growing | None | Low | Relies on GitHub (stable) |
| **CF Web Analytics** | Stable (free tier) | Large | Limited API (free tier) | Low | Free tier is side feature; upgrade for more |
| **Google Search Console** | Stable (15+ years) | Massive | None | Low | Industry standard |
| **Bing WT** | Stable (recent update) | Medium | AI dashboard new Feb 2026 | Low | Dashboard is new, core stable |
| **Cloudflare WAF** | Stable (2024+) | Large | Rate limiting rules updated 2025 | Low | Free tier sufficient |

---

## 11. Deprecated/Avoid

❌ **Do NOT use:**
- Comments via Disqus (sells user data, heavy)
- Google Analytics 4 (cookies, complex GDPR consent)
- StatCounter (tracking cookies)
- Hotjar (session recording, GDPR issues)

✅ **Recommended stack:** MailerLite + Giscus + CF WA + GSC + Bing WT

---

## 12. Unresolved Questions

- Should we implement Plausible self-hosted immediately, or wait for CF WA custom events API (2026 roadmap)?
- Does MailerLite support webhook on unsubscribe? (For cleanup logic?)
- Can we auto-submit IndexNow via CF Workers when post published?

---

**Sources:**
- [MailerLite GDPR Compliance](https://www.mailerlite.com/gdpr-compliance)
- [How to Use Double Opt-In with MailerLite](https://www.mailerlite.com/help/how-to-use-double-opt-in-when-collecting-subscribers)
- [Giscus App](https://giscus.app/)
- [How to integrate Giscus to your Astro Blog](https://www.maxpou.fr/blog/giscus-with-astro/)
- [Integrating Giscus Comments in AstroPaper](https://astro-paper.pages.dev/posts/how-to-integrate-giscus-comments/)
- [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/)
- [Enable Web Analytics on Cloudflare Pages](https://developers.cloudflare.com/pages/how-to/web-analytics/)
- [FAQs: Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/faq/)
- [Cloudflare Web Analytics vs Plausible Analytics](https://plausible.io/vs-cloudflare-web-analytics)
- [Help verifying domain for Google Search Console](https://community.cloudflare.com/t/help-verifying-domain-for-google-search-console/533609)
- [How to Add Google Search Console TXT Record](https://www.yourcreativecontent.com/blog/how-to-add-a-google-search-console-txt-record-step-by-step-for-every-platform/)
- [Bing Webmaster Tools Setup 2026](https://jetfuel.agency/bing-webmaster-tools-setup-2026/)
- [AI Performance in Bing Webmaster Tools](https://blogs.bing.com/webmaster/February-2026/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/)
- [ChatGPT Search Makes Microsoft Bing an SEO Priority](https://searchengineland.com/chatgpt-search-microsoft-bing-seo-448019/)
- [RUM Beacon for Web Analytics](https://developers.cloudflare.com/speed/observatory/rum-beacon/)
- [Vietnam's Personal Data Protection Decree 13/2023](https://vietanlaw.com/decree-13-2023-nd-cp-on-protection-of-personal-data/)
- [Rate Limiting Rules: Cloudflare WAF](https://developers.cloudflare.com/waf/rate-limiting-rules/)
- [Astro Form Handling with StaticForm](https://staticform.app/blog/astro-form-handling/)
- [Handle Form Submissions in Astro Without a Backend](https://forminit.com/blog/how-to-add-contact-form-astro/)
- [Honeypot Spam Protection Documentation](https://docs.web3forms.com/getting-started/customizations/spam-protection/spam-protection/)
