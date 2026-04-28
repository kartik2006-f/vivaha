/* ========================================
   CATEGORIES PAGE
   ======================================== */

function renderCategoriesPage() {
    return `
    <div class="page page-transition">
        <section class="page-hero">
            <div class="container">
                <span class="section-tag">Our Services</span>
                <h1>Wedding Service Categories</h1>
                <p>Explore 18 specialized categories to find the perfect vendors for every aspect of your wedding</p>
            </div>
        </section>
        <section class="section">
            <div class="container">
                <div class="categories-grid-lg stagger-children">
                    ${APP_DATA.categories.map(c => `
                        <a href="#/category/${c.id}" class="card category-card fade-in-up" style="padding:var(--space-2xl)">
                            <div class="category-icon" style="width:80px;height:80px;font-size:2rem"><i class="${c.icon}"></i></div>
                            <div class="card-title" style="font-size:var(--fs-md)">${c.name}</div>
                            <div class="card-text" style="margin-bottom:var(--space-sm)">${c.desc}</div>
                            <span class="badge badge-gold">${c.count}+ vendors</span>
                        </a>
                    `).join('')}
                </div>
            </div>
        </section>

        <!-- CTA for Vendors -->
        <section class="cta-section">
            <div class="container cta-content fade-in-up">
                <h2>Don't See Your Category?</h2>
                <p>We're always expanding. If you offer a unique wedding service, join us and reach thousands of couples.</p>
                <div class="cta-buttons">
                    <a href="#/vendor/register" class="btn btn-gold btn-lg"><i class="fas fa-plus"></i> List Your Service</a>
                    <a href="#/contact" class="btn btn-white btn-lg"><i class="fas fa-envelope"></i> Contact Us</a>
                </div>
            </div>
        </section>
    </div>`;
}

function renderCategoryDetailPage(categoryId) {
    const cat = getCategoryById(categoryId);
    if (!cat) return '<div class="page page-transition"><div class="container section"><h2>Category not found</h2></div></div>';
    
    const vendors = getVendorsByCategory(categoryId);
    const allVendorsForCategory = vendors.length > 0 ? vendors : APP_DATA.vendors.slice(0, 4);

    return `
    <div class="page page-transition">
        <section class="page-hero">
            <div class="container">
                ${Components.breadcrumbs([
                    { label: 'Home', href: '#/' },
                    { label: 'Categories', href: '#/categories' },
                    { label: cat.name }
                ])}
                <div style="display:flex;align-items:center;justify-content:center;gap:var(--space-lg);margin-top:var(--space-lg)">
                    <div class="category-icon" style="width:80px;height:80px;font-size:2rem;background:linear-gradient(135deg,var(--gold),var(--rose));color:var(--white)">
                        <i class="${cat.icon}"></i>
                    </div>
                    <div style="text-align:left">
                        <h1 style="font-size:var(--fs-3xl);margin-bottom:4px">${cat.name}</h1>
                        <p>${cat.desc} — <strong>${cat.count}+</strong> vendors available</p>
                    </div>
                </div>
            </div>
        </section>

        <section class="section">
            <div class="container">
                <div class="listing-header">
                    <div class="listing-count">Showing ${allVendorsForCategory.length} vendors in <strong>${cat.name}</strong></div>
                    <div class="listing-sort">
                        <label>Sort by:</label>
                        <select class="form-select" style="width:auto;padding:0.4rem 2rem 0.4rem 0.8rem">
                            <option>Relevance</option>
                            <option>Rating: High to Low</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                            <option>Most Reviewed</option>
                        </select>
                    </div>
                </div>
                <div class="vendor-listing-grid stagger-children">
                    ${allVendorsForCategory.map(v => Components.vendorCard(v)).join('')}
                </div>
            </div>
        </section>
    </div>`;
}
