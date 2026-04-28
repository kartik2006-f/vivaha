/* ========================================
   VIVĀHA — Shared UI Components
   ======================================== */

const Components = {
    // ---- Vendor Card ----
    vendorCard(vendor) {
        const cat = getCategoryById(vendor.category);
        return `
        <div class="card vendor-card fade-in-up hover-lift shine-effect" data-vendor-id="${vendor.id}">
            ${vendor.featured ? '<span class="card-badge badge badge-featured"><i class="fas fa-crown"></i> Featured</span>' : ''}
            <button class="card-wishlist" data-vendor="${vendor.id}" aria-label="Add to wishlist" onclick="event.stopPropagation(); toggleWishlist('${vendor.id}', this)">
                <i class="far fa-heart"></i>
            </button>
            <div class="card-img-placeholder">
                <span>${cat ? cat.emoji : '💒'}</span>
            </div>
            <div class="card-body">
                <div class="card-title">
                    ${vendor.name}
                    ${vendor.verified ? '<i class="fas fa-check-circle" style="color:var(--success);font-size:0.85em" title="Verified"></i>' : ''}
                </div>
                <div class="card-text">${cat ? cat.name : ''} • ${vendor.city}</div>
                <div style="display:flex;align-items:center;gap:var(--space-sm);margin-bottom:var(--space-sm)">
                    <div class="rating">${renderStars(vendor.rating)}</div>
                    <span class="rating-count">${vendor.rating} (${vendor.reviews})</span>
                </div>
                <div class="price">
                    <span class="starting">Starting </span>${vendor.priceLabel}
                </div>
            </div>
            <div class="card-footer">
                <a href="#/vendor/${vendor.id}" class="btn btn-ghost btn-sm" onclick="event.stopPropagation()">View Profile</a>
                <a href="#/vendor/${vendor.id}" class="btn btn-primary btn-sm" onclick="event.stopPropagation()">Send Inquiry</a>
            </div>
        </div>`;
    },

    // ---- Category Card ----
    categoryCard(cat) {
        return `
        <a href="#/category/${cat.id}" class="card category-card fade-in-up">
            <div class="category-icon"><i class="${cat.icon}"></i></div>
            <div class="card-title">${cat.name}</div>
            <div class="card-text">${cat.count}+ vendors</div>
        </a>`;
    },

    // ---- City Card ----
    cityCard(city) {
        return `
        <a href="#/vendors?city=${city.name}" class="city-card fade-in-up" style="cursor:pointer">
            <div class="city-card-bg" style="background:${city.gradient}"></div>
            <div class="city-card-content">
                <div class="city-name">${city.name}</div>
                <div class="city-count">${city.vendors}+ vendors</div>
            </div>
        </a>`;
    },

    // ---- Testimonial Card ----
    testimonialCard(t) {
        return `
        <div class="testimonial-card fade-in-up">
            <p class="testimonial-text">${t.text}</p>
            <div class="testimonial-author">
                <div class="avatar ${t.avatarClass}">${t.avatar}</div>
                <div>
                    <div class="testimonial-name">${t.name}</div>
                    <div class="testimonial-event">${t.event}</div>
                </div>
            </div>
        </div>`;
    },

    // ---- FAQ Item ----
    faqItem(faq, index) {
        return `
        <div class="faq-item fade-in-up" id="faq-${index}">
            <div class="faq-question" onclick="toggleFaq(${index})">
                <span>${faq.q}</span>
                <i class="fas fa-chevron-down"></i>
            </div>
            <div class="faq-answer">
                <div class="faq-answer-inner">${faq.a}</div>
            </div>
        </div>`;
    },

    // ---- Review Card ----
    reviewCard(review) {
        return `
        <div class="review-card fade-in-up">
            <div class="review-header">
                <div class="review-author">
                    <div class="avatar avatar-gold">${review.avatar}</div>
                    <div>
                        <div class="review-name">${review.name}</div>
                        <div class="review-date">${review.date}</div>
                    </div>
                </div>
                <div class="rating">${renderStars(review.rating)}</div>
            </div>
            <p class="review-text">${review.text}</p>
        </div>`;
    },

    // ---- Package Card ----
    packageCard(pkg) {
        return `
        <div class="package-card ${pkg.popular ? 'popular' : ''} fade-in-up">
            <div class="package-name">${pkg.name}</div>
            <div class="package-price">${pkg.price}</div>
            <ul class="package-features">
                ${pkg.features.map(f => `<li><i class="fas fa-check"></i>${f}</li>`).join('')}
            </ul>
            <button class="btn btn-${pkg.popular ? 'gold' : 'outline'} btn-block">Choose ${pkg.name}</button>
        </div>`;
    },

    // ---- HowItWorks Step ----
    hiwStep(step) {
        return `
        <div class="hiw-step fade-in-up">
            <div class="hiw-number">${step.step}</div>
            <div class="hiw-title">${step.title}</div>
            <div class="hiw-desc">${step.desc}</div>
        </div>`;
    },

    // ---- Stat Card (Dashboard) ----
    dashStat(icon, iconClass, value, label) {
        return `
        <div class="dash-stat fade-in-up">
            <div class="dash-stat-icon ${iconClass}"><i class="${icon}"></i></div>
            <div>
                <div class="dash-stat-value">${value}</div>
                <div class="dash-stat-label">${label}</div>
            </div>
        </div>`;
    },

    // ---- Pricing Card ----
    pricingCard(plan) {
        return `
        <div class="pricing-card ${plan.featured ? 'featured' : ''} fade-in-up">
            ${plan.featured ? '<span class="badge badge-gold" style="position:absolute;top:-12px;left:50%;transform:translateX(-50%)">Most Popular</span>' : ''}
            <div class="pricing-plan-name">${plan.name}</div>
            <div class="pricing-amount">${plan.price}</div>
            <div class="pricing-period">${plan.period}</div>
            <ul class="pricing-features">
                ${plan.features.map(f => `
                    <li class="${f.included ? '' : 'disabled'}">
                        <i class="fas fa-${f.included ? 'check' : 'times'}"></i>
                        ${f.text}
                    </li>
                `).join('')}
            </ul>
            <button class="btn ${plan.featured ? 'btn-gold' : 'btn-outline'} btn-block btn-lg">
                ${plan.price === 'Free' ? 'Get Started Free' : 'Choose ' + plan.name}
            </button>
        </div>`;
    },

    // ---- Calendar (mini) ----
    miniCalendar(month, year) {
        const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const firstDay = new Date(year, month, 1).getDay();
        const today = new Date();
        
        // Random availability
        const booked = [5, 12, 18, 25, 8];
        const available = [1,2,3,4,6,7,9,10,11,13,14,15,16,17,19,20,21,22,23,24,26,27,28,29,30];

        let html = `
        <div class="calendar-header">
            <button class="btn btn-ghost btn-sm" onclick="changeCalMonth(-1)"><i class="fas fa-chevron-left"></i></button>
            <strong style="font-family:var(--font-accent)">${months[month]} ${year}</strong>
            <button class="btn btn-ghost btn-sm" onclick="changeCalMonth(1)"><i class="fas fa-chevron-right"></i></button>
        </div>
        <div class="calendar-grid">
            <div class="calendar-day-label">Su</div><div class="calendar-day-label">Mo</div>
            <div class="calendar-day-label">Tu</div><div class="calendar-day-label">We</div>
            <div class="calendar-day-label">Th</div><div class="calendar-day-label">Fr</div>
            <div class="calendar-day-label">Sa</div>`;

        for (let i = 0; i < firstDay; i++) {
            html += '<div class="calendar-day empty"></div>';
        }

        for (let d = 1; d <= daysInMonth; d++) {
            const isToday = d === today.getDate() && month === today.getMonth() && year === today.getFullYear();
            const isBooked = booked.includes(d);
            const cls = isToday ? 'today' : isBooked ? 'booked' : 'available';
            html += `<div class="calendar-day ${cls}">${d}</div>`;
        }

        html += '</div>';
        return html;
    },

    // ---- Breadcrumbs ----
    breadcrumbs(items) {
        return `
        <div class="breadcrumbs">
            ${items.map((item, i) => {
                if (i === items.length - 1) {
                    return `<span class="current">${item.label}</span>`;
                }
                return `<a href="${item.href}">${item.label}</a><span class="separator">/</span>`;
            }).join('')}
        </div>`;
    }
};

