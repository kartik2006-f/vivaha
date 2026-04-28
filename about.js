/* ========================================
   ABOUT PAGE
   ======================================== */

function renderAboutPage() {
    return `
    <div class="page page-transition">
        <section class="page-hero about-hero">
            <div class="container">
                <span class="section-tag">Our Story</span>
                <h1>About Vivāha</h1>
                <p>India's most trusted wedding marketplace — connecting dreams with the perfect celebrations</p>
            </div>
        </section>

        <!-- Story Section -->
        <section class="section">
            <div class="container">
                <div class="about-story fade-in-up">
                    <div>
                        <span class="section-tag">Since 2024</span>
                        <h2 style="font-size:var(--fs-3xl);margin-bottom:var(--space-lg)">Making Indian Weddings Effortless</h2>
                        <p style="margin-bottom:var(--space-lg);line-height:var(--lh-relaxed)">
                            Vivāha was born from a simple idea: planning an Indian wedding shouldn't be stressful. 
                            We witnessed countless couples struggling to find reliable vendors, compare prices, and coordinate 
                            with multiple service providers. That's when we decided to build a platform that makes 
                            the entire process seamless, transparent, and enjoyable.
                        </p>
                        <p style="margin-bottom:var(--space-lg);line-height:var(--lh-relaxed)">
                            Today, Vivāha connects over 25,000 couples with 5,000+ verified wedding professionals 
                            across 50+ cities in India. From photographers in Mumbai to caterers in Lucknow, 
                            from decorators in Jaipur to makeup artists in Delhi — we bring India's finest 
                            wedding talent to your fingertips.
                        </p>
                        <div style="display:flex;gap:var(--space-xl)">
                            <div>
                                <div style="font-family:var(--font-heading);font-size:var(--fs-2xl);font-weight:var(--fw-bold);color:var(--gold)">5,000+</div>
                                <div style="font-size:var(--fs-sm);color:var(--text-muted)">Verified Vendors</div>
                            </div>
                            <div>
                                <div style="font-family:var(--font-heading);font-size:var(--fs-2xl);font-weight:var(--fw-bold);color:var(--gold)">25,000+</div>
                                <div style="font-size:var(--fs-sm);color:var(--text-muted)">Happy Couples</div>
                            </div>
                            <div>
                                <div style="font-family:var(--font-heading);font-size:var(--fs-2xl);font-weight:var(--fw-bold);color:var(--gold)">50+</div>
                                <div style="font-size:var(--fs-sm);color:var(--text-muted)">Cities</div>
                            </div>
                        </div>
                    </div>
                    <div class="about-image">🕊️</div>
                </div>
            </div>
        </section>

        <!-- Values -->
        <section class="section" style="background:var(--bg-secondary)">
            <div class="container">
                <div class="section-header">
                    <span class="section-tag">Our Values</span>
                    <h2>What We Stand For</h2>
                </div>
                <div class="about-values stagger-children">
                    <div class="value-card fade-in-up">
                        <div class="value-icon"><i class="fas fa-shield-halved"></i></div>
                        <h4 style="font-size:var(--fs-lg);margin-bottom:var(--space-sm)">Trust & Verification</h4>
                        <p style="font-size:var(--fs-sm)">Every vendor is verified through multi-step checks. Your trust is our top priority.</p>
                    </div>
                    <div class="value-card fade-in-up">
                        <div class="value-icon"><i class="fas fa-heart"></i></div>
                        <h4 style="font-size:var(--fs-lg);margin-bottom:var(--space-sm)">Customer First</h4>
                        <p style="font-size:var(--fs-sm)">We put couples at the center of everything. Genuine reviews, transparent pricing.</p>
                    </div>
                    <div class="value-card fade-in-up">
                        <div class="value-icon"><i class="fas fa-handshake"></i></div>
                        <h4 style="font-size:var(--fs-lg);margin-bottom:var(--space-sm)">Fair Marketplace</h4>
                        <p style="font-size:var(--fs-sm)">We create equal opportunities for vendors of all sizes to grow their businesses.</p>
                    </div>
                    <div class="value-card fade-in-up">
                        <div class="value-icon"><i class="fas fa-leaf"></i></div>
                        <h4 style="font-size:var(--fs-lg);margin-bottom:var(--space-sm)">Sustainability</h4>
                        <p style="font-size:var(--fs-sm)">Promoting eco-friendly wedding practices and reducing waste in celebrations.</p>
                    </div>
                    <div class="value-card fade-in-up">
                        <div class="value-icon"><i class="fas fa-lightbulb"></i></div>
                        <h4 style="font-size:var(--fs-lg);margin-bottom:var(--space-sm)">Innovation</h4>
                        <p style="font-size:var(--fs-sm)">Constantly improving with AI recommendations, smart tools, and modern technology.</p>
                    </div>
                    <div class="value-card fade-in-up">
                        <div class="value-icon"><i class="fas fa-globe-asia"></i></div>
                        <h4 style="font-size:var(--fs-lg);margin-bottom:var(--space-sm)">Pan-India Reach</h4>
                        <p style="font-size:var(--fs-sm)">Growing rapidly across India to bring quality wedding services to every city and town.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Team -->
        <section class="section">
            <div class="container">
                <div class="section-header">
                    <span class="section-tag">Our Team</span>
                    <h2>The People Behind Vivāha</h2>
                    <p class="section-subtitle">A passionate team dedicated to making your wedding dreams come true</p>
                </div>
                <div class="grid-4 stagger-children" style="max-width:800px;margin:0 auto">
                    ${APP_DATA.team.map(t => `
                        <div class="fade-in-up" style="text-align:center">
                            <div class="avatar avatar-xl ${t.avatarClass}" style="margin:0 auto var(--space-md)">${t.avatar}</div>
                            <div style="font-family:var(--font-accent);font-weight:var(--fw-semibold)">${t.name}</div>
                            <div style="font-size:var(--fs-sm);color:var(--text-muted)">${t.role}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>

        <!-- CTA -->
        <section class="cta-section">
            <div class="container cta-content fade-in-up">
                <h2>Join the Vivāha Family</h2>
                <p>Whether you're planning your dream wedding or growing your wedding business, we're here for you.</p>
                <div class="cta-buttons">
                    <a href="#/signup" class="btn btn-gold btn-lg"><i class="fas fa-heart"></i> Start Planning</a>
                    <a href="#/vendor/register" class="btn btn-white btn-lg"><i class="fas fa-store"></i> Join as Vendor</a>
                </div>
            </div>
        </section>
    </div>`;
}
