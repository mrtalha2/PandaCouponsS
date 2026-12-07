const config = require('../../data/site.config');
const authorsData = require('../../data/authors.json');

function renderAuthor() {
  const author = (authorsData.authors || []).find(a => a.isActive && a.name) || {
    id: 'jeffery',
    name: 'Jeffery',
    role: 'Deals & Consumer Research Writer',
    credentials: 'Restaurant Promo & Menu Pricing Analyst',
    bio: 'Jeffery writes about restaurant deals and promo codes for Panda Express Coupons. He focuses on explaining offer terms in plain language, including minimum orders, location limits and why a code may fail.',
    url: '/author/jeffery/',
    publishedDate: '2026-09-01'
  };

  const canonicalPath = author.url || '/author/jeffery/';
  const authorUrl = `${config.domain}${canonicalPath}`;

  const breadcrumbs = [
    { label: 'Home', url: '/' },
    { label: 'About Us', url: '/about-us/' },
    { label: author.name, url: canonicalPath }
  ];

  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "dateCreated": `${author.publishedDate || '2026-09-01'}T08:00:00-07:00`,
    "mainEntity": {
      "@type": "Person",
      "name": author.name,
      "description": author.bio,
      "jobTitle": author.role,
      "url": authorUrl,
      "worksFor": {
        "@type": "Organization",
        "name": config.siteName,
        "url": config.domain
      }
    }
  };

  const content = `
  <section class="subpage-photo-banner">
    <div class="subpage-banner-mask"></div>
    <div class="container relative-z">
      <div class="dish-hero-kicker">AUTHOR PROFILE</div>
      <h1 class="dish-hero-title">${author.name}</h1>
      <p class="dish-hero-subtitle">
        ${author.role} &bull; Published ${author.publishedDate || '2026-09-01'} &bull; Updated {{MONTH_YEAR}}
      </p>
    </div>
  </section>

  <div class="container" style="padding-top: 3rem; padding-bottom: 4rem; max-width: 860px;">
    <section class="author-profile-card" aria-labelledby="author-bio-heading" style="margin-bottom: 2.5rem;">
      <div class="author-avatar" aria-hidden="true">✍️</div>
      <div>
        <h2 id="author-bio-heading" style="margin-top: 0; margin-bottom: 0.25rem;">About ${author.name}</h2>
        <p style="font-size: 0.9rem; font-weight: 700; color: #C8102E; margin-bottom: 0.75rem;">${author.role}</p>
        <p style="font-size: 1.05rem; line-height: 1.75; margin-bottom: 0;">
          ${author.bio}
        </p>
      </div>
    </section>

    <section class="section-border" style="padding: 2rem 0;">
      <h2>What ${author.name} Covers</h2>
      <p style="font-size: 1.02rem; line-height: 1.75;">
        Every guide aims to cut out fake promo clutter by labeling offers clearly as tested by us, user reported, unconfirmed, or expired. Rather than promising universal discounts, each listing documents minimum cart rules, regional franchise limits, and practical alternatives like Panda Rewards.
      </p>
      <div style="display: flex; flex-wrap: wrap; gap: 1rem; margin-top: 1.25rem;">
        <a href="/" class="btn btn-hero-primary">Browse Active Coupon Codes &rarr;</a>
        <a href="/panda-express-savings-calculator/" class="btn btn-outline">Savings Calculator</a>
        <a href="/panda-express-menu/" class="btn btn-outline">Menu &amp; Prices</a>
      </div>
    </section>

    <section class="section-border" style="padding: 2rem 0;">
      <h2>Editorial Corrections</h2>
      <p style="font-size: 1rem; line-height: 1.75; margin-bottom: 0;">
        Spotted a changed promo rule or an expired discount? Email our editorial desk at <span style="font-weight: 700; color: #C8102E; user-select: text; cursor: default;">${config.contactEmail}</span> and ${author.name} will review and update the listing.
      </p>
    </section>
  </div>
  `;

  return {
    title: `${author.name} – Author & Promo Code Writer | Panda Express Coupons`,
    description: `Read ${author.name}'s author profile on Panda Express Coupons. He covers verified promo codes, offer terms, minimum orders, location limits, and checkout tips.`,
    canonicalPath,
    content,
    breadcrumbs,
    schemaJson: [profileSchema]
  };
}

module.exports = renderAuthor;
