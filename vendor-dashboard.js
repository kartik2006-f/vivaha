/* ========================================
   VENDOR DASHBOARD
   ======================================== */

function renderVendorDashboard() {
    initCalendar();

    return `
    <div class="dashboard-layout page-transition">
        <!-- Sidebar -->
        <aside class="dashboard-sidebar">
            <div style="padding:0 var(--space-xl);margin-bottom:var(--space-xl)">
                <div style="display:flex;align-items:center;gap:var(--space-md)">
                    <div class="avatar avatar-lg avatar-gold">RC</div>
                    <div>
                        <div style="font-weight:var(--fw-semibold)">Royal Celebrations</div>
                        <div style="font-size:var(--fs-xs);color:var(--text-muted)">Wedding Planner • Delhi</div>
                        <span class="badge badge-verified" style="margin-top:4px"><i class="fas fa-check-circle"></i> Verified</span>
                    </div>
                </div>
            </div>
            <nav class="sidebar-nav">
                <div class="sidebar-section">
                    <div class="sidebar-section-title">Dashboard</div>
                    <div class="sidebar-link active"><i class="fas fa-tachometer-alt"></i> Overview</div>
                    <div class="sidebar-link"><i class="fas fa-inbox"></i> Leads <span class="sidebar-badge">12</span></div>
                    <div class="sidebar-link"><i class="fas fa-calendar-check"></i> Bookings <span class="sidebar-badge">5</span></div>
                    <div class="sidebar-link"><i class="fas fa-comments"></i> Messages <span class="sidebar-badge">8</span></div>
                </div>
                <div class="sidebar-section">
                    <div class="sidebar-section-title">My Business</div>
                    <div class="sidebar-link"><i class="fas fa-user-edit"></i> Profile</div>
                    <div class="sidebar-link"><i class="fas fa-images"></i> Portfolio</div>
                    <div class="sidebar-link"><i class="fas fa-box-open"></i> Packages</div>
                    <div class="sidebar-link"><i class="fas fa-calendar-alt"></i> Availability</div>
                    <div class="sidebar-link"><i class="fas fa-star"></i> Reviews</div>
                </div>
                <div class="sidebar-section">
                    <div class="sidebar-section-title">Account</div>
                    <div class="sidebar-link"><i class="fas fa-chart-bar"></i> Analytics</div>
                    <div class="sidebar-link"><i class="fas fa-credit-card"></i> Plan & Billing</div>
                    <div class="sidebar-link"><i class="fas fa-cog"></i> Settings</div>
                    <div class="sidebar-link" onclick="window.location.hash='#/'"><i class="fas fa-sign-out-alt"></i> Logout</div>
                </div>
            </nav>
        </aside>

        <!-- Main Content -->
        <main class="dashboard-main">
            <div class="dashboard-header">
                <div>
                    <h2 class="dashboard-title">Vendor Dashboard 📊</h2>
                    <p class="dashboard-subtitle">Welcome back, Royal Celebrations!</p>
                </div>
                <div style="display:flex;gap:var(--space-sm)">
                    <a href="#/vendor/v001" class="btn btn-outline btn-sm"><i class="fas fa-eye"></i> View Profile</a>
                    <button class="btn btn-gold btn-sm" onclick="showToast('Upgrading plan...')"><i class="fas fa-crown"></i> Upgrade Plan</button>
                </div>
            </div>

            <!-- Profile Completion -->
            <div class="dash-card" style="margin-bottom:var(--space-xl);border-color:var(--gold-light)">
                <div class="dash-card-body" style="display:flex;align-items:center;gap:var(--space-xl)">
                    <div style="flex:1">
                        <h4 style="font-size:var(--fs-md);margin-bottom:var(--space-sm)">Profile Completion</h4>
                        <p style="font-size:var(--fs-sm);color:var(--text-tertiary);margin-bottom:var(--space-md)">Complete your profile to get more leads and better search ranking</p>
                        <div class="progress-bar" style="height:10px">
                            <div class="progress-bar-fill" style="width:85%"></div>
                        </div>
                        <div style="display:flex;justify-content:space-between;margin-top:var(--space-xs)">
                            <span style="font-size:var(--fs-xs);color:var(--text-muted)">85% complete</span>
                            <a href="#" style="font-size:var(--fs-xs);color:var(--gold)" onclick="showToast('Opening profile editor...');return false">Complete now →</a>
                        </div>
                    </div>
                    <div style="font-family:var(--font-heading);font-size:var(--fs-4xl);font-weight:var(--fw-bold);color:var(--gold)">85%</div>
                </div>
            </div>

            <!-- Stats -->
            <div class="dash-stats-grid">
                ${Components.dashStat('fas fa-inbox', 'gold', '12', 'New Leads')}
                ${Components.dashStat('fas fa-calendar-check', 'green', '5', 'Active Bookings')}
                ${Components.dashStat('fas fa-star', 'rose', '4.9', 'Avg Rating')}
                ${Components.dashStat('fas fa-eye', 'blue', '2,340', 'Profile Views')}
            </div>

            <!-- Charts & Leads Row -->
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-xl);margin-bottom:var(--space-xl)">
                <!-- Earnings Chart -->
                <div class="dash-card">
                    <div class="dash-card-header">
                        <span class="dash-card-title"><i class="fas fa-chart-line" style="color:var(--gold)"></i> Earnings Overview</span>
                        <select class="form-select" style="width:auto;padding:0.3rem 1.5rem 0.3rem 0.5rem;font-size:var(--fs-xs)">
                            <option>This Month</option>
                            <option>Last 3 Months</option>
                            <option>This Year</option>
                        </select>
                    </div>
                    <div class="dash-card-body">
                        <div style="display:flex;align-items:baseline;gap:var(--space-sm);margin-bottom:var(--space-lg)">
                            <span style="font-family:var(--font-heading);font-size:var(--fs-3xl);font-weight:var(--fw-bold);color:var(--gold)">₹4.2L</span>
                            <span style="font-size:var(--fs-sm);color:var(--success)"><i class="fas fa-arrow-up"></i> 18% from last month</span>
                        </div>
                        <div class="admin-chart-placeholder">
                            <div style="position:relative;z-index:1;display:flex;flex-direction:column;align-items:center">
                                <i class="fas fa-chart-area" style="font-size:2rem;margin-bottom:var(--space-sm);color:var(--gold)"></i>
                                <span>Revenue Trend Chart</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Recent Leads -->
                <div class="dash-card">
                    <div class="dash-card-header">
                        <span class="dash-card-title"><i class="fas fa-inbox" style="color:var(--gold)"></i> Recent Leads</span>
                        <span class="badge badge-gold">12 new</span>
                    </div>
                    <div class="dash-card-body" style="padding:0">
                        ${[
                            { name: 'Ananya M.', event: 'Wedding • Dec 2025', city: 'Delhi', time: '2h ago', urgent: true },
                            { name: 'Ritu & Karan', event: 'Reception • Jan 2026', city: 'Noida', time: '5h ago', urgent: false },
                            { name: 'Deepak S.', event: 'Engagement • Nov 2025', city: 'Gurgaon', time: '1d ago', urgent: false },
                            { name: 'Meera J.', event: 'Wedding • Feb 2026', city: 'Delhi', time: '2d ago', urgent: false },
                            { name: 'Sonal & Amit', event: 'Wedding • Mar 2026', city: 'Jaipur', time: '3d ago', urgent: false }
                        ].map(lead => `
                            <div style="display:flex;align-items:center;gap:var(--space-md);padding:var(--space-md) var(--space-xl);border-bottom:1px solid var(--divider);cursor:pointer;transition:background var(--transition-fast)" onmouseover="this.style.background='var(--bg-card-hover)'" onmouseout="this.style.background='transparent'">
                                <div class="avatar avatar-sm avatar-${lead.urgent ? 'rose' : 'gold'}">${lead.name.charAt(0)}</div>
                                <div style="flex:1">
                                    <div style="font-weight:var(--fw-medium);font-size:var(--fs-sm)">${lead.name}</div>
                                    <div style="font-size:var(--fs-xs);color:var(--text-muted)">${lead.event} • ${lead.city}</div>
                                </div>
                                <div style="text-align:right">
                                    <div style="font-size:var(--fs-xs);color:var(--text-muted)">${lead.time}</div>
                                    ${lead.urgent ? '<span class="notif-dot" style="margin-top:4px"></span>' : ''}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <!-- Availability & Reviews Row -->
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-xl);margin-bottom:var(--space-xl)">
                <!-- Calendar -->
                <div class="dash-card">
                    <div class="dash-card-header">
                        <span class="dash-card-title"><i class="fas fa-calendar" style="color:var(--gold)"></i> Availability Calendar</span>
                        <button class="btn btn-ghost btn-sm" onclick="showToast('Opening calendar editor...')"><i class="fas fa-edit"></i> Edit</button>
                    </div>
                    <div class="dash-card-body">
                        <div id="vendor-calendar">
                            ${Components.miniCalendar(calMonth, calYear)}
                        </div>
                        <div style="display:flex;gap:var(--space-lg);margin-top:var(--space-md);font-size:var(--fs-xs)">
                            <span><span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:rgba(46,125,79,0.15);vertical-align:middle"></span> Available</span>
                            <span><span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:rgba(198,40,40,0.15);vertical-align:middle"></span> Booked</span>
                        </div>
                    </div>
                </div>

                <!-- Recent Reviews -->
                <div class="dash-card">
                    <div class="dash-card-header">
                        <span class="dash-card-title"><i class="fas fa-star" style="color:var(--gold)"></i> Recent Reviews</span>
                        <span style="font-size:var(--fs-sm);color:var(--gold);font-weight:var(--fw-semibold)">4.9 ★ avg</span>
                    </div>
                    <div class="dash-card-body" style="padding:0">
                        ${APP_DATA.vendors[0].reviewsList.map(r => `
                            <div style="padding:var(--space-md) var(--space-xl);border-bottom:1px solid var(--divider)">
                                <div style="display:flex;justify-content:space-between;margin-bottom:var(--space-xs)">
                                    <div style="display:flex;align-items:center;gap:var(--space-sm)">
                                        <div class="avatar avatar-sm avatar-gold">${r.avatar}</div>
                                        <strong style="font-size:var(--fs-sm)">${r.name}</strong>
                                    </div>
                                    <div class="rating" style="font-size:var(--fs-xs)">${renderStars(r.rating)}</div>
                                </div>
                                <p style="font-size:var(--fs-xs);color:var(--text-secondary);line-height:var(--lh-normal)">${r.text}</p>
                                <span style="font-size:10px;color:var(--text-muted)">${r.date}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <!-- Booking Requests -->
            <div class="dash-card">
                <div class="dash-card-header">
                    <span class="dash-card-title"><i class="fas fa-calendar-check" style="color:var(--gold)"></i> Booking Requests</span>
                </div>
                <div style="overflow-x:auto">
                    <table class="dash-table">
                        <thead>
                            <tr>
                                <th>Couple</th>
                                <th>Event</th>
                                <th>Date</th>
                                <th>Package</th>
                                <th>Amount</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${[
                                { couple:'Priya & Rahul', event:'Full Wedding', date:'Dec 15, 2025', pkg:'Gold', amount:'₹3.5L', status:'confirmed' },
                                { couple:'Ananya & Vikram', event:'Destination Wedding', date:'Jan 20, 2026', pkg:'Platinum', amount:'₹8L', status:'pending' },
                                { couple:'Neha & Arjun', event:'Day Coordination', date:'Feb 14, 2026', pkg:'Silver', amount:'₹1.5L', status:'pending' },
                                { couple:'Simran & Dev', event:'Reception', date:'Mar 8, 2026', pkg:'Gold', amount:'₹2L', status:'confirmed' },
                                { couple:'Kavita & Mohit', event:'Full Wedding', date:'Apr 22, 2026', pkg:'Platinum', amount:'₹10L', status:'pending' }
                            ].map(b => `
                                <tr>
                                    <td><strong>${b.couple}</strong></td>
                                    <td>${b.event}</td>
                                    <td>${b.date}</td>
                                    <td><span class="badge badge-gold">${b.pkg}</span></td>
                                    <td style="color:var(--gold);font-weight:var(--fw-semibold)">${b.amount}</td>
                                    <td><span class="badge badge-status ${b.status}">${b.status.charAt(0).toUpperCase() + b.status.slice(1)}</span></td>
                                    <td>
                                        <button class="btn btn-ghost btn-sm" onclick="showToast('Opening ${b.couple}...')"><i class="fas fa-eye"></i></button>
                                        ${b.status === 'pending' ? '<button class="btn btn-success btn-sm" onclick="showToast(\'Accepted!\')"><i class="fas fa-check"></i></button>' : ''}
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Upgrade CTA -->
            <div style="margin-top:var(--space-2xl);padding:var(--space-2xl);background:linear-gradient(135deg,rgba(198,151,63,0.1),rgba(183,77,108,0.05));border-radius:var(--radius-2xl);border:1px solid var(--gold-light);text-align:center">
                <h3 style="font-size:var(--fs-xl);margin-bottom:var(--space-sm)">
                    <i class="fas fa-crown" style="color:var(--gold)"></i> Upgrade to Premium
                </h3>
                <p style="font-size:var(--fs-sm);color:var(--text-tertiary);margin-bottom:var(--space-lg)">
                    Get unlimited leads, top search placement, and a featured vendor badge
                </p>
                <a href="#/pricing" class="btn btn-gold btn-lg"><i class="fas fa-rocket"></i> View Plans</a>
            </div>
        </main>
    </div>`;
}
