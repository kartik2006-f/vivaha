/* ========================================
   VIVĀHA — Data Layer
   All mock data for the wedding marketplace
   ======================================== */

const APP_DATA = {
    // ---- Vendor Categories ----
    categories: [
        { id: 'wedding-planner', name: 'Wedding Planner', icon: 'fas fa-gem', emoji: '💎', count: 245, desc: 'End-to-end wedding planning & coordination' },
        { id: 'photographer', name: 'Photographer', icon: 'fas fa-camera', emoji: '📸', count: 512, desc: 'Capture every precious moment' },
        { id: 'videographer', name: 'Videographer', icon: 'fas fa-video', emoji: '🎬', count: 198, desc: 'Cinematic wedding films & reels' },
        { id: 'tent-house', name: 'Tent House', icon: 'fas fa-campground', emoji: '⛺', count: 167, desc: 'Pandal, shamiyana & tent services' },
        { id: 'decorator', name: 'Wedding Decorator', icon: 'fas fa-palette', emoji: '🎨', count: 389, desc: 'Stage, mandap & venue decoration' },
        { id: 'lighting', name: 'Lighting Services', icon: 'fas fa-lightbulb', emoji: '💡', count: 134, desc: 'LED, fairy lights & DJ lighting' },
        { id: 'caterer', name: 'Caterer', icon: 'fas fa-utensils', emoji: '🍽️', count: 423, desc: 'Multi-cuisine wedding catering' },
        { id: 'makeup-artist', name: 'Makeup Artist', icon: 'fas fa-spa', emoji: '💄', count: 356, desc: 'Bridal & party makeup services' },
        { id: 'mehendi-artist', name: 'Mehendi Artist', icon: 'fas fa-hand-sparkles', emoji: '🤲', count: 210, desc: 'Traditional & modern mehendi' },
        { id: 'dj-band', name: 'DJ / Band / Music', icon: 'fas fa-music', emoji: '🎵', count: 278, desc: 'DJ, live band & sangeet music' },
        { id: 'venue', name: 'Wedding Venue', icon: 'fas fa-hotel', emoji: '🏛️', count: 345, desc: 'Banquet halls & wedding venues' },
        { id: 'florist', name: 'Florist', icon: 'fas fa-seedling', emoji: '💐', count: 156, desc: 'Fresh flower arrangements & decor' },
        { id: 'bridal-wear', name: 'Bridal & Groom Wear', icon: 'fas fa-tshirt', emoji: '👗', count: 289, desc: 'Lehenga, sherwani & wedding outfits' },
        { id: 'invitation', name: 'Invitation & Printing', icon: 'fas fa-envelope-open-text', emoji: '💌', count: 134, desc: 'Wedding cards & digital invites' },
        { id: 'transport', name: 'Baraat / Transport', icon: 'fas fa-car', emoji: '🚗', count: 98, desc: 'Vintage cars, baraat band & transport' },
        { id: 'pandit', name: 'Pandit / Priest', icon: 'fas fa-om', emoji: '🙏', count: 145, desc: 'Wedding ceremony rituals & prayers' },
        { id: 'choreographer', name: 'Choreographer', icon: 'fas fa-person-walking', emoji: '💃', count: 87, desc: 'Sangeet & wedding dance choreography' },
        { id: 'anchor', name: 'Event Host / Anchor', icon: 'fas fa-microphone', emoji: '🎤', count: 112, desc: 'Emcee & event hosting services' }
    ],

    // ---- Cities ----
    cities: [
        { name: 'Delhi', vendors: 1240, gradient: 'linear-gradient(135deg, #6B1D34, #B74D6C)' },
        { name: 'Mumbai', vendors: 980, gradient: 'linear-gradient(135deg, #1E4D3A, #2D7055)' },
        { name: 'Jaipur', vendors: 756, gradient: 'linear-gradient(135deg, #C6973F, #9A7330)' },
        { name: 'Lucknow', vendors: 534, gradient: 'linear-gradient(135deg, #8A3550, #B74D6C)' },
        { name: 'Bangalore', vendors: 890, gradient: 'linear-gradient(135deg, #1E4D3A, #C6973F)' },
        { name: 'Noida', vendors: 456, gradient: 'linear-gradient(135deg, #6B1D34, #9A7330)' },
        { name: 'Gurgaon', vendors: 678, gradient: 'linear-gradient(135deg, #C6973F, #B74D6C)' },
        { name: 'Meerut', vendors: 234, gradient: 'linear-gradient(135deg, #1E4D3A, #6B1D34)' },
        { name: 'Chandigarh', vendors: 345, gradient: 'linear-gradient(135deg, #9A7330, #B74D6C)' },
        { name: 'Hyderabad', vendors: 670, gradient: 'linear-gradient(135deg, #6B1D34, #1E4D3A)' },
        { name: 'Kolkata', vendors: 540, gradient: 'linear-gradient(135deg, #C6973F, #1E4D3A)' },
        { name: 'Pune', vendors: 478, gradient: 'linear-gradient(135deg, #B74D6C, #C6973F)' }
    ],

    // ---- Vendors ----
    vendors: [
        {
            id: 'v001', name: 'Royal Celebrations', category: 'wedding-planner', city: 'Delhi',
            rating: 4.9, reviews: 328, price: 150000, priceLabel: '₹1.5L onwards',
            verified: true, featured: true, about: 'Award-winning wedding planners with 12+ years of experience. We specialize in luxury destination weddings across India, blending traditional elegance with modern celebrations.',
            services: ['Full Wedding Planning', 'Day-of Coordination', 'Destination Weddings', 'Vendor Management', 'Budget Planning', 'Guest Management'],
            packages: [
                { name: 'Silver', price: '₹1.5L', features: ['Day-of coordination', 'Vendor referrals', 'Timeline management', 'Basic decor consultation'] },
                { name: 'Gold', price: '₹3.5L', popular: true, features: ['Full planning & design', 'Vendor management', 'Budget tracking', 'Decor setup', 'Guest coordination'] },
                { name: 'Platinum', price: '₹8L+', features: ['Everything in Gold', 'Destination wedding', 'Luxury decor', 'Personal concierge', 'Pre-wedding events'] }
            ],
            portfolio: ['📸', '🎬', '💐', '🎨', '✨', '💎', '🕊️', '🎭'],
            reviewsList: [
                { name: 'Priya & Rahul', avatar: 'PR', rating: 5, date: 'Dec 2024', text: 'Royal Celebrations made our wedding day absolutely magical! Every detail was perfect.' },
                { name: 'Ananya & Vikram', avatar: 'AV', rating: 5, date: 'Nov 2024', text: 'Best decision we made was hiring RC. Professional, creative, and so caring!' },
                { name: 'Neha & Arjun', avatar: 'NA', rating: 4, date: 'Oct 2024', text: 'Great team and amazing execution. Minor timing issues but overall fantastic.' }
            ]
        },
        {
            id: 'v002', name: 'Shutter Stories', category: 'photographer', city: 'Mumbai',
            rating: 4.8, reviews: 456, price: 50000, priceLabel: '₹50K onwards',
            verified: true, featured: true, about: 'Candid wedding photography that tells your love story. Featured in Vogue India, WeddingSutra, and ShaadiWish.',
            services: ['Candid Photography', 'Traditional Photography', 'Pre-Wedding Shoots', 'Album Design', 'Drone Photography'],
            packages: [
                { name: 'Essential', price: '₹50K', features: ['8 hours coverage', '300+ edited photos', 'Online gallery', 'Basic album'] },
                { name: 'Premium', price: '₹1.2L', popular: true, features: ['Full day coverage', '500+ edited photos', 'Pre-wedding shoot', 'Premium album', 'Drone shots'] },
                { name: 'Luxury', price: '₹2.5L+', features: ['Multi-day coverage', '1000+ photos', 'Cinematic film', '2 photographers', 'Destination shoot'] }
            ],
            portfolio: ['📸', '🌅', '💑', '🌸', '💍', '🎊', '🏰', '🌙'],
            reviewsList: [
                { name: 'Megha & Suresh', avatar: 'MS', rating: 5, date: 'Jan 2025', text: 'The most beautiful photos we have ever seen! Every emotion captured perfectly.' },
                { name: 'Ritu & Karan', avatar: 'RK', rating: 5, date: 'Dec 2024', text: 'Shutter Stories delivered beyond our expectations. Truly artistic work!' }
            ]
        },
        {
            id: 'v003', name: 'DreamFrame Films', category: 'videographer', city: 'Jaipur',
            rating: 4.7, reviews: 189, price: 75000, priceLabel: '₹75K onwards',
            verified: true, featured: false, about: 'Cinematic wedding films that you will watch again and again. We bring Hollywood-level filmmaking to Indian weddings.',
            services: ['Cinematic Films', 'Traditional Video', 'Drone Aerial', 'Same-Day Edit', 'Social Media Reels'],
            packages: [
                { name: 'Classic', price: '₹75K', features: ['Single camera', 'Highlight reel', 'Traditional coverage', '4K quality'] },
                { name: 'Cinematic', price: '₹1.5L', popular: true, features: ['Multi-camera', 'Cinematic film', 'Same-day edit', 'Drone shots', 'Social reels'] },
                { name: 'Blockbuster', price: '₹3L+', features: ['Full production team', 'Music licensing', 'Feature-length film', 'All events coverage'] }
            ],
            portfolio: ['🎬', '🎥', '🎞️', '📽️', '🌅', '💒', '🎭', '✨'],
            reviewsList: [
                { name: 'Simran & Raj', avatar: 'SR', rating: 5, date: 'Nov 2024', text: 'Our wedding film looks like a Bollywood movie! DreamFrame is incredibly talented.' }
            ]
        },
        {
            id: 'v004', name: 'Regal Mandap Decorators', category: 'decorator', city: 'Delhi',
            rating: 4.8, reviews: 267, price: 100000, priceLabel: '₹1L onwards',
            verified: true, featured: true, about: 'Transform your venue into a fairy tale. Specializing in luxury mandap, stage, and venue decoration with fresh flowers.',
            services: ['Stage Decoration', 'Mandap Setup', 'Entrance Decor', 'Floral Arrangements', 'Light Decoration', 'Theme Weddings'],
            packages: [
                { name: 'Elegant', price: '₹1L', features: ['Stage decoration', 'Basic mandap', 'Entrance setup', 'Standard lighting'] },
                { name: 'Royal', price: '₹2.5L', popular: true, features: ['Premium stage', 'Luxury mandap', 'Full venue decor', 'Floral arrangements', 'Theme setup'] },
                { name: 'Imperial', price: '₹5L+', features: ['Celebrity-grade decor', 'Imported flowers', 'Custom installations', 'Multiple venues', 'Concept design'] }
            ],
            portfolio: ['🎨', '🌸', '💐', '✨', '🕯️', '🎭', '👑', '🏰'],
            reviewsList: [
                { name: 'Kavita & Mohit', avatar: 'KM', rating: 5, date: 'Jan 2025', text: 'The decoration was breathtaking! Every guest was amazed by the beautiful mandap.' }
            ]
        },
        {
            id: 'v005', name: 'Spice Kitchen Caterers', category: 'caterer', city: 'Lucknow',
            rating: 4.9, reviews: 534, price: 800, priceLabel: '₹800/plate onwards',
            verified: true, featured: true, about: 'Awadhi cuisine specialists serving 50+ dishes. From royal Lucknowi biryani to contemporary fusion, we make every plate memorable.',
            services: ['Vegetarian Menu', 'Non-Vegetarian Menu', 'Live Counters', 'Dessert Station', 'Beverage Service', 'Chaat Counter'],
            packages: [
                { name: 'Classic Menu', price: '₹800/plate', features: ['20 items menu', 'Welcome drinks', 'Basic setup', 'Service staff'] },
                { name: 'Royal Feast', price: '₹1,500/plate', popular: true, features: ['35 items menu', 'Live counters', 'Dessert bar', 'Premium setup', 'Uniformed staff'] },
                { name: 'Maharaja Package', price: '₹2,500/plate', features: ['50+ items', 'International cuisine', 'Personal chef', 'Luxury presentation', 'Full bar'] }
            ],
            portfolio: ['🍽️', '🍛', '🎂', '🍰', '🥘', '🍜', '🍢', '🧁'],
            reviewsList: [
                { name: 'Deepak & Sneha', avatar: 'DS', rating: 5, date: 'Feb 2025', text: 'The food was the highlight of our wedding! Guests are still talking about it.' }
            ]
        },
        {
            id: 'v006', name: 'Glow & Grace', category: 'makeup-artist', city: 'Mumbai',
            rating: 4.7, reviews: 290, price: 25000, priceLabel: '₹25K onwards',
            verified: true, featured: false, about: 'Celebrity makeup artist specializing in bridal looks. Featured in Femina, Elle, and Brides Today magazine.',
            services: ['Bridal Makeup', 'Party Makeup', 'Engagement Look', 'Hair Styling', 'Draping', 'Pre-bridal Skincare'],
            packages: [
                { name: 'Bride Basic', price: '₹25K', features: ['Bridal makeup', 'Hair styling', 'Draping', 'Touch-up kit'] },
                { name: 'Bride Premium', price: '₹50K', popular: true, features: ['HD airbrush makeup', 'Hair styling', 'Engagement look', 'Trial session', 'False lashes'] },
                { name: 'Bride Luxe', price: '₹1L+', features: ['All events coverage', 'MAC/Huda products', 'Family makeup (5)', 'Personal assistant', 'International products'] }
            ],
            portfolio: ['💄', '💅', '👰', '✨', '🌟', '💎', '🪷', '🌸'],
            reviewsList: [
                { name: 'Ishita', avatar: 'I', rating: 5, date: 'Jan 2025', text: 'I felt like a queen on my wedding day! The makeup lasted the entire event.' }
            ]
        },
        {
            id: 'v007', name: 'Sargam Music & DJ', category: 'dj-band', city: 'Noida',
            rating: 4.6, reviews: 178, price: 35000, priceLabel: '₹35K onwards',
            verified: false, featured: false, about: 'Professional DJ services, live band, and dhol players for sangeet, mehndi, and baraat. 500+ events executed.',
            services: ['DJ Services', 'Live Band', 'Dhol Players', 'Sound System', 'LED Dance Floor', 'Fog Machine'],
            packages: [
                { name: 'Beat Basic', price: '₹35K', features: ['DJ with sound system', '4 hours', 'Basic lighting', 'Mic for hosts'] },
                { name: 'Beat Premium', price: '₹75K', popular: true, features: ['DJ + Dhol', '6 hours', 'LED dance floor', 'Fog machine', 'Party lights'] },
                { name: 'Beat Ultimate', price: '₹1.5L+', features: ['DJ + Live band + Dhol', 'Full event coverage', 'Concert-grade sound', 'Complete lighting', 'MC hosting'] }
            ],
            portfolio: ['🎵', '🎶', '🎧', '🥁', '🎺', '🪘', '🎤', '🎸'],
            reviewsList: []
        },
        {
            id: 'v008', name: 'Mehndi by Razia', category: 'mehendi-artist', city: 'Jaipur',
            rating: 4.9, reviews: 412, price: 15000, priceLabel: '₹15K onwards',
            verified: true, featured: true, about: 'Award-winning mehendi artist from Jaipur with 18 years of experience. Specializing in Rajasthani, Arabic, and contemporary designs.',
            services: ['Bridal Mehendi', 'Guest Mehendi', 'Arabic Designs', 'Contemporary Patterns', 'Engagement Mehendi', 'Baby Shower'],
            packages: [
                { name: 'Essential', price: '₹15K', features: ['Bridal mehendi (both hands)', 'Standard henna', '3 hours'] },
                { name: 'Grand', price: '₹30K', popular: true, features: ['Full bridal (hands + feet)', 'Premium henna', '10 guests included', '5 hours'] },
                { name: 'Royal', price: '₹60K+', features: ['Full bridal elaborate', 'Organic imported henna', '30 guests', 'Full day event', 'Custom designs'] }
            ],
            portfolio: ['🤲', '🌿', '✋', '💅', '🌸', '🪷', '🎨', '✨'],
            reviewsList: [
                { name: 'Pooja', avatar: 'P', rating: 5, date: 'Dec 2024', text: 'Razia ji\'s work is pure art. My bridal mehendi was the talk of the wedding!' }
            ]
        },
        {
            id: 'v009', name: 'Grand Pavilion', category: 'venue', city: 'Gurgaon',
            rating: 4.5, reviews: 156, price: 200000, priceLabel: '₹2L onwards',
            verified: true, featured: false, about: 'Luxury banquet hall with capacity of 300-2000 guests. AC halls, lush lawns, and rooftop terrace.',
            services: ['Indoor Hall', 'Outdoor Lawn', 'Rooftop Terrace', 'Valet Parking', 'In-house Catering', 'Guest Rooms'],
            packages: [
                { name: 'Silver Hall', price: '₹2L', features: ['AC hall (300 guests)', 'Basic decor', 'Parking (50 cars)', 'Sound system'] },
                { name: 'Gold Lawn', price: '₹4L', popular: true, features: ['Lawn (800 guests)', 'Stage setup', 'Premium decor', 'Valet parking', 'Guest rooms (5)'] },
                { name: 'Platinum Estate', price: '₹8L+', features: ['Full property access', 'Up to 2000 guests', 'Luxury decor', 'In-house catering', 'Guest rooms (20)'] }
            ],
            portfolio: ['🏛️', '🏰', '🌳', '✨', '🕯️', '🎆', '🌙', '💒'],
            reviewsList: []
        },
        {
            id: 'v010', name: 'Bright Sparks Lighting', category: 'lighting', city: 'Delhi',
            rating: 4.4, reviews: 89, price: 30000, priceLabel: '₹30K onwards',
            verified: false, featured: false, about: 'Professional wedding lighting with LED, fairy lights, chandeliers, and DJ concert lighting.',
            services: ['LED Wall', 'Fairy Lights', 'Chandeliers', 'Uplighting', 'DJ Lights', 'Spotlight'],
            packages: [
                { name: 'Glow', price: '₹30K', features: ['Basic LED setup', 'Entry gate lights', '4 uplighters', 'Fairy light canopy'] },
                { name: 'Sparkle', price: '₹60K', popular: true, features: ['Full venue lighting', 'LED wall', 'Chandeliers', 'Fairy lights everywhere', 'Fog effects'] },
                { name: 'Dazzle', price: '₹1.2L+', features: ['Concert-grade setup', 'DMX controlled', 'Moving heads', 'Custom programming', 'Fireworks coordination'] }
            ],
            portfolio: ['💡', '✨', '🌟', '🕯️', '🎆', '🔆', '💫', '🎇'],
            reviewsList: []
        },
        {
            id: 'v011', name: 'Flower Power', category: 'florist', city: 'Bangalore',
            rating: 4.6, reviews: 134, price: 40000, priceLabel: '₹40K onwards',
            verified: true, featured: false, about: 'Premium floral arrangements using imported and seasonal flowers for weddings and events.',
            services: ['Mandap Flowers', 'Stage Arrangements', 'Bridal Bouquet', 'Car Decoration', 'Table Centerpieces', 'Flower Jewellery'],
            packages: [
                { name: 'Bloom', price: '₹40K', features: ['Mandap flowers', 'Entry decoration', 'Bridal bouquet', 'Seasonal flowers'] },
                { name: 'Garden', price: '₹80K', popular: true, features: ['Full venue flowers', 'Imported roses', 'Table centerpieces', 'Car decor', 'Petal shower'] },
                { name: 'Paradise', price: '₹1.5L+', features: ['Designer installations', 'Exotic flowers', 'Flower walls', 'Hanging arrangements', 'Multi-event'] }
            ],
            portfolio: ['💐', '🌸', '🌺', '🌹', '🌷', '🌻', '🪷', '🌼'],
            reviewsList: []
        },
        {
            id: 'v012', name: 'Sharma Tent House', category: 'tent-house', city: 'Meerut',
            rating: 4.3, reviews: 267, price: 50000, priceLabel: '₹50K onwards',
            verified: true, featured: false, about: '30 years of experience in shamiyana, pandal, and tent services for weddings and events across UP.',
            services: ['Shamiyana', 'Pandal Setup', 'AC Tents', 'Furniture Rental', 'Carpet & Flooring', 'Generator'],
            packages: [
                { name: 'Standard', price: '₹50K', features: ['Shamiyana (200 guests)', 'Chairs & tables', 'Basic carpet', 'Stage platform'] },
                { name: 'Premium', price: '₹1L', popular: true, features: ['AC pandal (500 guests)', 'VIP furniture', 'Premium carpet', 'Sofa lounge', 'Generator'] },
                { name: 'Royal', price: '₹2L+', features: ['Luxury AC tent (1000+)', 'Designer furniture', 'LED carpet', 'VIP lounges', 'Full infra'] }
            ],
            portfolio: ['⛺', '🏗️', '🎪', '💺', '🪑', '🎭', '✨', '🏰'],
            reviewsList: []
        }
    ],

    // ---- Testimonials ----
    testimonials: [
        {
            text: 'Vivāha made our wedding planning stress-free. We found the perfect photographer and decorator within minutes. The vendor profiles were so detailed and the reviews helped us choose with confidence.',
            name: 'Priya & Aditya Sharma',
            event: 'Wedding in Delhi, Dec 2024',
            avatar: 'PS',
            avatarClass: 'avatar-rose'
        },
        {
            text: 'As a vendor on Vivāha, I have received over 200 quality leads in just 6 months. The platform is professional and the support team is excellent. My business grew 3x!',
            name: 'Rajesh Kumar',
            event: 'Photographer, Mumbai',
            avatar: 'RK',
            avatarClass: 'avatar-gold'
        },
        {
            text: 'The budget planner and vendor comparison tools saved us lakhs! We compared 15 decorators and found an amazing team within our budget. Highly recommended for every couple.',
            name: 'Neha & Vikrant Chopra',
            event: 'Wedding in Jaipur, Jan 2025',
            avatar: 'NC',
            avatarClass: 'avatar-green'
        },
        {
            text: 'From mehendi to mandap, we booked everything through Vivāha. The verified badge gave us confidence and the checklist feature kept us organized throughout.',
            name: 'Simran & Arjun Malhotra',
            event: 'Wedding in Chandigarh, Feb 2025',
            avatar: 'SM',
            avatarClass: 'avatar-maroon'
        }
    ],

    // ---- How It Works ----
    howItWorks: {
        couples: [
            { step: 1, title: 'Search & Discover', desc: 'Browse 18+ categories and 5,000+ verified vendors across India', icon: 'fas fa-search' },
            { step: 2, title: 'Compare & Shortlist', desc: 'Compare pricing, portfolios, and reviews. Add favorites to your wishlist', icon: 'fas fa-balance-scale' },
            { step: 3, title: 'Connect & Discuss', desc: 'Send inquiry, chat with vendors, and discuss your requirements', icon: 'fas fa-comments' },
            { step: 4, title: 'Book & Celebrate', desc: 'Finalize your dream team and enjoy your perfect wedding day!', icon: 'fas fa-glass-cheers' }
        ],
        vendors: [
            { step: 1, title: 'Register Free', desc: 'Create your business profile in minutes', icon: 'fas fa-user-plus' },
            { step: 2, title: 'Build Portfolio', desc: 'Showcase your work with photos, videos & packages', icon: 'fas fa-images' },
            { step: 3, title: 'Receive Leads', desc: 'Get genuine inquiries from couples near you', icon: 'fas fa-inbox' },
            { step: 4, title: 'Grow Business', desc: 'Convert leads, get reviews, and build your brand', icon: 'fas fa-chart-line' }
        ]
    },

    // ---- FAQ ----
    faqs: [
        { q: 'How do I find the right vendor for my wedding?', a: 'Use our search and filter tools to browse vendors by category, city, budget, and rating. Check their portfolio, read reviews from real couples, and compare your favorites side by side before making a decision.' },
        { q: 'Is it free to use Vivāha as a couple?', a: 'Yes! Vivāha is completely free for couples. You can search vendors, compare prices, send inquiries, and use our wedding planning tools at no cost.' },
        { q: 'How does vendor verification work?', a: 'We verify vendors through a multi-step process including business registration check, portfolio review, and customer feedback analysis. Verified vendors display a green badge on their profile.' },
        { q: 'How much does it cost for vendors to list?', a: 'We offer a free basic listing. Premium plans start at ₹999/month which gives you priority listing, lead management tools, and analytics. Check our pricing page for details.' },
        { q: 'Can I book vendors directly through Vivāha?', a: 'Currently, Vivāha connects you with vendors through inquiries and chat. You can discuss and finalize bookings directly with the vendor. We are working on adding direct booking with payment support soon.' },
        { q: 'What cities does Vivāha cover?', a: 'We currently operate in 50+ cities across India including Delhi, Mumbai, Bangalore, Jaipur, Lucknow, Chandigarh, Hyderabad, Kolkata, Pune, Noida, Gurgaon, and more. We are expanding rapidly!' }
    ],

    // ---- Vendor Plans ----
    vendorPlans: [
        {
            name: 'Starter',
            price: 'Free',
            period: 'forever',
            features: [
                { text: 'Basic business profile', included: true },
                { text: 'Up to 5 portfolio photos', included: true },
                { text: '3 inquiries/month', included: true },
                { text: 'Category listing', included: true },
                { text: 'Priority listing', included: false },
                { text: 'Analytics dashboard', included: false },
                { text: 'Featured badge', included: false },
                { text: 'Unlimited leads', included: false }
            ]
        },
        {
            name: 'Professional',
            price: '₹999',
            period: '/month',
            featured: true,
            features: [
                { text: 'Enhanced profile page', included: true },
                { text: 'Up to 30 portfolio items', included: true },
                { text: '50 inquiries/month', included: true },
                { text: 'Priority in search results', included: true },
                { text: 'Analytics dashboard', included: true },
                { text: 'Chat with customers', included: true },
                { text: 'Featured badge', included: false },
                { text: 'Dedicated account manager', included: false }
            ]
        },
        {
            name: 'Premium',
            price: '₹2,499',
            period: '/month',
            features: [
                { text: 'Premium verified profile', included: true },
                { text: 'Unlimited portfolio items', included: true },
                { text: 'Unlimited inquiries', included: true },
                { text: 'Top search placement', included: true },
                { text: 'Advanced analytics', included: true },
                { text: 'Featured vendor badge', included: true },
                { text: 'Sponsored listing slots', included: true },
                { text: 'Dedicated account manager', included: true }
            ]
        }
    ],

    // ---- Wedding Checklist ----
    checklist: [
        { id: 'c1', text: 'Set wedding date', done: true, date: '12 months before' },
        { id: 'c2', text: 'Set budget', done: true, date: '12 months before' },
        { id: 'c3', text: 'Book wedding venue', done: true, date: '10 months before' },
        { id: 'c4', text: 'Hire wedding planner', done: true, date: '9 months before' },
        { id: 'c5', text: 'Book photographer & videographer', done: true, date: '8 months before' },
        { id: 'c6', text: 'Book caterer', done: false, date: '7 months before' },
        { id: 'c7', text: 'Finalize decorator', done: false, date: '6 months before' },
        { id: 'c8', text: 'Order wedding invitations', done: false, date: '5 months before' },
        { id: 'c9', text: 'Book DJ / Band', done: false, date: '5 months before' },
        { id: 'c10', text: 'Finalize bridal outfit', done: false, date: '4 months before' },
        { id: 'c11', text: 'Book makeup artist', done: false, date: '3 months before' },
        { id: 'c12', text: 'Book mehendi artist', done: false, date: '3 months before' },
        { id: 'c13', text: 'Arrange transport/baraat', done: false, date: '2 months before' },
        { id: 'c14', text: 'Book pandit/priest', done: false, date: '2 months before' },
        { id: 'c15', text: 'Final vendor confirmations', done: false, date: '1 week before' }
    ],

    // ---- Budget Items ----
    budgetItems: [
        { category: 'Venue', allocated: 500000, spent: 400000 },
        { category: 'Catering', allocated: 350000, spent: 0 },
        { category: 'Decoration', allocated: 250000, spent: 200000 },
        { category: 'Photography', allocated: 150000, spent: 120000 },
        { category: 'Videography', allocated: 100000, spent: 75000 },
        { category: 'Makeup', allocated: 50000, spent: 0 },
        { category: 'Mehendi', allocated: 30000, spent: 0 },
        { category: 'Music/DJ', allocated: 75000, spent: 0 },
        { category: 'Invitation', allocated: 40000, spent: 0 },
        { category: 'Clothing', allocated: 300000, spent: 150000 }
    ],

    // ---- Team ----
    team: [
        { name: 'Arjun Mehta', role: 'Founder & CEO', avatar: 'AM', avatarClass: 'avatar-gold' },
        { name: 'Priya Kapoor', role: 'Head of Operations', avatar: 'PK', avatarClass: 'avatar-rose' },
        { name: 'Vikram Singh', role: 'CTO', avatar: 'VS', avatarClass: 'avatar-green' },
        { name: 'Neha Sharma', role: 'Head of Marketing', avatar: 'NS', avatarClass: 'avatar-maroon' }
    ]
};

// Utility: format currency
function formatCurrency(amount) {
    if (amount >= 10000000) return '₹' + (amount / 10000000).toFixed(1) + ' Cr';
    if (amount >= 100000) return '₹' + (amount / 100000).toFixed(1) + 'L';
    if (amount >= 1000) return '₹' + (amount / 1000).toFixed(0) + 'K';
    return '₹' + amount;
}

// Utility: get category by id
function getCategoryById(id) {
    return APP_DATA.categories.find(c => c.id === id);
}

// Utility: get vendor by id
function getVendorById(id) {
    return APP_DATA.vendors.find(v => v.id === id);
}

// Utility: get vendors by category
function getVendorsByCategory(categoryId) {
    return APP_DATA.vendors.filter(v => v.category === categoryId);
}

// Utility: get vendors by city
function getVendorsByCity(city) {
    return APP_DATA.vendors.filter(v => v.city.toLowerCase() === city.toLowerCase());
}

// Utility: generate star rating HTML
function renderStars(rating) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            html += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 <= rating) {
            html += '<i class="fas fa-star-half-alt"></i>';
        } else {
            html += '<i class="far fa-star empty"></i>';
        }
    }
    return html;
}
