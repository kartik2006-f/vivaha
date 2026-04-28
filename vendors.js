/* ========================================
   VENDORS LISTING PAGE
   ======================================== */

function renderVendorsPage(params) {
    const cityFilter = params?.city || '';
    const queryFilter = params?.q || '';
    
    let vendors = [...APP_DATA.vendors];
    if (cityFilter) {
        vendors = vendors.filter(v => v.city.toLowerCase() === cityFilter.toLowerCase());
    }
    if (queryFilter) {
        const q = queryFilter.toLowerCase();
        vendors = vendors.filter(v => 
            v.name.toLowerCase().includes(q) || 
            (getCategoryById(v.category)?.name || '').toLowerCase().includes(q) ||
            v.city.toLowerCase().includes(q)
        );
    }

    const filterTitle = cityFilter ? `Vendors in ${cityFilter}` : queryFilter ? `Results for "${queryFilter}"` : 'All Wedding Vendors';

    return `
    <div class="page page-transition">
        <section class="page-hero">
            <div class="container">
                ${Components.breadcrumbs([
                    { label: 'Home', href: '#/' },
                    { label: 'Vendors' }
                ])}
                <h1 style="font-size:var(--fs-3xl);margin-top:var(--space-md)">${filterTitle}</h1>
                <p>Browse and compare verified wedding professionals</p>
            </div>
        </section>

        <section class="section">
            <div class="container">
                <div class="two-col-layout" style="margin-top:0">
                    <!-- Filters Sidebar -->
                    <aside class="filter-sidebar">
                        <h3 style="font-size:var(--fs-lg);margin-bottom:var(--space-xl)">
                            <i class="fas fa-sliders-h" style="color:var(--gold)"></i> Filters
                        </h3>
                        
                        <div class="filter-section">
                            <div class="filter-title">Category</div>
                            ${APP_DATA.categories.slice(0, 10).map(c => `
                                <label class="form-check" style="margin-bottom:var(--space-sm)">
                                    <input type="checkbox" value="${c.id}">
                                    <span style="font-size:var(--fs-sm)">${c.name}</span>
                                </label>
                            `).join('')}
                        </div>

                        <div class="filter-section">
                            <div class="filter-title">City</div>
                            <select class="form-select" id="filter-city">
                                <option value="">All Cities</option>
                                ${APP_DATA.cities.map(c => `<option value="${c.name}" ${c.name === cityFilter ? 'selected' : ''}>${c.name}</option>`).join('')}
                            </select>
                        </div>

                        <div class="filter-section">
                            <div class="filter-title">Budget Range</div>
                            <select class="form-select">
                                <option>Any Budget</option>
                                <option>Under ₹25,000</option>
                                <option>₹25,000 - ₹50,000</option>
                                <option>₹50,000 - ₹1,00,000</option>
                                <option>₹1,00,000 - ₹3,00,000</option>
                                <option>Above ₹3,00,000</option>
                            </select>
                        </div>

                        <div class="filter-section">
                            <div class="filter-title">Rating</div>
                            <label class="form-check" style="margin-bottom:var(--space-sm)">
                                <input type="checkbox"> <span style="font-size:var(--fs-sm)">4.5+ Stars</span>
                            </label>
                            <label class="form-check" style="margin-bottom:var(--space-sm)">
                                <input type="checkbox"> <span style="font-size:var(--fs-sm)">4.0+ Stars</span>
                            </label>
                            <label class="form-check" style="margin-bottom:var(--space-sm)">
                                <input type="checkbox"> <span style="font-size:var(--fs-sm)">3.5+ Stars</span>
                            </label>
                        </div>

                        <div class="filter-section">
                            <div class="filter-title">Availability</div>
                            <input type="date" class="form-input" placeholder="Select event date">
                        </div>

                        <div class="filter-section" style="border-bottom:none">
                            <label class="form-check">
                                <input type="checkbox"> <span style="font-size:var(--fs-sm)">Verified Only</span>
                            </label>
                        </div>

                        <button class="btn btn-gold btn-block">Apply Filters</button>
                        <button class="btn btn-ghost btn-block" style="margin-top:var(--space-sm)">Clear All</button>
                    </aside>

                    <!-- Vendor Grid -->
                    <div>
                        <div class="listing-header">
                            <div class="listing-count">Showing <strong>${vendors.length}</strong> vendors</div>
                            <div class="listing-sort" style="display:flex;align-items:center;gap:var(--space-md)">
                                <label style="font-size:var(--fs-sm);color:var(--text-tertiary)">Sort by:</label>
                                <select class="form-select" style="width:auto;padding:0.4rem 2rem 0.4rem 0.8rem">
                                    <option>Relevance</option>
                                    <option>Rating: High to Low</option>
                                    <option>Price: Low to High</option>
                                    <option>Price: High to Low</option>
                                    <option>Most Reviewed</option>
                                    <option>Newest First</option>
                                </select>
                                <div style="display:flex;gap:4px">
                                    <button class="btn btn-icon btn-ghost" style="color:var(--gold)"><i class="fas fa-th"></i></button>
                                    <button class="btn btn-icon btn-ghost"><i class="fas fa-list"></i></button>
                                </div>
                            </div>
                        </div>

                        ${vendors.length > 0 ? `
                            <div class="vendor-listing-grid stagger-children">
                                ${vendors.map(v => Components.vendorCard(v)).join('')}
                            </div>
                        ` : `
                            <div class="empty-state">
                                <i class="fas fa-search"></i>
                                <h3>No vendors found</h3>
                                <p>Try adjusting your filters or search in a different city.</p>
                                <a href="#/vendors" class="btn btn-primary">View All Vendors</a>
                            </div>
                        `}

                        <!-- Compare CTA -->
                        <div style="text-align:center;margin-top:var(--space-2xl);padding:var(--space-2xl);background:var(--bg-secondary);border-radius:var(--radius-2xl)">
                            <h3 style="font-size:var(--fs-xl);margin-bottom:var(--space-sm)">Can't decide? Compare vendors!</h3>
                            <p style="margin-bottom:var(--space-lg);font-size:var(--fs-sm)">Select up to 3 vendors to compare side by side</p>
                            <button class="btn btn-gold" onclick="showToast('Select vendors to compare by clicking the ♡ icon')">
                                <i class="fas fa-columns"></i> Compare Vendors
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>`;
}
