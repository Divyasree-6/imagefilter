const images = [
    { id: 1, title: 'Mountain Peak', date: 'Jan 15 2023', category: 'nature', url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400' },
    { id: 2, title: 'City Street', date: 'Feb 20 2023', category: 'urban', url: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400' },
    { id: 3, title: 'City Lights', date: 'Mar 08 2023', category: 'urban', url: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=400' },
    { id: 4, title: 'Night City', date: 'Mar 18 2023', category: 'urban', url: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400' },
    { id: 5, title: 'Abstract Colors', date: 'Apr 05 2023', category: 'abstract', url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400' },
    { id: 6, title: 'Color Waves', date: 'Apr 12 2023', category: 'abstract', url: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400' },
    { id: 7, title: 'Neon Lights', date: 'May 03 2023', category: 'urban', url: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400' },
    { id: 8, title: 'Lake View', date: 'May 28 2023', category: 'nature', url: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=400' },
    { id: 9, title: 'Urban Skyline', date: 'Jun 15 2023', category: 'urban', url: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400' },
    { id: 10, title: 'City Architecture', date: 'Jul 22 2023', category: 'urban', url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400' },
    { id: 11, title: 'Modern Building', date: 'Aug 10 2023', category: 'urban', url: 'https://images.unsplash.com/photo-1449157291145-7efd050a4d0e?w=400' },
    { id: 12, title: 'Sky Tower', date: 'Sep 18 2023', category: 'urban', url: 'https://images.unsplash.com/photo-1496568816309-51d7c20e3b21?w=400' },
    { id: 13, title: 'Forest Path', date: 'Oct 25 2023', category: 'nature', url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400' },
    { id: 14, title: 'Ocean Waves', date: 'Nov 30 2023', category: 'nature', url: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=400' },
    { id: 15, title: 'Abstract Art', date: 'Dec 12 2023', category: 'abstract', url: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=400' },
    { id: 16, title: 'Color Splash', date: 'Dec 25 2023', category: 'abstract', url: 'https://images.unsplash.com/photo-1550859492-d5da9d8e45f3?w=400' }
];

let currentFilter = 'all';
let favorites = new Set();
let albums = [];
let currentPage = 1;
const itemsPerPage = 8;

document.addEventListener('DOMContentLoaded', () => {
    renderGallery();
    setupEventListeners();
});

function setupEventListeners() {
    const searchInput = document.getElementById('searchInput');
    const addFilterBtn = document.getElementById('addFilterBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const filtered = images.filter(img => img.title.toLowerCase().includes(searchTerm));
            renderGallery(filtered);
        });
    }

    if (addFilterBtn) {
        addFilterBtn.addEventListener('click', () => {
            const newFilter = prompt('Enter filter name (nature, urban, abstract):');
            if (newFilter) alert(`Filter "${newFilter}" added!`);
        });
    }

    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.dataset.filter;
            currentPage = 1;
            renderGallery();
        });
    });

    document.querySelectorAll('.remove-filter').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.target.closest('.filter-tag').remove();
        });
    });

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                renderGallery();
                updatePagination();
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const totalPages = Math.ceil(getFilteredImages().length / itemsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                renderGallery();
                updatePagination();
            }
        });
    }

    document.querySelectorAll('.page-btn:not(#prevBtn):not(#nextBtn)').forEach((btn, index) => {
        btn.addEventListener('click', () => {
            currentPage = index + 1;
            updatePagination();
            renderGallery();
        });
    });

    document.querySelectorAll('.sidebar-item').forEach(item => {
        item.addEventListener('click', (e) => {
            document.querySelectorAll('.sidebar-item').forEach(i => i.classList.remove('active'));
            e.currentTarget.classList.add('active');
            
            const text = e.currentTarget.textContent.trim();
            
            if (text === 'Favorites') {
                showFavorites();
            } else if (text === 'My Albums') {
                showAlbums();
            } else if (text === 'Upload') {
                handleUpload();
            }
        });
    });
}