// ---- Global Interaction Helpers ----

function toggleWishlist(vendorId, btn) {
    btn.classList.toggle('active');
    const icon = btn.querySelector('i');
    if (btn.classList.contains('active')) {
        icon.className = 'fas fa-heart';
        showToast('Added to wishlist ❤️');
    } else {
        icon.className = 'far fa-heart';
        showToast('Removed from wishlist');
    }
}

function toggleFaq(index) {
    const item = document.getElementById(`faq-${index}`);
    if (item) {
        item.classList.toggle('active');
    }
}

let calMonth, calYear;
function initCalendar() {
    const now = new Date();
    calMonth = now.getMonth();
    calYear = now.getFullYear();
}

function changeCalMonth(delta) {
    calMonth += delta;
    if (calMonth > 11) { calMonth = 0; calYear++; }
    if (calMonth < 0) { calMonth = 11; calYear--; }
    const calEl = document.getElementById('vendor-calendar');
    if (calEl) {
        calEl.innerHTML = Components.miniCalendar(calMonth, calYear);
    }
}

function showToast(msg) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.style.cssText = `
            position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%) translateY(20px);
            background: var(--bg-card); color: var(--text-primary); padding: 12px 24px;
            border-radius: var(--radius-xl); box-shadow: var(--shadow-xl); font-family: var(--font-accent);
            font-size: var(--fs-sm); font-weight: var(--fw-medium); z-index: 9999;
            border: 1px solid var(--border-color); opacity: 0; transition: all 0.3s ease;
        `;
        document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(20px)';
    }, 2500);
}

initCalendar();
