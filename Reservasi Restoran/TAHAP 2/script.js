$(document).ready(function() {
    let reservations = [
        { id: 1, name: "Rahma", phone: "08123456789", date: "2024-01-15", status: "Dikonfirmasi" },
        { id: 2, name: "Dika", phone: "08234567890", date: "2024-01-16", status: "Menunggu" }
    ];
    let nextId = 3;
    let isEditing = false;

    // Display reservations
    function displayReservations() {
        $('#tableBody').empty();
        reservations.forEach(res => {
            $('#tableBody').append(`
                <tr data-id="${res.id}">
                    <td>${res.name}</td>
                    <td>${res.date}</td>
                    <td><span class="status ${res.status.toLowerCase()}">${res.status}</span></td>
                    <td>
                        <button class="action-btn edit-btn" data-id="${res.id}">✏️ Edit</button>
                        <button class="action-btn delete-btn" data-id="${res.id}">🗑️ Hapus</button>
                    </td>
                </tr>
            `);
        });
        updateStats();
    }

    // Update statistics
    function updateStats() {
        $('#totalCount').text(reservations.length);
        const today = new Date().toISOString().split('T')[0];
        const todayCount = reservations.filter(r => r.date === today).length;
        $('#todayCount').text(todayCount);
    }

    // Add/edit reservation
    $('#saveBtn').click(function() {
        const id = $('#editId').val();
        const name = $('#inputName').val();
        const phone = $('#inputPhone').val();
        const date = $('#inputDate').val();
        const status = $('#inputStatus').val();

        if (!name || !phone || !date) {
            alert('Harap lengkapi semua field!');
            return;
        }

        if (id) {
            // Edit
            const index = reservations.findIndex(r => r.id == id);
            reservations[index] = { id: parseInt(id), name, phone, date, status };
            alert('Data berhasil diperbarui!');
        } else {
            // Add
            reservations.push({ id: nextId++, name, phone, date, status });
            alert('Reservasi baru ditambahkan!');
        }

        displayReservations();
        resetForm();
    });

    // Cancel edit
    $('#cancelBtn').click(resetForm);

    // Edit button
    $(document).on('click', '.edit-btn', function() {
        const id = $(this).data('id');
        const res = reservations.find(r => r.id === id);
        
        $('#editId').val(res.id);
        $('#inputName').val(res.name);
        $('#inputPhone').val(res.phone);
        $('#inputDate').val(res.date);
        $('#inputStatus').val(res.status);
        
        isEditing = true;
        $('#saveBtn').text('💾 Update');
    });

    // Delete button
    $(document).on('click', '.delete-btn', function() {
        const id = $(this).data('id');
        const name = $(this).closest('tr').find('td:first').text();
        
        if (confirm(`Hapus reservasi "${name}"?`)) {
            reservations = reservations.filter(r => r.id !== id);
            displayReservations();
            alert('Reservasi dihapus!');
        }
    });

    // Reset form
    function resetForm() {
        $('#crudForm')[0].reset();
        $('#editId').val('');
        isEditing = false;
        $('#saveBtn').text('💾 Simpan');
    }

    // Set minimum date
    const today = new Date().toISOString().split('T')[0];
    $('#inputDate').attr('min', today);

    // Initial display
    displayReservations();
});