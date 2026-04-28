/* ========================================
   HOME PAGE
   ======================================== */

function renderHomePage() {
    const featured = APP_DATA.vendors.filter(v => v.featured);
    const topCategories = APP_DATA.categories.slice(0, 8);
    const topCities = APP_DATA.cities.slice(0, 6);

    return `
    <div class="page page-transition">
        <!-- HERO -->
        <section class="hero" id="home-hero">
            <div class="hero-floats">
                <span class="hero-float">🌸</span>
                <span class="hero-float">✨</span>
                <span class="hero-float">💍</span>
                <span class="hero-float">🕊️</span>
                <span class="hero-float">🪷</span>
            </div>
            <div class="hero-content">
                <div class="hero-tag">
                    <i class="fas fa-sparkles"></i>
                    India's #1 Wedding Marketplace
                </div>
                <h1>
                    Find Trusted <span class="highlight">Wedding Vendors</span> Near You
                </h1>
                <p class="hero-subtitle">
                    Plan your dream Indian wedding with 5,000+ verified professionals. 
                    Compare, connect, and celebrate with confidence.
                </p>
                <div class="hero-search">
                    <div class="search-bar">
                        <div class="search-field">
                            <i class="fas fa-search"></i>
                            <input type="text" placeholder="What are you looking for?" id="hero-search-input">
                        </div>
                        <div class="search-field">
                            <i class="fas fa-map-marker-alt"></i>
                            <select id="hero-city-select">
                                <option value="">All Cities</option>
                                ${APP_DATA.cities.map(c => `<option value="${c.name}">${c.name}</option>`).join('')}
                            </select>
                        </div>
                        <button class="btn btn-primary" onclick="searchVendors()">
                            <i class="fas fa-search"></i> Search
                        </button>
                    </div>
                </div>
                <div class="hero-cta">
                    <a href="#/vendors" class="btn btn-gold btn-lg">
                        <i class="fas fa-search"></i> Find Vendors
                    </a>
                    <a href="#/vendor/register" class="btn btn-outline btn-lg">
                        <i class="fas fa-store"></i> Join as Vendor
                    </a>
                </div>
                <div class="hero-stats">
                    <div class="fade-in-up">
                        <div class="hero-stat-number">5,000+</div>
                        <div class="hero-stat-label">Verified Vendors</div>
                    </div>
                    <div class="fade-in-up">
                        <div class="hero-stat-number">50+</div>
                        <div class="hero-stat-label">Cities Covered</div>
                    </div>
                    <div class="fade-in-up">
                        <div class="hero-stat-number">25,000+</div>
                        <div class="hero-stat-label">Happy Couples</div>
                    </div>
                    <div class="fade-in-up">
                        <div class="hero-stat-number">18</div>
                        <div class="hero-stat-label">Service Categories</div>
                    </div>
                </div>
            </div>
        </section>

        <!-- FEATURED CATEGORIES -->
        <section class="section" id="home-categories">
            <div class="container">
                <div class="section-header">
                    <span class="section-tag">Browse Services</span>
                    <h2>Popular Wedding Categories</h2>
                    <p class="section-subtitle">Everything you need for your perfect wedding, from planners to pandits</p>
                </div>
                <div class="categories-grid stagger-children">
                    ${topCategories.map(c => Components.categoryCard(c)).join('')}
                </div>
                <div style="text-align:center;margin-top:var(--space-2xl)">
                    <a href="#/categories" class="btn btn-outline">
                        View All 18 Categories <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        </section>

        <!-- HOW IT WORKS -->
        <section class="section" id="home-hiw" style="background:var(--bg-secondary)">
            <div class="container">
                <div class="section-header">
                    <span class="section-tag">How It Works</span>
                    <h2>Plan Your Wedding in 4 Steps</h2>
                    <p class="section-subtitle">Simple, transparent, and stress-free wedding planning</p>
                </div>
                <div class="hiw-grid stagger-children">
                    ${APP_DATA.howItWorks.couples.map(s => Components.hiwStep(s)).join('')}
                </div>
            </div>
        </section>

        <!-- FEATURED VENDORS -->
        <section class="section" id="home-vendors">
            <div class="container">
                <div class="section-header">
                    <span class="section-tag">Top Rated</span>
                    <h2>Featured Wedding Vendors</h2>
                    <p class="section-subtitle">Handpicked professionals trusted by thousands of couples</p>
                </div>
                <div class="vendors-scroll stagger-children">
                    ${featured.map(v => Components.vendorCard(v)).join('')}
                </div>
                <div style="text-align:center;margin-top:var(--space-2xl)">
                    <a href="#/vendors" class="btn btn-gold">
                        Explore All Vendors <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        </section>

        <!-- BROWSE BY CITY -->
        <section class="section" id="home-cities" style="background:var(--bg-secondary)">
            <div class="container">
                <div class="section-header">
                    <span class="section-tag">By Location</span>
                    <h2>Browse by City</h2>
                    <p class="section-subtitle">Find the best local wedding vendors in your city</p>
                </div>
                <div class="city-grid stagger-children">
                    ${topCities.map(c => Components.cityCard(c)).join('')}
                </div>
            </div>
        </section>

        <!-- TESTIMONIALS -->
        <section class="section" id="home-testimonials">
            <div class="container">
                <div class="section-header">
                    <span class="section-tag">Love Stories</span>
                    <h2>What Our Couples Say</h2>
                    <p class="section-subtitle">Real reviews from real weddings</p>
                </div>
                <div class="grid-2 stagger-children">
                    ${APP_DATA.testimonials.map(t => Components.testimonialCard(t)).join('')}
                </div>
            </div>
        </section>

        <!-- VENDOR CTA -->
        <section class="cta-section" id="home-cta">
            <div class="container cta-content fade-in-up">
                <span class="section-tag" style="color:var(--gold-light)">For Vendors</span>
                <h2>Grow Your Wedding Business</h2>
                <p>Join 5,000+ vendors on India's fastest-growing wedding marketplace. Get verified leads, showcase your portfolio, and build your brand.</p>
                <div class="cta-buttons">
                    <a href="#/vendor/register" class="btn btn-gold btn-lg">
                        <i class="fas fa-rocket"></i> Join as Vendor — It's Free
                    </a>
                    <a href="#/pricing" class="btn btn-white btn-lg">
                        <i class="fas fa-crown"></i> View Premium Plans
                    </a>
                </div>
            </div>
        </section>

        <!-- FAQ SECTION -->
        <section class="section" id="home-faq">
            <div class="container">
                <div class="section-header">
                    <span class="section-tag">FAQ</span>
                    <h2>Frequently Asked Questions</h2>
                </div>
                <div class="faq-list stagger-children">
                    ${APP_DATA.faqs.map((f, i) => Components.faqItem(f, i)).join('')}
                </div>
            </div>
        </section>
    </div>`;
}

function searchVendors() {
    const query = document.getElementById('hero-search-input')?.value || '';
    const city = document.getElementById('hero-city-select')?.value || '';
    let hash = '#/vendors';
    const params = [];
    if (query) params.push('q=' + encodeURIComponent(query));
    if (city) params.push('city=' + encodeURIComponent(city));
    if (params.length) hash += '?' + params.join('&');
    window.location.hash = hash;
}
