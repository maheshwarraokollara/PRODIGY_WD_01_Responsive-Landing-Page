// script.js
// Scroll-based navbar style change
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 40) {
        // script.js - cart, navbar, smooth scroll
        (function () {
            const $ = (s, ctx = document) => ctx.querySelector(s);
            const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));

            // Clean script: navbar, smooth scroll, cart
            (function () {
                const $ = (s, ctx = document) => ctx.querySelector(s);
                const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));

                // Navbar scroll effect
                function handleNavbarScroll() {
                    const navbar = $('.navbar');
                    if (!navbar) return;
                    navbar.classList.toggle('scrolled', window.scrollY > 40);
                }
                window.addEventListener('scroll', handleNavbarScroll);
                handleNavbarScroll();

                // Active nav link on scroll
                const sections = $$('section');
                const navLinks = $$('.nav-menu li a');
                function handleActiveLink() {
                    let current = '';
                    sections.forEach(section => {
                        const top = section.offsetTop - 80;
                        if (window.scrollY >= top) current = section.id || current;
                    });
                    navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === ('#' + current)));
                }
                window.addEventListener('scroll', handleActiveLink);
                handleActiveLink();

                // Smooth anchor scrolling
                navLinks.forEach(link => {
                    link.addEventListener('click', function (e) {
                        const href = this.getAttribute('href') || '';
                        if (!href.startsWith('#')) return;
                        const id = href.slice(1);
                        const target = document.getElementById(id);
                        if (target) {
                            e.preventDefault();
                            window.scrollTo({ top: target.offsetTop - 60, behavior: 'smooth' });
                        }
                    });
                });

                // Cart
                const cartToggle = $('#cart-toggle');
                const cartSidebar = $('#cart-sidebar');
                const cartClose = $('#cart-close');
                const cartItemsEl = $('#cart-items');
                const cartCountEl = $('#cart-count');
                const cartTotalEl = $('#cart-total');
                const checkoutBtn = $('#checkout-btn');

                let cart = [];
                try { cart = JSON.parse(localStorage.getItem('homefood_cart') || '[]'); } catch (e) { cart = []; }

                function saveCart() { localStorage.setItem('homefood_cart', JSON.stringify(cart)); }

                function renderCart() {
                    const count = cart.reduce((s, it) => s + it.qty, 0);
                    if (cartCountEl) cartCountEl.textContent = String(count);
                    if (!cartItemsEl) return;
                    cartItemsEl.innerHTML = '';
                    if (cart.length === 0) {
                        cartItemsEl.innerHTML = '<p class="empty">Your cart is empty.</p>';
                    } else {
                        cart.forEach(item => {
                            const el = document.createElement('div');
                            el.className = 'cart-item';
                            const img = item.image ? ('<img src="' + item.image + '" alt="' + item.title.replace(/"/g, '&quot;') + '">') : '';
                            el.innerHTML = '\n' + img + '\n<div class="meta"><h4>' + item.title + '</h4><p>$' + item.price.toFixed(2) + ' × ' + item.qty + '</p></div>\n<div class="actions"><button class="remove" data-id="' + item.id + '">−</button></div>\n';
                            cartItemsEl.appendChild(el);
                        });
                    }
                    const total = cart.reduce((s, it) => s + it.price * it.qty, 0);
                    if (cartTotalEl) cartTotalEl.textContent = total.toFixed(2);
                }

                function addToCart(item) {
                    const existing = cart.find(i => i.id === item.id);
                    if (existing) existing.qty += 1; else cart.push({ ...item, qty: 1 });
                    saveCart();
                    renderCart();
                    openCart();
                }

                function openCart() { if (cartSidebar) { cartSidebar.classList.add('open'); cartSidebar.setAttribute('aria-hidden', 'false'); } }
                function closeCart() { if (cartSidebar) { cartSidebar.classList.remove('open'); cartSidebar.setAttribute('aria-hidden', 'true'); } }

                if (cartToggle) cartToggle.addEventListener('click', openCart);
                if (cartClose) cartClose.addEventListener('click', closeCart);

                $$('.order-btn').forEach(btn => {
                    btn.addEventListener('click', () => {
                        const title = btn.getAttribute('data-product') || 'Item';
                        const price = parseFloat(btn.getAttribute('data-price') || '0') || 0;
                        const card = btn.closest('.product-card');
                        const image = (card && card.querySelector('.product-image')) ? card.querySelector('.product-image').src : '';
                        const id = card ? (card.dataset.id || title) : title;
                        addToCart({ id, title, price, image });
                    });
                });

                if (cartItemsEl) {
                    cartItemsEl.addEventListener('click', (e) => {
                        const btn = e.target.closest('button.remove');
                        if (!btn) return;
                        const id = btn.getAttribute('data-id');
                        const idx = cart.findIndex(i => i.id === id);
                        if (idx > -1) {
                            cart[idx].qty -= 1;
                            if (cart[idx].qty <= 0) cart.splice(idx, 1);
                            saveCart();
                            renderCart();
                        }
                    });
                }

                if (checkoutBtn) {
                    checkoutBtn.addEventListener('click', () => {
                        if (cart.length === 0) { alert('Your cart is empty.'); return; }
                        const total = cart.reduce((s, it) => s + it.price * it.qty, 0).toFixed(2);
                        if (confirm('Proceed to checkout — total $' + total + '?')) {
                            alert('Thank you! Your order has been placed.');
                            cart = [];
                            saveCart();
                            renderCart();
                            closeCart();
                        }
                    });
                }

                renderCart();
            })();
                            const id = btn.getAttribute('data-id');
