$(document).ready(function() {
    // Animasi
    $('#fadeBtn').click(function() {
        $('#animBox').fadeOut(500).fadeIn(500);
        showNotif('Animasi Fade', 'Berhasil dijalankan', 'success');
    });

    $('#slideBtn').click(function() {
        $('#animBox').slideUp(300).slideDown(300);
        showNotif('Animasi Slide', 'Berhasil dijalankan', 'success');
    });

    $('#animateBtn').click(function() {
        $('#animBox')
            .animate({ 
                backgroundColor: '#ffcfe1',
                marginLeft: '50px'
            }, 500)
            .animate({ 
                backgroundColor: '#ffe4ec',
                marginLeft: '0'
            }, 500);
        showNotif('Animasi Custom', 'Berhasil dijalankan', 'success');
    });

    // Validasi
    $('#valName').on('input', function() {
        const val = $(this).val();
        const error = $('#nameError');
        
        if (val.length === 0) {
            error.text('');
            $(this).css('border-color', '#ffb6c1');
        } else if (val.length < 3) {
            error.text('Minimal 3 karakter');
            $(this).css('border-color', '#ffc107');
        } else {
            error.text('✓ Valid');
            error.css('color', '#28a745');
            $(this).css('border-color', '#28a745');
        }
    });

    $('#valEmail').on('input', function() {
        const email = $(this).val();
        const error = $('#emailError');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (email.length === 0) {
            error.text('');
            $(this).css('border-color', '#ffb6c1');
        } else if (!emailRegex.test(email)) {
            error.text('Email tidak valid');
            $(this).css('border-color', '#dc3545');
        } else {
            error.text('✓ Valid');
            error.css('color', '#28a745');
            $(this).css('border-color', '#28a745');
        }
    });

    $('#validateBtn').click(function() {
        const name = $('#valName').val();
        const email = $('#valEmail').val();
        
        if (name.length >= 3 && email.includes('@')) {
            showNotif('Validasi Sukses', 'Semua data valid!', 'success');
        } else {
            showNotif('Validasi Gagal', 'Periksa data Anda', 'error');
        }
    });

    // Notifikasi
    $('.notif-btn').click(function() {
        const type = $(this).data('type');
        const messages = {
            'success': ['Sukses!', 'Operasi berhasil'],
            'warning': ['Peringatan', 'Harap diperhatikan'],
            'error': ['Error', 'Terjadi kesalahan']
        };
        showNotif(messages[type][0], messages[type][1], type);
    });

    function showNotif(title, message, type) {
        const notif = $(`
            <div class="notification ${type}">
                <strong>${title}</strong>
                <p>${message}</p>
            </div>
        `);
        
        $('#notifArea').prepend(notif);
        
        // Auto remove
        setTimeout(() => {
            notif.fadeOut(300, function() {
                $(this).remove();
            });
        }, 3000);
    }

    // Efek hover pada section
    $('.section').hover(
        function() { $(this).css('transform', 'scale(1.02)'); },
        function() { $(this).css('transform', 'scale(1)'); }
    );

    // Load effect
    $(window).on('load', function() {
        $('.container').hide().fadeIn(800);
        showNotif('Selamat Datang', 'Praktikum 3 jQuery', 'success');
    });
});