/**
 * Footer Component
 * Black background, full navigation links, spam-safe mailto link, disclaimers
 */
const config = require('../../data/site.config');

function renderFooter() {
  return `
  <footer class="site-footer" role="contentinfo">
    <div class="container">
      <div class="footer-top">
        <!-- Site Summary -->
        <div class="footer-brand">
          <div class="footer-brand-title">${config.siteName}</div>
          <p style="color: #D1D5DB; font-size: 0.92rem; line-height: 1.6; margin-bottom: 1rem;">
            Your independent guide to reported promo codes, family meal discounts, official rewards hacks, and live nutrition tracking for Panda Express orders.
          </p>
          <div style="font-size: 0.88rem;">
            <strong>Contact:</strong><br>
            <!-- Support Email (Non-clickable text) -->
            <span class="footer-contact-link" style="text-decoration: none; cursor: default; user-select: text; display: inline-block;">
              ${config.contactEmail}
            </span>
          </div>
          
          ${(() => {
            const validSocial = (config.socialLinks || []).filter(link => {
              try {
                const u = new URL(link.url);
                return (u.pathname !== '' && u.pathname !== '/') || u.search.length > 0;
              } catch {
                return false;
              }
            });
            if (validSocial.length === 0) return '';
            const iconMap = {
              facebook: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.89h-2.34v6.99C18.34 21.13 22 16.99 22 12z"/></svg>'
            };
            return `
              <div class="social-links" aria-label="Social media links">
                ${validSocial.map(s => `<a href="${s.url}" class="social-icon-btn" aria-label="${s.platform}" target="_blank" rel="noopener noreferrer">${iconMap[s.icon] || s.icon}</a>`).join('')}
              </div>
            `;
          })()}
        </div>

        <!-- Quick Navigation -->
        <div>
          <div class="footer-col-title" style="color: #FFFFFF; font-size: 1.05rem; font-weight: 700; margin-bottom: 0.75rem;">Navigation</div>
          <ul class="footer-links-list">
            <li><a href="/">Home Coupons</a></li>
            <li><a href="/panda-express-savings-calculator/">Savings Calculator</a></li>
            <li><a href="/panda-express-menu/">Panda Express Menu</a></li>
            <li><a href="/panda-express-nutrition/">Nutrition Calculator</a></li>
            <li><a href="/panda-express-orange-chicken/">Orange Chicken Guide</a></li>
            <li><a href="/beijing-beef/">Beijing Beef Guide</a></li>
            <li><a href="/panda-express-grilled-teriyaki/">Grilled Teriyaki Guide</a></li>
            <li><a href="/panda-express-cream-cheese/">Cream Cheese Rangoon Guide</a></li>
            <li><a href="/panda-express-black-pepper-steak/">Black Pepper Steak Guide</a></li>
            <li><a href="/panda-express-sweet-sour-chicken/">Sweet &amp; Sour Chicken Guide</a></li>
            <li><a href="/panda-express-string-bean-chicken/">String Bean Chicken Guide</a></li>
            <li><a href="/panda-express-chow-mein/">Chow Mein Guide</a></li>
          </ul>
        </div>

        <!-- Legal & Contact -->
        <div>
          <div class="footer-col-title" style="color: #FFFFFF; font-size: 1.05rem; font-weight: 700; margin-bottom: 0.75rem;">Information</div>
          <ul class="footer-links-list">
            <li><a href="/about-us/">About Us</a></li>
            <li><a href="/author/jeffery/">Author: Jeffery</a></li>
            <li><a href="/contact-us/">Contact Us</a></li>
            <li><a href="/disclaimer/">Disclaimer & Trademarks</a></li>
            <li><a href="/privacy-policy/">Privacy Policy</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© <span class="js-current-year">${config.currentYear}</span> ${config.siteName}. All rights reserved.</p>
        <p class="footer-disclaimer-text">
          ${config.independenceDisclaimer}
        </p>
      </div>
    </div>
  </footer>
  `;
}

module.exports = renderFooter;
