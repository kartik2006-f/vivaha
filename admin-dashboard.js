/* ========================================
   ADMIN DASHBOARD (Mockup)
   ======================================== */

function renderAdminDashboard() {
    return `
    <div class="dashboard-layout page-transition">
        <!-- Sidebar -->
        <aside class="dashboard-sidebar">
            <div style="padding:0 var(--space-xl);margin-bottom:var(--space-xl)">
                <div style="display:flex;align-items:center;gap:var(--space-md)">
                    <div class="avatar avatar-lg avatar-maroon">A</div>
                    <div>
                        <div style="font-weight:var(--fw-semibold)">Admin Panel</div>
                        <div style="font-size:var(--fs-xs);color:var(--text-muted)">Super Admin</div>
                    </div>
                </div>
            </div>
            <nav class="sidebar-nav">
                <div class="sidebar-section">
                    <div class="sidebar-section-title">Overview</div>
                    <div class="sidebar-link active"><i class="fas fa-tachometer-alt"></i> Dashboard</div>
                    <div class="sidebar-link"><i class="fas fa-chart-bar"></i> Analytics</div>
                    <div class="sidebar-link"><i class="fas fa-chart-pie"></i> Reports</div>
                </div>
                <div class="sidebar-section">
                    <div class="sidebar-section-title">Management</div>
                    <div class="sidebar-link"><i class="fas fa-users"></i> Users <span class="sidebar-badge">25K</span></div>
                    <div class="sidebar-link"><i class="fas fa-store"></i> Vendors <span class="sidebar-badge">5K</span></div>
                    <div class="sidebar-link"><i class="fas fa-tags"></i> Categories</div>
                    <div class="sidebar-link"><i class="fas fa-calendar"></i> Bookings</div>
                    <div class="sidebar-link"><i class="fas fa-flag"></i> Reports <span class="sidebar-badge" style="background:var(--error)">3</span></div>
                </div>
                <div class="sidebar-section">
                    <div class="sidebar-section-title">Tools</div>
                    <div class="sidebar-link"><i class="fas fa-check-double"></i> Verification</div>
                    <div class="sidebar-link"><i class="fas fa-bullhorn"></i> Promotions</div>
                    <div class="sidebar-link"><i class="fas fa-cog"></i> Settings</div>
                </div>
            </nav>
        </aside>

        <!-- Main -->
        <main class="dashboard-main">
            <div class="dashboard-header">
                <div>
                    <h2 class="dashboard-title">Admin Dashboard 🛡️</h2>
                    <p class="dashboard-subtitle">Platform overview and management console</p>
                </div>
                <div style="display:flex;gap:var(--space-sm)">
                    <button class="btn btn-outline btn-sm"><i class="fas fa-download"></i> Export Report</button>
                    <button class="btn btn-primary btn-sm"><i class="fas fa-plus"></i> Add Vendor</button>
                </div>
            </div>

            <!-- Platform Stats -->
            <div class="dash-stats-grid" style="grid-template-columns:repeat(5,1fr)">
                ${Components.dashStat('fas fa-users', 'blue', '25,432', 'Total Users')}
                ${Components.dashStat('fas fa-store', 'gold', '5,128', 'Total Vendors')}
                ${Components.dashStat('fas fa-calendar-check', 'green', '3,456', 'Total Bookings')}
                ${Components.dashStat('fas fa-rupee-sign', 'rose', '₹2.4Cr', 'Revenue (YTD)')}
                ${Components.dashStat('fas fa-star', 'gold', '4.7', 'Avg Rating')}
            </div>

            <!-- Charts Row -->
            <div style="display:grid;grid-template-columns:2fr 1fr;gap:var(--space-xl);margin-bottom:var(--space-xl)">
                <div class="dash-card">
                    <div class="dash-card-header">
                        <span class="dash-card-title"><i class="fas fa-chart-line" style="color:var(--gold)"></i> Growth Overview</span>
                        <div style="display:flex;gap:var(--space-xs)">
                            <button class="tab active" style="padding:4px 10px;font-size:var(--fs-xs)">Users</button>
                            <button class="tab" style="padding:4px 10px;font-size:var(--fs-xs)">Vendors</button>
                            <button class="tab" style="padding:4px 10px;font-size:var(--fs-xs)">Revenue</button>
                        </div>
                    </div>
                    <div class="dash-card-body">
                        <div class="admin-chart-placeholder" style="height:300px">
                            <div style="position:relative;z-index:1;display:flex;flex-direction:column;align-items:center">
                                <i class="fas fa-chart-line" style="font-size:3rem;margin-bottom:var(--space-sm);color:var(--gold)"></i>
                                <span>Platform Growth Chart</span>
                                <span style="font-size:var(--fs-xs);color:var(--text-muted);margin-top:4px">Users, vendors, and revenue trends</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="dash-card">
                    <div class="dash-card-header">
                        <span class="dash-card-title"><i class="fas fa-chart-pie" style="color:var(--gold)"></i> Category Split</span>
                    </div>
                    <div class="dash-card-body">
                        <div class="admin-chart-placeholder">
                            <div style="position:relative;z-index:1;display:flex;flex-direction:column;align-items:center">
                                <i class="fas fa-chart-pie" style="font-size:2.5rem;margin-bottom:var(--space-sm);color:var(--rose)"></i>
                                <span>Category Distribution</span>
                            </div>
                        </div>
                        <div style="margin-top:var(--space-lg)">
                            ${APP_DATA.categories.slice(0, 5).map((c, i) => {
                                const pct = [22, 18, 15, 12, 10][i];
                                return `
                                <div style="display:flex;align-items:center;gap:var(--space-sm);margin-bottom:var(--space-sm)">
                                    <span style="width:12px;height:12px;border-radius:3px;background:${['var(--gold)','var(--rose)','var(--maroon)','var(--deep-green)','var(--info)'][i]}"></span>
                                    <span style="flex:1;font-size:var(--fs-xs)">${c.name}</span>
                                    <strong style="font-size:var(--fs-xs)">${pct}%</strong>
                                </div>`;
                            }).join('')}
                        </div>
                    </div>
                </div>
            </div>

            <!-- Recent Activity & Pending Verification -->
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-xl);margin-bottom:var(--space-xl)">
                <!-- Recent Activity -->
                <div class="dash-card">
                    <div class="dash-card-header">
                        <span class="dash-card-title"><i class="fas fa-clock" style="color:var(--gold)"></i> Recent Activity</span>
                    </div>
                    <div class="dash-card-body" style="padding:0">
                        ${[
                            { icon: 'fa-user-plus', color: 'var(--info)', text: 'New user: Priya Sharma (Delhi)', time: '5 min ago' },
                            { icon: 'fa-store', color: 'var(--gold)', text: 'New vendor: DJ Rocks (Mumbai)', time: '15 min ago' },
                            { icon: 'fa-calendar-check', color: 'var(--success)', text: 'Booking confirmed: ₹3.5L', time: '1 hour ago' },
                            { icon: 'fa-star', color: 'var(--gold)', text: 'New review: 5★ for Shutter Stories', time: '2 hours ago' },
                            { icon: 'fa-flag', color: 'var(--error)', text: 'Report: Spam vendor flagged', time: '3 hours ago' },
                            { icon: 'fa-credit-card', color: 'var(--success)', text: 'Plan upgrade: Professional → Premium', time: '5 hours ago' }
                        ].map(a => `
                            <div style="display:flex;align-items:center;gap:var(--space-md);padding:var(--space-md) var(--space-xl);border-bottom:1px solid var(--divider)">
                                <i class="fas ${a.icon}" style="color:${a.color};width:20px;text-align:center"></i>
                                <span style="flex:1;font-size:var(--fs-sm)">${a.text}</span>
                                <span style="font-size:var(--fs-xs);color:var(--text-muted);white-space:nowrap">${a.time}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Pending Verifications -->
                <div class="dash-card">
                    <div class="dash-card-header">
                        <span class="dash-card-title"><i class="fas fa-shield-halved" style="color:var(--gold)"></i> Pending Verifications</span>
                        <span class="badge badge-gold">8 pending</span>
                    </div>
                    <div class="dash-card-body" style="padding:0">
                        ${[
                            { name: 'Sparkle Events', cat: 'Decorator', city: 'Mumbai' },
                            { name: 'Click Masters', cat: 'Photographer', city: 'Pune' },
                            { name: 'Divine Caterers', cat: 'Caterer', city: 'Delhi' },
                            { name: 'Harmony Band', cat: 'DJ/Band', city: 'Jaipur' }
                        ].map(v => `
                            <div style="display:flex;align-items:center;gap:var(--space-md);padding:var(--space-md) var(--space-xl);border-bottom:1px solid var(--divider)">
                                <div class="avatar avatar-sm avatar-gold">${v.name.charAt(0)}</div>
                                <div style="flex:1">
                                    <div style="font-weight:var(--fw-medium);font-size:var(--fs-sm)">${v.name}</div>
                                    <div style="font-size:var(--fs-xs);color:var(--text-muted)">${v.cat} • ${v.city}</div>
                                </div>
                                <div style="display:flex;gap:4px">
                                    <button class="btn btn-success btn-sm" style="padding:4px 10px" onclick="showToast('Approved!')"><i class="fas fa-check"></i></button>
                                    <button class="btn btn-danger btn-sm" style="padding:4px 10px" onclick="showToast('Rejected')"><i class="fas fa-times"></i></button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <!-- City-wise Stats -->
            <div class="dash-card">
                <div class="dash-card-header">
                    <span class="dash-card-title"><i class="fas fa-map" style="color:var(--gold)"></i> City-wise Performance</span>
                </div>
                <div style="overflow-x:auto">
                    <table class="dash-table">
                        <thead>
                            <tr>
                                <th>City</th>
                                <th>Vendors</th>
                                <th>Users</th>
                                <th>Bookings</th>
                                <th>Revenue</th>
                                <th>Growth</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${APP_DATA.cities.slice(0, 8).map((c, i) => `
                                <tr>
                                    <td><strong>${c.name}</strong></td>
                                    <td>${c.vendors}</td>
                                    <td>${Math.round(c.vendors * 3.2)}</td>
                                    <td>${Math.round(c.vendors * 0.4)}</td>
                                    <td style="color:var(--gold);font-weight:var(--fw-semibold)">₹${(c.vendors * 850 / 100000).toFixed(1)}L</td>
                                    <td style="color:var(--success)"><i class="fas fa-arrow-up"></i> ${12 + i * 3}%</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    </div>`;
}