function getFilteredImages() {
    if (currentFilter === 'all') return images;
    return images.filter(img => img.category === currentFilter);
}

function updatePagination() {
    document.querySelectorAll('.page-btn').forEach(b => b.classList.remove('active'));
    const pageButtons = document.querySelectorAll('.page-btn:not(#prevBtn):not(#nextBtn)');
    if (pageButtons[currentPage - 1]) {
        pageButtons[currentPage - 1].classList.add('active');
    }
}

function renderGallery(customImages = null) {
    const gallery = document.getElementById('galleryGrid');
    if (!gallery) return;

    const imagesToRender = customImages || getFilteredImages();
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedImages = imagesToRender.slice(startIndex, endIndex);
    
    gallery.innerHTML = '';
    
    paginatedImages.forEach(image => {
        const card = document.createElement('div');
        card.className = 'image-card';
        
        card.innerHTML = `
            <img src="${image.url}" alt="${image.title}" loading="lazy">
            <div class="image-overlay">
                <button class="overlay-btn view-btn" data-id="${image.id}">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                </button>
                <button class="overlay-btn add-btn" data-id="${image.id}">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="12" y1="5" x2="12" y2="19"></line>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                </button>
            </div>
            <div class="image-info">
                <div class="image-title">${image.title}</div>
                <div class="image-meta">
                    <span class="image-date">${image.date}</span>
                    <button class="like-btn ${favorites.has(image.id) ? 'liked' : ''}" data-id="${image.id}">
                        <svg viewBox="0 0 24 24" stroke-width="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                    </button>
                </div>
            </div>
        `;
        
        gallery.appendChild(card);
    });
    
    attachCardListeners();
}

function attachCardListeners() {
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            if (favorites.has(id)) {
                favorites.delete(id);
                btn.classList.remove('liked');
            } else {
                favorites.add(id);
                btn.classList.add('liked');
            }
        });
    });
    
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            const image = images.find(img => img.id === id);
            if (image) {
                alert(`Viewing: ${image.title}\nDate: ${image.date}\nCategory: ${image.category}`);
            }
        });
    });
    
    document.querySelectorAll('.add-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            if (!albums.includes(id)) {
                albums.push(id);
                alert(`Added to album!`);
            } else {
                alert('Already in album!');
            }
        });
    });
    
    document.querySelectorAll('.image-card').forEach(card => {
        card.addEventListener('click', () => {
            const viewBtn = card.querySelector('.view-btn');
            if (viewBtn) {
                const id = parseInt(viewBtn.dataset.id);
                const image = images.find(img => img.id === id);
                if (image) {
                    window.open(image.url, '_blank');
                }
            }
        });
    });
}

function showFavorites() {
    if (favorites.size === 0) {
        const gallery = document.getElementById('galleryGrid');
        gallery.innerHTML = '<div style="grid-column: 1/-1; text-align:center; padding:40px; color:#999;">No favorites yet! Click the heart icon on images to add them to favorites.</div>';
        return;
    }
    const favoriteImages = images.filter(img => favorites.has(img.id));
    currentPage = 1;
    renderGallery(favoriteImages);
}

function showAlbums() {
    if (albums.length === 0) {
        const gallery = document.getElementById('galleryGrid');
        gallery.innerHTML = '<div style="grid-column: 1/-1; text-align:center; padding:40px; color:#999;">No albums yet! Click the + button on images to add them to albums.</div>';
        return;
    }
    const albumImages = images.filter(img => albums.includes(img.id));
    currentPage = 1;
    renderGallery(albumImages);
}

function handleUpload() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.multiple = true;
    input.onchange = (e) => {
        const files = e.target.files;
        if (files.length > 0) {
            alert(`Selected ${files.length} image(s) for upload!\n\nFiles: ${Array.from(files).map(f => f.name).join(', ')}`);
        }
    };
    input.click();
}
