// EbookNest Main JavaScript
class EbookNest {
    constructor() {
        this.cart = [];
        this.books = [];
        this.currentFilter = 'all';
        this.init();
    }

    init() {
        this.initializeBooks();
        this.setupEventListeners();
        this.initializeAnimations();
        this.initializeTestimonialSlider();
        this.initializeHeroParticles();
        this.startDealCountdown();
        this.animateStats();
        this.revealElementsOnScroll();
    }

    initializeBooks() {
        this.books = [
            {
                id: 1,
                title: "Advanced Calculus Test Bank",
                author: "Dr. Sarah Johnson",
                price: 24.99,
                originalPrice: 49.99,
                category: "testbank",
                subject: "Mathematics",
                image: "https://kimi-web-img.moonshot.cn/img/www.wileyplus.com/12ec34dcfefcf89497e688ea66cd3a5f761e4881.jpg",
                rating: 4.8,
                reviews: 127,
                description: "Comprehensive test bank with 500+ practice problems and detailed solutions."
            },
            {
                id: 2,
                title: "Organic Chemistry Solutions",
                author: "Prof. Michael Chen",
                price: 29.99,
                originalPrice: 59.99,
                category: "textbook",
                subject: "Chemistry",
                image: "https://kimi-web-img.moonshot.cn/img/m.media-amazon.com/8e12dd904f24ffe89138a73e7fa2e977d2eb4c8c.jpg",
                rating: 4.9,
                reviews: 89,
                description: "Complete solutions manual covering all major organic chemistry topics."
            },
            {
                id: 3,
                title: "Business Strategy Textbook",
                author: "Dr. Lisa Anderson",
                price: 34.99,
                originalPrice: 69.99,
                category: "textbook",
                subject: "Business",
                image: "https://kimi-web-img.moonshot.cn/img/img-blog.csdnimg.cn/46fd50473a01a7231c7adf8bc2859c4aea1c4d96.jpeg",
                rating: 4.7,
                reviews: 156,
                description: "Modern business strategy concepts with real-world case studies."
            },
            {
                id: 4,
                title: "Python Programming Guide",
                author: "Alex Rodriguez",
                price: 19.99,
                originalPrice: 39.99,
                category: "studyguide",
                subject: "Computer Science",
                image: "https://kimi-web-img.moonshot.cn/img/i.ebayimg.com/fd6ee6d4006967547bc1c4d2cd1cd927fb8fdbc6.jpg",
                rating: 4.9,
                reviews: 203,
                description: "Comprehensive Python learning guide with hands-on projects."
            },
            {
                id: 5,
                title: "Statistics Study Companion",
                author: "Dr. Emily Watson",
                price: 22.99,
                originalPrice: 44.99,
                category: "studyguide",
                subject: "Mathematics",
                image: "https://kimi-web-img.moonshot.cn/img/m.media-amazon.com/72ba96a358c99bdff270a379ae0ed54c78fd2a5f.jpg",
                rating: 4.6,
                reviews: 94,
                description: "Statistical analysis made easy with step-by-step explanations."
            },
            {
                id: 6,
                title: "World History Textbook",
                author: "Prof. James Mitchell",
                price: 27.99,
                originalPrice: 54.99,
                category: "textbook",
                subject: "History",
                image: "https://kimi-web-img.moonshot.cn/img/m.media-amazon.com/d9d3dc04c7f729f0cd9ebde7e5b2c23c77dbe423.jpg",
                rating: 4.8,
                reviews: 78,
                description: "Comprehensive world history from ancient civilizations to modern times."
            },
            {
                id: 7,
                title: "Psychology Exam Prep",
                author: "Dr. Rachel Green",
                price: 21.99,
                originalPrice: 42.99,
                category: "testbank",
                subject: "Psychology",
                image: "https://kimi-web-img.moonshot.cn/img/researchmethod.net/9761e7bcc06bd3425ab5514d6a0bad263614a2a4.jpg",
                rating: 4.7,
                reviews: 112,
                description: "Complete psychology test preparation with practice exams."
            },
            {
                id: 8,
                title: "Economics Principles",
                author: "Prof. David Brown",
                price: 31.99,
                originalPrice: 63.99,
                category: "textbook",
                subject: "Economics",
                image: "https://kimi-web-img.moonshot.cn/img/cdn.educba.com/611725836dbfd3f185108076231ebe49364f7f18.png",
                rating: 4.8,
                reviews: 145,
                description: "Fundamental economic principles with contemporary applications."
            },
            {
                id: 9,
                title: "Biology Lab Manual",
                author: "Dr. Maria Santos",
                price: 18.99,
                originalPrice: 37.99,
                category: "studyguide",
                subject: "Biology",
                image: "https://kimi-web-img.moonshot.cn/img/textbooktrader.co.za/b34d54f6f58e27e79d31e265fb62cc5670ea5a42.jpg",
                rating: 4.6,
                reviews: 87,
                description: "Hands-on biology laboratory experiments and procedures."
            },
            {
                id: 10,
                title: "Physics Problem Sets",
                author: "Dr. Robert Lee",
                price: 25.99,
                originalPrice: 51.99,
                category: "testbank",
                subject: "Physics",
                image: "https://kimi-web-img.moonshot.cn/img/cdn11.bigcommerce.com/2a90f620b22eeb7aef6a4321f3747021c137bbef.jpg",
                rating: 4.9,
                reviews: 134,
                description: "Advanced physics problems with detailed step-by-step solutions."
            },
            {
                id: 11,
                title: "Literature Analysis Guide",
                author: "Prof. Catherine White",
                price: 16.99,
                originalPrice: 33.99,
                category: "studyguide",
                subject: "English",
                image: "https://kimi-web-img.moonshot.cn/img/img.alicdn.com/cec70c060f12b86720ba15cbf7ac1204ba79c1de.jpg",
                rating: 4.5,
                reviews: 69,
                description: "Literary analysis techniques for classical and modern works."
            },
            {
                id: 12,
                title: "Sociology Research Methods",
                author: "Dr. Kevin Johnson",
                price: 23.99,
                originalPrice: 47.99,
                category: "textbook",
                subject: "Sociology",
                image: "https://kimi-web-img.moonshot.cn/img/i.ebayimg.com/7bdeb87f73949c47256ad1f20cb535f858cfe59a.jpg",
                rating: 4.7,
                reviews: 91,
                description: "Comprehensive guide to sociological research methodologies."
            },
            {
                id: 13,
                title: "Accounting Fundamentals",
                author: "Prof. Amanda Davis",
                price: 28.99,
                originalPrice: 57.99,
                category: "textbook",
                subject: "Business",
                image: "https://kimi-web-img.moonshot.cn/img/cdn10.bigcommerce.com/c877b1c51cece5d80018ecd8e70790a8cb382db9.jpg",
                rating: 4.8,
                reviews: 108,
                description: "Essential accounting principles for business students."
            },
            {
                id: 14,
                title: "Marketing Strategy Textbook",
                author: "Dr. Jennifer Wilson",
                price: 32.99,
                originalPrice: 65.99,
                category: "textbook",
                subject: "Business",
                image: "https://kimi-web-img.moonshot.cn/img/mazananews.com/4cd93d1b950096b513f4be854cc666aae110df4c.png",
                rating: 4.9,
                reviews: 176,
                description: "Modern marketing strategies for digital age businesses."
            },
            {
                id: 15,
                title: "Nursing Practice Tests",
                author: "Dr. Lisa Thompson",
                price: 26.99,
                originalPrice: 53.99,
                category: "testbank",
                subject: "Healthcare",
                image: "https://kimi-web-img.moonshot.cn/img/sochbadlobymak.com/0ddf99a5ddae581bb587cb0e05fa4e3e2318d7e8.jpeg",
                rating: 4.8,
                reviews: 143,
                description: "Comprehensive nursing practice tests for certification prep."
            }
        ];
        
        this.renderBooks();
    }

