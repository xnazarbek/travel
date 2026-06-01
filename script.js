     // ========== DATA ==========
        const places = [
            { id: 1, name: "Milliy Taomlar", category: "restoran", rating: 4.8, description: "Eng zo'r o'zbek taomlari. Palov, shashlik, manti va boshqalar.", icon: "🍽️", address: "Amir Temur ko'chasi, 15", phone: "+998 90 111 22 33", likes: 245 },
            { id: 2, name: "Yashil Bog' Parki", category: "park", rating: 4.6, description: "Shahar markazidagi eng katta park. Bolalar maydonchasi, veloyo'laklar.", icon: "🌳", address: "Mustaqillik maydoni yonida", phone: "", likes: 189 },
            { id: 3, name: "Tarix Muzeyi", category: "muzey", rating: 4.9, description: "2000 yillik tarixga ega eksponatlar. Qiziqarli ekskursiyalar.", icon: "🏛️", address: "Buyuk Turon ko'chasi, 42", phone: "+998 90 222 33 44", likes: 312 },
            { id: 4, name: "Mega Mall", category: "ko'ngilochar", rating: 4.5, description: "Kinoteatr, bolalar maydonchasi, fitnes va 50+ do'kon.", icon: "🎢", address: "Bunyodkor shoh ko'chasi, 100", phone: "+998 90 333 44 55", likes: 178 },
            { id: 5, name: "Italiya Pizza", category: "restoran", rating: 4.7, description: "Haqiqiy italyan pizzasi va pasta. Oila uchun ajoyib joy.", icon: "🍕", address: "Shota Rustaveli ko'chasi, 8", phone: "+998 90 444 55 66", likes: 156 },
            { id: 6, name: "Suv Parki", category: "ko'ngilochar", rating: 4.4, description: "Yozda salqinlash uchun eng zo'r joy. 10+ suv slaydlari.", icon: "🌊", address: "Chimyon yo'li, 25", phone: "+998 90 555 66 77", likes: 290 },
            { id: 7, name: "San'at Galereyasi", category: "muzey", rating: 4.3, description: "Zamonaviy san'at asarlari. Har oy yangi ko'rgazmalar.", icon: "🎨", address: "Navoiy ko'chasi, 30", phone: "", likes: 134 },
            { id: 8, name: "Botanika Bog'i", category: "park", rating: 4.8, description: "500+ turdagi o'simliklar. Sokin dam olish uchun ideal joy.", icon: "🌺", address: "Mirzo Ulug'bek ko'chasi, 55", phone: "", likes: 267 }
        ];

        let reviews = [
            { id: 1, name: "Dilshod", place: "Milliy Taomlar", rating: 5, text: "Juda ajoyib taomlar! Palov eng zo'ri. Xizmat ham a'lo darajada.", avatar: "D", date: "2024-01-15" },
            { id: 2, name: "Malika", place: "Yashil Bog' Parki", rating: 5, text: "Oilam bilan ajoyib vaqt o'tkazdik. Bolalar uchun juda qulay.", avatar: "M", date: "2024-01-20" },
            { id: 3, name: "Jasur", place: "Tarix Muzeyi", rating: 4, text: "Juda qiziqarli ekskursiya. Ko'p narsa o'rgandim. Tavsiya qilaman!", avatar: "J", date: "2024-02-01" },
            { id: 4, name: "Nilufar", place: "Suv Parki", rating: 5, text: "Yozda eng zo'r joy! Slaydlar ajoyib. Do'stlar bilan kelishni tavsiya qilaman.", avatar: "N", date: "2024-02-10" }
        ];

        let userRating = 0;
        let likedPlaces = JSON.parse(localStorage.getItem('likedPlaces') || '[]');

        // ========== RENDER PLACES ==========
        function renderPlaces(filteredPlaces = null) {
            const grid = document.getElementById('placesGrid');
            const data = filteredPlaces || places;
            
            if (data.length === 0) {
                grid.innerHTML = '<p style="text-align:center;grid-column:1/-1;padding:40px;color:var(--gray);">😕 Hech narsa topilmadi</p>';
                return;
            }

            grid.innerHTML = data.map(place => `
                <div class="place-card" onclick="showPlaceDetail(${place.id})">
                    <div class="place-image" style="background: ${getGradient(place.category)};">
                        ${place.icon}
                        <span class="place-category">${getCategoryName(place.category)}</span>
                        <span class="place-rating">⭐ ${place.rating}</span>
                    </div>
                    <div class="place-body">
                        <h3>${place.name}</h3>
                        <p>${place.description}</p>
                        <div class="place-meta">
                            <span>📍 ${place.address}</span>
                            ${place.phone ? `<span>📞 ${place.phone}</span>` : ''}
                        </div>
                    </div>
                    <div class="place-footer">
                        <button class="like-btn ${likedPlaces.includes(place.id) ? 'liked' : ''}" 
                                onclick="event.stopPropagation(); toggleLike(${place.id}, this)">
                            ${likedPlaces.includes(place.id) ? '❤️' : '🤍'}
                        </button>
                        <span style="color:var(--gray);font-size:0.9rem;">${place.likes} ta like</span>
                    </div>
                </div>
            `).join('');

            // Update review form select
            const select = document.getElementById('reviewPlace');
            if (select) {
                select.innerHTML = '<option value="">Joyni tanlang</option>' + 
                    places.map(p => `<option value="${p.name}">${p.name}</option>`).join('');
            }
        }

        function getGradient(category) {
            const gradients = {
                'restoran': 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
                'park': 'linear-gradient(135deg, #a8e6cf, #88d8b0)',
                'muzey': 'linear-gradient(135deg, #dfe6e9, #b2bec3)',
                'ko\'ngilochar': 'linear-gradient(135deg, #74b9ff, #0984e3)'
            };
            return gradients[category] || 'linear-gradient(135deg, #dfe6e9, #b2bec3)';
        }

        function getCategoryName(cat) {
            const names = { 'restoran': '🍽️ Restoran', 'park': '🌳 Park', 'muzey': '🏛️ Muzey', 'ko\'ngilochar': '🎢 Ko\'ngilochar' };
            return names[cat] || cat;
        }

        // ========== FILTER & SEARCH ==========
        function filterByCategory(category, btn) {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            if (btn) btn.classList.add('active');
            
            const filtered = category === 'all' ? places : places.filter(p => p.category === category);
            renderPlaces(filtered);
        }

        function filterPlaces() {
            const query = document.getElementById('searchInput').value.toLowerCase();
            const filtered = places.filter(p => 
                p.name.toLowerCase().includes(query) || 
                p.description.toLowerCase().includes(query) ||
                p.category.toLowerCase().includes(query)
            );
            renderPlaces(filtered);
        }

        // ========== LIKE SYSTEM ==========
        function toggleLike(placeId, btn) {
            const index = likedPlaces.indexOf(placeId);
            if (index > -1) {
                likedPlaces.splice(index, 1);
                btn.classList.remove('liked');
                btn.textContent = '🤍';
            } else {
                likedPlaces.push(placeId);
                btn.classList.add('liked');
                btn.textContent = '❤️';
                showNotification('Saqlandi! ❤️');
            }
            localStorage.setItem('likedPlaces', JSON.stringify(likedPlaces));
            
            // Update likes count
            const place = places.find(p => p.id === placeId);
            const footerSpan = btn.nextElementSibling;
            if (footerSpan) {
                footerSpan.textContent = `${place.likes + (likedPlaces.includes(placeId) ? 1 : 0)} ta like`;
            }
        }

        // ========== PLACE DETAIL ==========
        function showPlaceDetail(placeId) {
            const place = places.find(p => p.id === placeId);
            alert(`📍 ${place.name}\n\n${place.description}\n\n⭐ Reyting: ${place.rating}/5\n📍 Manzil: ${place.address}\n${place.phone ? '📞 Tel: ' + place.phone : ''}\n❤️ ${place.likes} ta like`);
        }

        // ========== RENDER REVIEWS ==========
        function renderReviews() {
            const grid = document.getElementById('reviewsGrid');
            grid.innerHTML = reviews.map(r => `
                <div class="review-card">
                    <div class="review-stars">
                        ${'⭐'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}
                    </div>
                    <p class="review-text">"${r.text}"</p>
                    <div class="review-author">
                        <div class="review-avatar">${r.avatar}</div>
                        <div>
                            <h4>${r.name}</h4>
                            <span>${r.place} • ${r.date}</span>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // ========== STAR RATING ==========
        function setRating(value) {
            userRating = value;
            const stars = document.querySelectorAll('#starRating i');
            stars.forEach((star, index) => {
                star.classList.toggle('active', index < value);
            });
        }

        // ========== ADD REVIEW ==========
        document.getElementById('reviewForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('reviewName').value.trim();
            const place = document.getElementById('reviewPlace').value;
            const text = document.getElementById('reviewText').value.trim();
            
            if (!name || !place || !text || userRating === 0) {
                alert('Iltimos, barcha maydonlarni to\'ldiring va baho bering!');
                return;
            }
            
            const newReview = {
                id: reviews.length + 1,
                name: name,
                place: place,
                rating: userRating,
                text: text,
                avatar: name.charAt(0).toUpperCase(),
                date: new Date().toISOString().split('T')[0]
            };
            
            reviews.unshift(newReview);
            renderReviews();
            showNotification('Izohingiz qo\'shildi! 🎉');
            
            // Reset form
            this.reset();
            userRating = 0;
            document.querySelectorAll('#starRating i').forEach(s => s.classList.remove('active'));
        });

        // ========== CONTACT FORM ==========
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Xabar yuborildi! Tez orada javob beramiz 📨');
            closeModal('contactModal');
            this.reset();
        });

        // ========== MODAL ==========
        function openModal(id) {
            document.getElementById(id).classList.add('active');
        }
        function closeModal(id) {
            document.getElementById(id).classList.remove('active');
        }
        document.querySelectorAll('.modal-overlay').forEach(modal => {
            modal.addEventListener('click', function(e) {
                if (e.target === this) closeModal(this.id);
            });
        });

        // ========== MOBILE MENU ==========
        function toggleMenu() {
            document.getElementById('navLinks').classList.toggle('active');
        }

        // ========== NOTIFICATION ==========
        function showNotification(message) {
            const notif = document.getElementById('notification');
            document.getElementById('notifText').textContent = message;
            notif.classList.add('show');
            setTimeout(() => notif.classList.remove('show'), 3000);
        }

        // ========== SMOOTH SCROLL ==========
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#') return;
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    document.getElementById('navLinks').classList.remove('active');
                }
            });
        });

        // ========== INIT ==========
        renderPlaces();
        renderReviews();

        console.log('🏙️ Mening Shahrim sayti tayyor!');
        console.log('❤️ Yoqtirgan joylar:', likedPlaces.length, 'ta');