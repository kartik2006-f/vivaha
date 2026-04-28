/* ========================================
   VENDOR PROFILE PAGE
   ======================================== */

function renderVendorProfilePage(vendorId) {
    const vendor = getVendorById(vendorId);
    if (!vendor) {
        return '<div class="page page-transition"><div class="container section"><h2>Vendor not found</h2><p>The vendor you are looking for does not exist.</p><a href="#/vendors" class="btn btn-primary" style="margin-top:1rem">Browse Vendors</a></div></div>';
    }

    const cat = getCategoryById(vendor.category);
    const similar = APP_DATA.vendors.filter(v => v.id !== vendor.id && (v.category === vendor.category || v.city === vendor.city)).slice(0, 3);
    initCalendar();

    return `
    <div class="page page-transition">
        <!-- Profile Hero -->
        <section class="profile-hero">
            <div class="container">
                ${Components.breadcrumbs([
                    { label: 'Home', href: '#/' },
                    { label: cat ? cat.name : 'Vendors', href: '#/category/' + vendor.category },
                    { label: vendor.name }
                ])}
                <div class="profile-header" style="margin-top:var(--space-xl)">
                    <div class="profile-avatar-wrapper">
                        <div class="profile-avatar">${vendor.name.charAt(0)}</div>
                    </div>
                    <div class="profile-info">
                        <h1 class="profile-name">
                            ${vendor.name}
                            ${vendor.verified ? '<span class="badge badge-verified"><i class="fas fa-check-circle"></i> Verified</span>' : ''}
                            ${vendor.featured ? '<span class="badge badge-featured"><i class="fas fa-crown"></i> Featured</span>' : ''}
                        </h1>
                        <div class="profile-category">${cat ? cat.name : ''}</div>
                        <div class="profile-meta">
                            <span><i class="fas fa-map-marker-alt"></i> ${vendor.city}</span>
                            <span><i class="fas fa-star"></i> ${vendor.rating} (${vendor.reviews} reviews)</span>
                            <span><i class="fas fa-tag"></i> ${vendor.priceLabel}</span>
                            <span><i class="fas fa-calendar-check"></i> Available</span>
                        </div>
                        <div class="profile-actions">
                            <button class="btn btn-primary" onclick="showInquiryModal()">
                                <i class="fas fa-paper-plane"></i> Send Inquiry
                            </button>
                            <button class="btn btn-gold" onclick="showToast('Calling vendor...')">
                                <i class="fas fa-phone"></i> Call Now
                            </button>
                            <button class="btn btn-outline" onclick="showToast('Booking consultation...')">
                                <i class="fas fa-calendar"></i> Book Consultation
                            </button>
                            <button class="btn btn-ghost" onclick="toggleWishlist('${vendor.id}', this)" style="font-size:1.2rem">
                                <i class="far fa-heart"></i>
                            </button>
                            <button class="btn btn-ghost" onclick="showToast('Link copied!')">
                                <i class="fas fa-share-alt"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Profile Content -->
        <section class="section" style="padding-top:0">
            <div class="container">
                <div class="profile-content">
                    <!-- Main Content -->
                    <div class="profile-main">
                        <!-- About -->
                        <div class="profile-section fade-in-up">
                            <h3><i class="fas fa-info-circle" style="color:var(--gold)"></i> About ${vendor.name}</h3>
                            <p style="line-height:var(--lh-relaxed)">${vendor.about}</p>
                        </div>

                        <!-- Services -->
                        <div class="profile-section fade-in-up">
                            <h3><i class="fas fa-concierge-bell" style="color:var(--gold)"></i> Services Offered</h3>
                            <div style="display:flex;flex-wrap:wrap;gap:var(--space-sm)">
                                ${vendor.services.map(s => `<span class="tag">${s}</span>`).join('')}
                            </div>
                        </div>

                        <!-- Portfolio -->
                        <div class="profile-section fade-in-up">
                            <h3><i class="fas fa-images" style="color:var(--gold)"></i> Portfolio</h3>
                            <div class="portfolio-grid">
                                ${vendor.portfolio.map((p, i) => `
                                    <div class="portfolio-item" style="animation-delay:${i * 0.05}s">
                                        <span style="font-size:2.5rem">${p}</span>
                                    </div>
                                `).join('')}
                            </div>
                        </div>

                        <!-- Packages -->
                        <div class="profile-section fade-in-up">
                            <h3><i class="fas fa-box-open" style="color:var(--gold)"></i> Packages & Pricing</h3>
                            <div class="packages-grid">
                                ${vendor.packages.map(pkg => Components.packageCard(pkg)).join('')}
                            </div>
                        </div>

                        <!-- Reviews -->
                        <div class="profile-section fade-in-up">
                            <h3><i class="fas fa-star" style="color:var(--gold)"></i> Reviews (${vendor.reviews})</h3>
                            ${vendor.reviewsList.length > 0 ? `
                                <div style="display:flex;align-items:center;gap:var(--space-xl);margin-bottom:var(--space-xl);padding:var(--space-xl);background:var(--bg-secondary);border-radius:var(--radius-xl)">
                                    <div style="text-align:center">
                                        <div style="font-family:var(--font-heading);font-size:var(--fs-4xl);font-weight:var(--fw-bold);color:var(--gold)">${vendor.rating}</div>
                                        <div class="rating" style="margin-bottom:4px">${renderStars(vendor.rating)}</div>
                                        <div style="font-size:var(--fs-xs);color:var(--text-muted)">${vendor.reviews} reviews</div>
                                    </div>
                                    <div style="flex:1">
                                        ${[5,4,3,2,1].map(star => {
                                            const pct = star === 5 ? 72 : star === 4 ? 20 : star === 3 ? 5 : star === 2 ? 2 : 1;
                                            return `<div style="display:flex;align-items:center;gap:var(--space-sm);margin-bottom:4px">
                                                <span style="font-size:var(--fs-xs);width:20px">${star}★</span>
                                                <div class="progress-bar" style="flex:1;height:6px"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
                                                <span style="font-size:var(--fs-xs);color:var(--text-muted);width:30px">${pct}%</span>
                                            </div>`;
                                        }).join('')}
                                    </div>
                                </div>
                                <div class="reviews-list">
                                    ${vendor.reviewsList.map(r => Components.reviewCard(r)).join('')}
                                </div>
                            ` : `
                                <div class="empty-state" style="padding:var(--space-2xl)">
                                    <i class="fas fa-comments"></i>
                                    <h3>No reviews yet</h3>
                                    <p>Be the first to review ${vendor.name}</p>
                                </div>
                            `}
                        </div>
                    </div>

                    <!-- Sidebar -->
                    <div>
                        <!-- Contact Card -->
                        <div class="profile-sidebar-card card" style="padding:var(--space-xl);margin-bottom:var(--space-xl)">
                            <h4 style="font-size:var(--fs-lg);margin-bottom:var(--space-lg)">Quick Contact</h4>
                            <div class="form-group">
                                <input type="text" class="form-input" placeholder="Your Name" value="Couple Name">
                            </div>
                            <div class="form-group">
                                <input type="tel" class="form-input" placeholder="Phone Number" value="+91 98765 43210">
                            </div>
                            <div class="form-group">
                                <input type="email" class="form-input" placeholder="Email" value="couple@email.com">
                            </div>
                            <div class="form-group">
                                <input type="date" class="form-input">
                            </div>
                            <div class="form-group">
                                <textarea class="form-textarea" rows="3" placeholder="Tell the vendor about your requirements...">Hi! We are interested in your services for our wedding.</textarea>
                            </div>
                            <button class="btn btn-primary btn-block" onclick="showToast('Inquiry sent successfully! 🎉')">
                                <i class="fas fa-paper-plane"></i> Send Inquiry
                            </button>
                            <button class="btn btn-gold btn-block" style="margin-top:var(--space-sm)" onclick="showToast('Calling...')">
                                <i class="fas fa-phone"></i> Call Now
                            </button>
                        </div>

                        <!-- Availability Calendar -->
                        <div class="card" style="padding:var(--space-xl);margin-bottom:var(--space-xl)">
                            <h4 style="font-size:var(--fs-lg);margin-bottom:var(--space-lg)">
                                <i class="fas fa-calendar" style="color:var(--gold)"></i> Availability
                            </h4>
                            <div id="vendor-calendar">
                                ${Components.miniCalendar(calMonth, calYear)}
                            </div>
                            <div style="display:flex;gap:var(--space-lg);margin-top:var(--space-md);font-size:var(--fs-xs)">
                                <span><span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:rgba(46,125,79,0.15);vertical-align:middle"></span> Available</span>
                                <span><span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:rgba(198,40,40,0.15);vertical-align:middle"></span> Booked</span>
                            </div>
                        </div>

                        <!-- Quick Info -->
                        <div class="card" style="padding:var(--space-xl)">
                            <h4 style="font-size:var(--fs-lg);margin-bottom:var(--space-lg)">Quick Info</h4>
                            <div style="display:flex;flex-direction:column;gap:var(--space-md)">
                                <div style="display:flex;justify-content:space-between;font-size:var(--fs-sm)">
                                    <span style="color:var(--text-tertiary)">Category</span>
                                    <strong>${cat ? cat.name : ''}</strong>
                                </div>
                                <div style="display:flex;justify-content:space-between;font-size:var(--fs-sm)">
                                    <span style="color:var(--text-tertiary)">City</span>
                                    <strong>${vendor.city}</strong>
                                </div>
                                <div style="display:flex;justify-content:space-between;font-size:var(--fs-sm)">
                                    <span style="color:var(--text-tertiary)">Starting Price</span>
                                    <strong style="color:var(--gold)">${vendor.priceLabel}</strong>
                                </div>
                                <div style="display:flex;justify-content:space-between;font-size:var(--fs-sm)">
                                    <span style="color:var(--text-tertiary)">Rating</span>
                                    <strong>${vendor.rating} ⭐</strong>
                                </div>
                                <div style="display:flex;justify-content:space-between;font-size:var(--fs-sm)">
                                    <span style="color:var(--text-tertiary)">Projects</span>
                                    <strong>${vendor.reviews + 50}+</strong>
                                </div>
                                <div style="display:flex;justify-content:space-between;font-size:var(--fs-sm)">
                                    <span style="color:var(--text-tertiary)">Response Time</span>
                                    <strong>~2 hours</strong>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Similar Vendors -->
                ${similar.length > 0 ? `
                    <div class="profile-section" style="margin-top:var(--space-2xl)">
                        <div class="section-header">
                            <span class="section-tag">You May Also Like</span>
                            <h2 style="font-size:var(--fs-2xl)">Similar Vendors</h2>
                        </div>
                        <div class="vendors-scroll stagger-children">
                            ${similar.map(v => Components.vendorCard(v)).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
        </section>
    </div>`;
}

function showInquiryModal() {
    showToast('Inquiry form is in the sidebar →');
    // Scroll to sidebar on mobile
    const sidebar = document.querySelector('.profile-sidebar-card');
    if (sidebar && window.innerWidth < 1024) {
        sidebar.scrollIntoView({ behavior: 'smooth' });
    }
}