    setupEventListeners() {
        // Cart functionality
        document.getElementById('cartBtn').addEventListener('click', () => this.toggleCart());
        document.getElementById('closeCart').addEventListener('click', () => this.closeCart());
        document.getElementById('checkoutBtn').addEventListener('click', () => this.proceedToCheckout());

        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.filterBooks(e.target.dataset.filter));
        });

        // Search functionality
        document.getElementById('searchInput').addEventListener('input', (e) => this.searchBooks(e.target.value));

        // Newsletter subscription
        document.getElementById('subscribeBtn').addEventListener('click', () => this.subscribeNewsletter());

        // Deal claim button
        document.getElementById('claimDealBtn').addEventListener('click', () => this.claimDeal());

        // Watch demo button
        document.getElementById('watchDemoBtn').addEventListener('click', () => this.showDemo());

        // User menu
        document.getElementById('userBtn').addEventListener('click', () => this.showUserMenu());

        // Notification close
        document.getElementById('closeNotification').addEventListener('click', () => this.hideNotification());
    }

    renderBooks() {
        const grid = document.getElementById('bookGrid');
        const filteredBooks = this.currentFilter === 'all' 
            ? this.books.slice(0, 8) 
            : this.books.filter(book => book.category === this.currentFilter).slice(0, 8);

        grid.innerHTML = filteredBooks.map(book => `
            <div class="book-card bg-white rounded-xl shadow-lg overflow-hidden reveal-up" data-category="${book.category}">
                <div class="relative">
                    <img src="${book.image}" alt="${book.title}" class="w-full h-64 object-cover">
                    <div class="absolute top-4 right-4 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                        ${Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)}% OFF
                    </div>
                </div>
                
                <div class="p-6">
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-xs font-semibold text-blue-600 uppercase tracking-wide">${book.subject}</span>
                        <div class="flex items-center">
                            <div class="flex text-yellow-400 mr-1">
                                ${Array(5).fill(0).map((_, i) => `
                                    <svg class="h-3 w-3 ${i < Math.floor(book.rating) ? 'fill-current' : 'text-gray-300'}" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                                    </svg>
                                `).join('')}
                            </div>
                            <span class="text-xs text-gray-500">(${book.reviews})</span>
                        </div>
                    </div>
                    
                    <h3 class="font-semibold text-lg text-gray-900 mb-2 line-clamp-2">${book.title}</h3>
                    <p class="text-sm text-gray-600 mb-3">by ${book.author}</p>
                    <p class="text-xs text-gray-500 mb-4 line-clamp-2">${book.description}</p>
                    
                    <div class="flex items-center justify-between mb-4">
                        <div>
                            <span class="text-2xl font-bold text-gray-900">$${book.price}</span>
                            <span class="text-sm text-gray-500 line-through ml-2">$${book.originalPrice}</span>
                        </div>
                        <div class="text-right">
                            <div class="text-xs text-gray-500">Pay with</div>
                            <div class="font-semibold text-blue-600">USDT</div>
                        </div>
                    </div>
                    
                    <button onclick="ebookNest.addToCart(${book.id})" class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                        Add to Cart
                    </button>
                </div>
            </div>
        `).join('');

        // Re-trigger reveal animations for new elements
        setTimeout(() => this.revealElementsOnScroll(), 100);
    }

    filterBooks(filter) {
        this.currentFilter = filter;
        
        // Update filter button states
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active', 'bg-blue-600', 'text-white');
            btn.classList.add('bg-gray-200', 'text-gray-700');
        });
        
        const activeBtn = document.querySelector(`[data-filter="${filter}"]`);
        activeBtn.classList.remove('bg-gray-200', 'text-gray-700');
        activeBtn.classList.add('active', 'bg-blue-600', 'text-white');

        // Animate out current books
        const currentBooks = document.querySelectorAll('.book-card');
        currentBooks.forEach((book, index) => {
            anime({
                targets: book,
                opacity: 0,
                translateY: 30,
                delay: index * 50,
                duration: 300,
                easing: 'easeOutCubic',
                complete: () => {
                    if (index === currentBooks.length - 1) {
                        this.renderBooks();
                        this.animateBookCards();
                    }
                }
            });
        });
    }

    searchBooks(query) {
        const grid = document.getElementById('bookGrid');
        const filteredBooks = this.books.filter(book => 
            book.title.toLowerCase().includes(query.toLowerCase()) ||
            book.author.toLowerCase().includes(query.toLowerCase()) ||
            book.subject.toLowerCase().includes(query.toLowerCase())
        ).slice(0, 8);

        if (query.length === 0) {
            this.renderBooks();
            return;
        }

        grid.innerHTML = filteredBooks.map(book => `
            <div class="book-card bg-white rounded-xl shadow-lg overflow-hidden reveal-up" data-category="${book.category}">
                <div class="relative">
                    <img src="${book.image}" alt="${book.title}" class="w-full h-64 object-cover">
                    <div class="absolute top-4 right-4 bg-red-500 text-white px-2 py-1 rounded text-sm font-bold">
                        ${Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)}% OFF
                    </div>
                </div>
                
                <div class="p-6">
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-xs font-semibold text-blue-600 uppercase tracking-wide">${book.subject}</span>
                        <div class="flex items-center">
                            <div class="flex text-yellow-400 mr-1">
                                ${Array(5).fill(0).map((_, i) => `
                                    <svg class="h-3 w-3 ${i < Math.floor(book.rating) ? 'fill-current' : 'text-gray-300'}" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                                    </svg>
                                `).join('')}
                            </div>
                            <span class="text-xs text-gray-500">(${book.reviews})</span>
                        </div>
                    </div>
                    
                    <h3 class="font-semibold text-lg text-gray-900 mb-2 line-clamp-2">${book.title}</h3>
                    <p class="text-sm text-gray-600 mb-3">by ${book.author}</p>
                    <p class="text-xs text-gray-500 mb-4 line-clamp-2">${book.description}</p>
                    
                    <div class="flex items-center justify-between mb-4">
                        <div>
                            <span class="text-2xl font-bold text-gray-900">$${book.price}</span>
                            <span class="text-sm text-gray-500 line-through ml-2">$${book.originalPrice}</span>
                        </div>
                        <div class="text-right">
                            <div class="text-xs text-gray-500">Pay with</div>
                            <div class="font-semibold text-blue-600">USDT</div>
                        </div>
                    </div>
                    
                    <button onclick="ebookNest.addToCart(${book.id})" class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                        Add to Cart
                    </button>
                </div>
            </div>
        `).join('');

        this.animateBookCards();
    }

    addToCart(bookId) {
        const book = this.books.find(b => b.id === bookId);
        if (!book) return;

        const existingItem = this.cart.find(item => item.id === bookId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({ ...book, quantity: 1 });
        }

        this.updateCartUI();
        this.showNotification(`${book.title} added to cart!`);
        this.animateCartIcon();
    }

    removeFromCart(bookId) {
        this.cart = this.cart.filter(item => item.id !== bookId);
        this.updateCartUI();
    }

    updateCartQuantity(bookId, quantity) {
        const item = this.cart.find(item => item.id === bookId);
        if (item) {
            item.quantity = Math.max(0, quantity);
            if (item.quantity === 0) {
                this.removeFromCart(bookId);
            } else {
                this.updateCartUI();
            }
        }
    }

    updateCartUI() {
        const cartCount = document.getElementById('cartCount');
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        const checkoutBtn = document.getElementById('checkoutBtn');

        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        const totalPrice = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        cartCount.textContent = totalItems;
        cartTotal.textContent = `$${totalPrice.toFixed(2)}`;

        if (this.cart.length === 0) {
            cartItems.innerHTML = `
                <div class="text-center text-gray-500 py-12">
                    <svg class="h-16 w-16 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h9m-9 0h9"></path>
                    </svg>
                    <p>Your cart is empty</p>
                </div>
            `;
            checkoutBtn.disabled = true;
        } else {
            cartItems.innerHTML = this.cart.map(item => `
                <div class="flex items-center space-x-4 p-4 border-b">
                    <img src="${item.image}" alt="${item.title}" class="w-16 h-16 object-cover rounded">
                    <div class="flex-1">
                        <h4 class="font-semibold text-sm text-gray-900">${item.title}</h4>
                        <p class="text-xs text-gray-600">${item.author}</p>
                        <div class="flex items-center space-x-2 mt-2">
                            <button onclick="ebookNest.updateCartQuantity(${item.id}, ${item.quantity - 1})" class="w-6 h-6 bg-gray-200 rounded text-xs">-</button>
                            <span class="text-sm">${item.quantity}</span>
                            <button onclick="ebookNest.updateCartQuantity(${item.id}, ${item.quantity + 1})" class="w-6 h-6 bg-gray-200 rounded text-xs">+</button>
                        </div>
                    </div>
                    <div class="text-right">
                        <div class="font-semibold text-gray-900">$${(item.price * item.quantity).toFixed(2)}</div>
                        <button onclick="ebookNest.removeFromCart(${item.id})" class="text-red-500 text-xs mt-1">Remove</button>
                    </div>
                </div>
            `).join('');
            checkoutBtn.disabled = false;
        }
    }

    toggleCart() {
        const sidebar = document.getElementById('cartSidebar');
        sidebar.classList.toggle('translate-x-full');
    }

    closeCart() {
        const sidebar = document.getElementById('cartSidebar');
        sidebar.classList.add('translate-x-full');
    }

    animateCartIcon() {
        const cartCount = document.getElementById('cartCount');
        cartCount.classList.add('cart-count');
        setTimeout(() => cartCount.classList.remove('cart-count'), 600);
    }

    proceedToCheckout() {
        if (this.cart.length === 0) return;
        
        this.showNotification('Redirecting to secure USDT payment...');
        // In a real app, this would redirect to payment processing
        setTimeout(() => {
            this.showNotification('Payment simulation complete! Books will be delivered to your email.');
            this.cart = [];
            this.updateCartUI();
            this.closeCart();
        }, 2000);
    }

    showNotification(message, type = 'success') {
        const toast = document.getElementById('notificationToast');
        const messageEl = document.getElementById('notificationMessage');
        
        messageEl.textContent = message;
        toast.classList.remove('translate-x-full');
        
        setTimeout(() => {
            toast.classList.add('translate-x-full');
        }, 4000);
    }

    hideNotification() {
        const toast = document.getElementById('notificationToast');
        toast.classList.add('translate-x-full');
    }

    subscribeNewsletter() {
        const email = document.getElementById('newsletterEmail').value;
        if (!email) {
            this.showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        this.showNotification('Thank you for subscribing! Welcome to EbookNest.');
        document.getElementById('newsletterEmail').value = '';
    }

    claimDeal() {
        this.showNotification('Deal claimed! Redirecting to secure checkout...');
        setTimeout(() => {
            this.showNotification('Complete your purchase with USDT to get instant access!');
        }, 2000);
    }

    showDemo() {
        this.showNotification('Demo feature coming soon! Experience our platform in action.');
    }

    showUserMenu() {
        this.showNotification('User dashboard coming soon! Manage your account and purchases.');
    }

    initializeAnimations() {
        // Animate hero elements on load
        anime.timeline()
            .add({
                targets: '.reveal-up',
                opacity: [0, 1],
                translateY: [30, 0],
                duration: 800,
                delay: anime.stagger(200),
                easing: 'easeOutCubic'
            });
    }

    animateBookCards() {
        const cards = document.querySelectorAll('.book-card');
        anime({
            targets: cards,
            opacity: [0, 1],
            translateY: [50, 0],
            scale: [0.9, 1],
            duration: 600,
            delay: anime.stagger(100),
            easing: 'easeOutCubic'
        });
    }

    initializeTestimonialSlider() {
        const splide = new Splide('#testimonialSlider', {
            type: 'loop',
            perPage: 1,
            perMove: 1,
            gap: '2rem',
            autoplay: true,
            interval: 5000,
            pauseOnHover: true,
            breakpoints: {
                768: {
                    perPage: 1
                }
            }
        });
        
        splide.mount();
    }

    initializeHeroParticles() {
        // P5.js sketch for hero background particles
        const sketch = (p) => {
            let particles = [];
            
            p.setup = () => {
                const canvas = p.createCanvas(window.innerWidth, window.innerHeight);
                canvas.parent('heroParticles');
                
                // Create particles
                for (let i = 0; i < 50; i++) {
                    particles.push({
                        x: p.random(p.width),
                        y: p.random(p.height),
                        vx: p.random(-1, 1),
                        vy: p.random(-1, 1),
                        size: p.random(2, 6),
                        opacity: p.random(0.1, 0.3)
                    });
                }
            };
            
            p.draw = () => {
                p.clear();
                
                particles.forEach(particle => {
                    // Update position
                    particle.x += particle.vx;
                    particle.y += particle.vy;
                    
                    // Wrap around edges
                    if (particle.x < 0) particle.x = p.width;
                    if (particle.x > p.width) particle.x = 0;
                    if (particle.y < 0) particle.y = p.height;
                    if (particle.y > p.height) particle.y = 0;
                    
                    // Draw particle
                    p.fill(255, 255, 255, particle.opacity * 255);
                    p.noStroke();
                    p.circle(particle.x, particle.y, particle.size);
                });
            };
            
            p.windowResized = () => {
                p.resizeCanvas(window.innerWidth, window.innerHeight);
            };
        };
        
        new p5(sketch);
    }

    startDealCountdown() {
        const timer = document.getElementById('dealTimer');
        const progress = document.getElementById('dealProgress');
        
        let timeLeft = 24 * 60 * 60; // 24 hours in seconds
        let progressWidth = 75; // Starting at 75%
        
        const updateTimer = () => {
            const hours = Math.floor(timeLeft / 3600);
            const minutes = Math.floor((timeLeft % 3600) / 60);
            const seconds = timeLeft % 60;
            
            timer.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            
            // Update progress bar
            progressWidth = Math.max(0, progressWidth - (100 / (24 * 60 * 60)));
            progress.style.width = `${progressWidth}%`;
            
            timeLeft--;
            if (timeLeft < 0) {
                timeLeft = 24 * 60 * 60; // Reset timer
                progressWidth = 100;
            }
        };
        
        updateTimer();
        setInterval(updateTimer, 1000);
    }

    animateStats() {
        const counters = document.querySelectorAll('.stats-counter');
        
        const animateCounter = (counter) => {
            const target = parseInt(counter.dataset.target);
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current).toLocaleString();
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target.toLocaleString();
                }
            };
            
            updateCounter();
        };
        
        // Intersection Observer for stats animation
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        });
        
        counters.forEach(counter => observer.observe(counter));
    }

    revealElementsOnScroll() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        document.querySelectorAll('.reveal-up').forEach(el => {
            observer.observe(el);
        });
    }
}

// Initialize EbookNest when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.ebookNest = new EbookNest();
});

// Handle page visibility for performance
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations when page is hidden
        anime.running.forEach(animation => animation.pause());
    } else {
        // Resume animations when page is visible
        anime.running.forEach(animation => animation.play());
    }
});