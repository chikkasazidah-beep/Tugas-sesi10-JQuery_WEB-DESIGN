$(document).ready(function() {
    const menu = [
        { id: 1, name: "Steak Rose", price: 145000, emoji: "🥩", cat: "food" },
        { id: 2, name: "Salmon Pink", price: 125000, emoji: "🐟", cat: "food" },
        { id: 3, name: "Pasta Pink", price: 85000, emoji: "🍝", cat: "food" },
        { id: 4, name: "Burger Deluxe", price: 75000, emoji: "🍔", cat: "food" },
        { id: 5, name: "Pink Lemonade", price: 35000, emoji: "🍹", cat: "drink" },
        { id: 6, name: "Rose Latte", price: 45000, emoji: "☕", cat: "drink" }
    ];

    let selected = [];
    let filter = 'all';

    function loadMenu() {
        $('#menuContainer').empty();
        const filtered = filter === 'all' ? menu : menu.filter(m => m.cat === filter);
        
        filtered.forEach(item => {
            const isSelected = selected.some(s => s.id === item.id);
            $('#menuContainer').append(`
                <div class="menu-item ${isSelected ? 'selected' : ''}" data-id="${item.id}">
                    <div style="font-size: 2rem">${item.emoji}</div>
                    <h3>${item.name}</h3>
                    <p>Rp ${item.price.toLocaleString()}</p>
                </div>
            `);
        });
    }

    // Category filter
    $('.cat-btn').click(function() {
        $('.cat-btn').removeClass('active');
        $(this).addClass('active');
        filter = $(this).data('cat');
        loadMenu();
    });

    // Menu click
    $(document).on('click', '.menu-item', function() {
        const id = parseInt($(this).data('id'));
        const item = menu.find(m => m.id === id);
        
        if ($(this).hasClass('selected')) {
            selected = selected.filter(s => s.id !== id);
            $(this).removeClass('selected');
        } else {
            selected.push(item);
            $(this).addClass('selected');
        }
        updateSelected();
    });

    function updateSelected() {
        const container = $('#selectedItems');
        if (selected.length === 0) {
            container.html('<p style="color: #ff69b4; text-align: center;">Pilih menu</p>');
        } else {
            let html = '';
            selected.forEach(item => {
                html += `<div style="display: flex; justify-content: space-between; margin: 5px 0;">
                    <span>${item.emoji} ${item.name}</span>
                    <span>Rp ${item.price.toLocaleString()}</span>
                </div>`;
            });
            container.html(html);
        }
        
        const total = selected.reduce((sum, item) => sum + item.price, 0);
        $('#total').text(total.toLocaleString());
    }

    // Form events
    $('input').focus(function() {
        $(this).css('border-color', '#ff1493');
    }).blur(function() {
        $(this).css('border-color', '#ffb6c1');
    });

    $('#reserveBtn').click(function() {
        const name = $('#name').val();
        const date = $('#date').val();
        
        if (name && date) {
            alert(`Terima kasih ${name}! Reservasi tanggal ${date}`);
            $('#name, #date, #time').val('');
            $('.menu-item').removeClass('selected');
            selected = [];
            updateSelected();
        } else {
            alert('Isi nama dan tanggal!');
        }
    });

    // Initialize
    loadMenu();
    
    // Set min date
    const today = new Date().toISOString().split('T')[0];
    $('#date').attr('min', today);
});