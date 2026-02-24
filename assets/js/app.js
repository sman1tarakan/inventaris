/**
 * ========================================
 * INVENTARIS BARANG SEKOLAH
 * Main Application JavaScript
 * Version: 2.0 - Enhanced
 * ========================================
 */

// ========================================
// INITIALIZATION & DATA
// ========================================

// Initialize data if not exists in localStorage
function initializeData() {
    // Check if users exist
    if (!localStorage.getItem('users')) {
        const defaultUsers = [
            {
                id: 1,
                username: 'admin',
                password: 'admin123',
                nama: 'Administrator',
                email: 'admin@sekolah.sch.id',
                role: 'admin',
                avatar: 'A'
            }
        ];
        localStorage.setItem('users', JSON.stringify(defaultUsers));
    }

    // Check if kategori exist
    if (!localStorage.getItem('kategori')) {
        const defaultKategori = [
            { id: 1, nama: 'Elektronik', deskripsi: 'Barang elektronik', warna: '#3b82f6' },
            { id: 2, nama: 'Furniture', deskripsi: 'Meja, Kursi, Lemari', warna: '#10b981' },
            { id: 3, nama: 'Buku', deskripsi: 'Buku pelajaran & referensi', warna: '#f59e0b' },
            { id: 4, nama: 'Alat Tulis', deskripsi: 'Pena, Pensil, Kertas', warna: '#ef4444' },
            { id: 5, nama: 'Olahraga', deskripsi: 'Alat olahraga', warna: '#8b5cf6' }
        ];
        localStorage.setItem('kategori', JSON.stringify(defaultKategori));
    }

    // Check if lokasi exist
    if (!localStorage.getItem('lokasi')) {
        const defaultLokasi = [
            { id: 1, nama: 'Ruang Guru', deskripsi: 'Ruang kerja guru' },
            { id: 2, nama: 'Ruang Meeting', deskripsi: 'Ruang rapat' },
            { id: 3, nama: 'Perpustakaan', deskripsi: 'Ruang baca buku' },
            { id: 4, nama: 'Gudang', deskripsi: 'Gudang utama' },
            { id: 5, nama: 'Gudang Olah Raga', deskripsi: 'Gudang alat olahraga' }
        ];
        localStorage.setItem('lokasi', JSON.stringify(defaultLokasi));
    }

    // Check if barang exist
    if (!localStorage.getItem('barang')) {
        const defaultBarang = [
            { id: 1, kode: 'BRG001', nama: 'Laptop ASUS', id_kategori: 1, jumlah: 15, kondisi: 'Baik', lokasi: 'Ruang Guru', tanggal: '2024-01-15' },
            { id: 2, kode: 'BRG002', nama: 'Proyektor', id_kategori: 1, jumlah: 8, kondisi: 'Baik', lokasi: 'Ruang Meeting', tanggal: '2024-01-10' },
            { id: 3, kode: 'BRG003', nama: 'Meja Siswa', id_kategori: 2, jumlah: 50, kondisi: 'Baik', lokasi: 'Gudang', tanggal: '2023-12-01' },
            { id: 4, kode: 'BRG004', nama: 'Kursi Guru', id_kategori: 2, jumlah: 20, kondisi: 'Baik', lokasi: 'Ruang Guru', tanggal: '2023-12-01' },
            { id: 5, kode: 'BRG005', nama: 'Buku Matematika', id_kategori: 3, jumlah: 100, kondisi: 'Baik', lokasi: 'Perpustakaan', tanggal: '2024-01-05' },
            { id: 6, kode: 'BRG006', nama: 'Buku Bahasa Indonesia', id_kategori: 3, jumlah: 80, kondisi: 'Baik', lokasi: 'Perpustakaan', tanggal: '2024-01-05' },
            { id: 7, kode: 'BRG007', nama: 'Spidol', id_kategori: 4, jumlah: 200, kondisi: 'Baik', lokasi: 'Gudang', tanggal: '2024-01-20' },
            { id: 8, kode: 'BRG008', nama: 'Bola Basket', id_kategori: 5, jumlah: 10, kondisi: 'Baik', lokasi: 'Gudang Olah Raga', tanggal: '2023-11-15' }
        ];
        localStorage.setItem('barang', JSON.stringify(defaultBarang));
    }

    // Check if transaksi exist
    if (!localStorage.getItem('transaksi')) {
        localStorage.setItem('transaksi', JSON.stringify([]));
    }

    // Check if activity log exist
    if (!localStorage.getItem('activityLog')) {
        localStorage.setItem('activityLog', JSON.stringify([]));
    }

    // Check if current user session exists
    if (!localStorage.getItem('currentUser')) {
        localStorage.setItem('currentUser', JSON.stringify(null));
    }

    // Check dark mode preference
    if (!localStorage.getItem('darkMode')) {
        localStorage.setItem('darkMode', 'false');
    }
}

// ========================================
// ACTIVITY LOG
// ========================================

function addActivityLog(action, details) {
    const user = getCurrentUser();
    const logs = JSON.parse(localStorage.getItem('activityLog') || '[]');
    const newLog = {
        id: logs.length + 1,
        action: action,
        details: details,
        user: user ? user.nama : 'System',
        userId: user ? user.id : 0,
        timestamp: new Date().toISOString()
    };
    logs.unshift(newLog); // Add to beginning
    // Keep only last 100 logs
    if (logs.length > 100) logs.pop();
    localStorage.setItem('activityLog', JSON.stringify(logs));
}

function getActivityLog() {
    return JSON.parse(localStorage.getItem('activityLog') || '[]');
}

function clearActivityLog() {
    localStorage.setItem('activityLog', JSON.stringify([]));
}

// ========================================
// AUTHENTICATION
// ========================================

function login(username, password) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        addActivityLog('Login', 'User login ke sistem');
        return { success: true, user: user };
    }
    
    return { success: false, message: 'Username atau password salah!' };
}

function logout() {
    const user = getCurrentUser();
    addActivityLog('Logout', 'User logout dari sistem');
    localStorage.setItem('currentUser', JSON.stringify(null));
    window.location.href = 'index.html';
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser'));
}

function isLoggedIn() {
    const user = getCurrentUser();
    return user !== null;
}

function requireAuth() {
    if (!isLoggedIn()) {
        window.location.href = 'index.html';
    }
}

function requireAdmin() {
    const user = getCurrentUser();
    if (!user || user.role !== 'admin') {
        window.location.href = 'dashboard.html';
    }
}

// ========================================
// USER MANAGEMENT
// ========================================

function getAllUsers() {
    return JSON.parse(localStorage.getItem('users') || '[]');
}

function getUserById(id) {
    const users = getAllUsers();
    return users.find(u => u.id === id);
}

function addUser(user) {
    const users = getAllUsers();
    const existingUser = users.find(u => u.username === user.username);
    if (existingUser) {
        return { success: false, message: 'Username sudah digunakan!' };
    }
    const newId = Math.max(...users.map(u => u.id), 0) + 1;
    user.id = newId;
    user.avatar = user.nama.charAt(0).toUpperCase();
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
    addActivityLog('Tambah User', `Menambahkan user baru: ${user.nama}`);
    return { success: true, user: user };
}

function updateUser(id, updatedUser) {
    const users = getAllUsers();
    const index = users.findIndex(u => u.id === id);
    if (index !== -1) {
        users[index] = { ...users[index], ...updatedUser };
        localStorage.setItem('users', JSON.stringify(users));
        
        // Update current user if same
        const currentUser = getCurrentUser();
        if (currentUser && currentUser.id === id) {
            localStorage.setItem('currentUser', JSON.stringify(users[index]));
        }
        addActivityLog('Update User', `Mengupdate user: ${users[index].nama}`);
        return true;
    }
    return false;
}

function deleteUser(id) {
    const users = getAllUsers();
    const currentUser = getCurrentUser();
    
    if (users.length <= 1) {
        return { success: false, message: 'Tidak bisa menghapus user terakhir!' };
    }
    
    if (currentUser && currentUser.id === id) {
        return { success: false, message: 'Tidak bisa menghapus akun sendiri!' };
    }
    
    const userToDelete = users.find(u => u.id === id);
    const filteredList = users.filter(u => u.id !== id);
    localStorage.setItem('users', JSON.stringify(filteredList));
    addActivityLog('Hapus User', `Menghapus user: ${userToDelete.nama}`);
    return { success: true };
}

function changePassword(userId, oldPassword, newPassword) {
    const users = getAllUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex === -1) {
        return { success: false, message: 'User tidak ditemukan!' };
    }
    
    if (users[userIndex].password !== oldPassword) {
        return { success: false, message: 'Password lama salah!' };
    }
    
    users[userIndex].password = newPassword;
    localStorage.setItem('users', JSON.stringify(users));
    addActivityLog('Ganti Password', 'User mengganti password');
    return { success: true };
}

// ========================================
// LOKASI (ROOM) OPERATIONS
// ========================================

function getAllLokasi() {
    return JSON.parse(localStorage.getItem('lokasi') || '[]');
}

function getLokasiById(id) {
    const lokasi = getAllLokasi();
    return lokasi.find(l => l.id === id);
}

function addLokasi(lokasi) {
    const lokasiList = getAllLokasi();
    const newId = Math.max(...lokasiList.map(l => l.id), 0) + 1;
    lokasi.id = newId;
    lokasiList.push(lokasi);
    localStorage.setItem('lokasi', JSON.stringify(lokasiList));
    addActivityLog('Tambah Lokasi', `Menambahkan lokasi: ${lokasi.nama}`);
    return lokasi;
}

function updateLokasi(id, updatedLokasi) {
    const lokasiList = getAllLokasi();
    const index = lokasiList.findIndex(l => l.id === id);
    if (index !== -1) {
        lokasiList[index] = { ...lokasiList[index], ...updatedLokasi };
        localStorage.setItem('lokasi', JSON.stringify(lokasiList));
        addActivityLog('Update Lokasi', `Mengupdate lokasi: ${lokasiList[index].nama}`);
        return true;
    }
    return false;
}

function deleteLokasi(id) {
    const barang = getAllBarang();
    const usedByBarang = barang.some(b => b.lokasi === getLokasiById(id)?.nama);
    
    if (usedByBarang) {
        return { success: false, message: 'Lokasi ini masih digunakan oleh barang!' };
    }
    
    const lokasiList = getAllLokasi();
    const deletedLokasi = lokasiList.find(l => l.id === id);
    const filteredList = lokasiList.filter(l => l.id !== id);
    localStorage.setItem('lokasi', JSON.stringify(filteredList));
    addActivityLog('Hapus Lokasi', `Menghapus lokasi: ${deletedLokasi.nama}`);
    return { success: true };
}

// ========================================
// BARANG (ITEM) OPERATIONS
// ========================================

function getAllBarang() {
    return JSON.parse(localStorage.getItem('barang') || '[]');
}

function getBarangById(id) {
    const barang = getAllBarang();
    return barang.find(b => b.id === id);
}

function addBarang(barang) {
    const barangList = getAllBarang();
    const newId = Math.max(...barangList.map(b => b.id), 0) + 1;
    barang.id = newId;
    barang.kode = generateKodeBarang();
    barang.tanggal = new Date().toISOString().split('T')[0];
    barangList.push(barang);
    localStorage.setItem('barang', JSON.stringify(barangList));
    addActivityLog('Tambah Barang', `Menambahkan barang: ${barang.nama} (${barang.jumlah} unit)`);
    return barang;
}

function updateBarang(id, updatedBarang) {
    const barangList = getAllBarang();
    const index = barangList.findIndex(b => b.id === id);
    if (index !== -1) {
        barangList[index] = { ...barangList[index], ...updatedBarang };
        localStorage.setItem('barang', JSON.stringify(barangList));
        addActivityLog('Update Barang', `Mengupdate barang: ${barangList[index].nama}`);
        return true;
    }
    return false;
}

function deleteBarang(id) {
    const barangList = getAllBarang();
    const deletedBarang = barangList.find(b => b.id === id);
    const filteredList = barangList.filter(b => b.id !== id);
    localStorage.setItem('barang', JSON.stringify(filteredList));
    addActivityLog('Hapus Barang', `Menghapus barang: ${deletedBarang.nama}`);
}

function generateKodeBarang() {
    const barang = getAllBarang();
    const lastId = barang.length > 0 ? Math.max(...barang.map(b => parseInt(b.kode.replace('BRG', '')))) : 0;
    return 'BRG' + String(lastId + 1).padStart(3, '0');
}

function searchBarang(query) {
    const barang = getAllBarang();
    const kategori = getAllKategori();
    
    return barang.filter(b => {
        const kategoriNama = kategori.find(k => k.id === b.id_kategori)?.nama || '';
        return b.nama.toLowerCase().includes(query.toLowerCase()) ||
               b.kode.toLowerCase().includes(query.toLowerCase()) ||
               b.lokasi.toLowerCase().includes(query.toLowerCase()) ||
               kategoriNama.toLowerCase().includes(query.toLowerCase());
    });
}

// ========================================
// TRANSAKSI (IN/OUT) OPERATIONS
// ========================================

function getAllTransaksi() {
    return JSON.parse(localStorage.getItem('transaksi') || '[]');
}

function addTransaksi(transaksi) {
    const transaksiList = getAllTransaksi();
    const newId = Math.max(...transaksiList.map(t => t.id), 0) + 1;
    transaksi.id = newId;
    transaksi.tanggal = new Date().toISOString();
    transaksi.userId = getCurrentUser()?.id || 0;
    transaksi.userName = getCurrentUser()?.nama || 'System';
    transaksiList.unshift(transaksi);
    localStorage.setItem('transaksi', JSON.stringify(transaksiList));
    
    // Update barang quantity
    const barang = getBarangById(transaksi.barangId);
    if (barang) {
        if (transaksi.jenis === 'masuk') {
            updateBarang(transaksi.barangId, { jumlah: parseInt(barang.jumlah) + parseInt(transaksi.jumlah) });
            addActivityLog('Barang Masuk', `${barang.nama} +${transaksi.jumlah} unit`);
        } else if (transaksi.jenis === 'keluar') {
            const newJumlah = parseInt(barang.jumlah) - parseInt(transaksi.jumlah);
            updateBarang(transaksi.barangId, { jumlah: newJumlah > 0 ? newJumlah : 0 });
            addActivityLog('Barang Keluar', `${barang.nama} -${transaksi.jumlah} unit`);
        }
    }
    
    return transaksi;
}

function getTransaksiByBarang(barangId) {
    return getAllTransaksi().filter(t => t.barangId === barangId);
}

// ========================================
// KATEGORI OPERATIONS
// ========================================

function getAllKategori() {
    return JSON.parse(localStorage.getItem('kategori') || '[]');
}

function getKategoriById(id) {
    const kategori = getAllKategori();
    return kategori.find(k => k.id === id);
}

function addKategori(kategori) {
    const kategoriList = getAllKategori();
    const newId = Math.max(...kategoriList.map(k => k.id), 0) + 1;
    kategori.id = newId;
    kategoriList.push(kategori);
    localStorage.setItem('kategori', JSON.stringify(kategoriList));
    addActivityLog('Tambah Kategori', `Menambahkan kategori: ${kategori.nama}`);
    return kategori;
}

function updateKategori(id, updatedKategori) {
    const kategoriList = getAllKategori();
    const index = kategoriList.findIndex(k => k.id === id);
    if (index !== -1) {
        kategoriList[index] = { ...kategoriList[index], ...updatedKategori };
        localStorage.setItem('kategori', JSON.stringify(kategoriList));
        addActivityLog('Update Kategori', `Mengupdate kategori: ${kategoriList[index].nama}`);
        return true;
    }
    return false;
}

function deleteKategori(id) {
    const barang = getAllBarang();
    const usedByBarang = barang.some(b => b.id_kategori === id);
    
    if (usedByBarang) {
        return { success: false, message: 'Kategori ini masih digunakan oleh barang!' };
    }
    
    const kategoriList = getAllKategori();
    const deletedKategori = kategoriList.find(k => k.id === id);
    const filteredList = kategoriList.filter(k => k.id !== id);
    localStorage.setItem('kategori', JSON.stringify(filteredList));
    addActivityLog('Hapus Kategori', `Menghapus kategori: ${deletedKategori.nama}`);
    return { success: true };
}

// ========================================
// EXPORT/IMPORT DATA
// ========================================

function exportToCSV() {
    const barang = getAllBarang();
    const kategori = getAllKategori();
    
    // Create barang CSV
    let csv = 'Kode,Nama,Kategori,Jumlah,Kondisi,Lokasi,Tanggal\n';
    barang.forEach(b => {
        const kat = kategori.find(k => k.id === b.id_kategori)?.nama || '';
        csv += `${b.kode},${b.nama},${kat},${b.jumlah},${b.kondisi},${b.lokasi},${b.tanggal}\n`;
    });
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `inventaris_barang_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    addActivityLog('Export Data', 'Mengekspor data ke CSV');
    return { success: true };
}

function importFromCSV(csvContent) {
    try {
        const lines = csvContent.split('\n');
        const headers = lines[0].split(',');
        let imported = 0;
        
        for (let i = 1; i < lines.length; i++) {
            if (lines[i].trim() === '') continue;
            
            const data = lines[i].split(',');
            if (data.length < 6) continue;
            
            // Find or create kategori
            const kategoriNama = data[2].trim();
            let kategori = getAllKategori().find(k => k.nama === kategoriNama);
            if (!kategori) {
                addKategori({ nama: kategoriNama, deskripsi: '', warna: '#6b7280' });
                kategori = getAllKategori().find(k => k.nama === kategoriNama);
            }
            
            // Check if barang exists
            const existingBarang = getAllBarang().find(b => b.kode === data[0].trim());
            if (!existingBarang) {
                addBarang({
                    kode: data[0].trim(),
                    nama: data[1].trim(),
                    id_kategori: kategori.id,
                    jumlah: parseInt(data[3]) || 0,
                    kondisi: data[4].trim() || 'Baik',
                    lokasi: data[5].trim() || '-',
                    tanggal: data[6]?.trim() || new Date().toISOString().split('T')[0]
                });
                imported++;
            }
        }
        
        addActivityLog('Import Data', `Mengimpor ${imported} barang dari CSV`);
        return { success: true, count: imported };
    } catch (error) {
        return { success: false, message: error.message };
    }
}

// ========================================
// BACKUP/RESTORE
// ========================================

function backupData() {
    const data = {
        users: localStorage.getItem('users'),
        kategori: localStorage.getItem('kategori'),
        lokasi: localStorage.getItem('lokasi'),
        barang: localStorage.getItem('barang'),
        transaksi: localStorage.getItem('transaksi'),
        activityLog: localStorage.getItem('activityLog'),
        backupDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `backup_inventaris_${new Date().toISOString().split('T')[0]}.json`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    addActivityLog('Backup Data', 'Membuat backup data');
    return { success: true };
}

function restoreData(jsonContent) {
    try {
        const data = JSON.parse(jsonContent);
        
        if (data.users) localStorage.setItem('users', data.users);
        if (data.kategori) localStorage.setItem('kategori', data.kategori);
        if (data.lokasi) localStorage.setItem('lokasi', data.lokasi);
        if (data.barang) localStorage.setItem('barang', data.barang);
        if (data.transaksi) localStorage.setItem('transaksi', data.transaksi);
        if (data.activityLog) localStorage.setItem('activityLog', data.activityLog);
        
        addActivityLog('Restore Data', 'Merestore data dari backup');
        return { success: true };
    } catch (error) {
        return { success: false, message: error.message };
    }
}

function resetAllData() {
    localStorage.clear();
    initializeData();
    addActivityLog('Reset Data', 'Mereset semua data');
    return { success: true };
}

// ========================================
// DARK MODE
// ========================================

function toggleDarkMode() {
    const isDark = localStorage.getItem('darkMode') === 'true';
    localStorage.setItem('darkMode', (!isDark).toString());
    applyDarkMode();
}

function applyDarkMode() {
    const isDark = localStorage.getItem('darkMode') === 'true';
    document.body.classList.toggle('dark-mode', isDark);
    
    // Update toggle button if exists
    const toggleBtn = document.getElementById('darkModeToggle');
    if (toggleBtn) {
        toggleBtn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    }
}

function isDarkMode() {
    return localStorage.getItem('darkMode') === 'true';
}

// ========================================
// STATISTICS & REPORTS
// ========================================

function getStats() {
    const barang = getAllBarang();
    const kategori = getAllKategori();
    const lokasi = getAllLokasi();
    const transaksi = getAllTransaksi();
    
    const totalBarang = barang.reduce((sum, b) => sum + parseInt(b.jumlah), 0);
    const totalJenis = barang.length;
    const totalKategori = kategori.length;
    const totalLokasi = lokasi.length;
    const barangBaik = barang.filter(b => b.kondisi === 'Baik').length;
    
    // Today's transactions
    const today = new Date().toISOString().split('T')[0];
    const transaksiHariIni = transaksi.filter(t => t.tanggal.startsWith(today));
    
    return {
        totalBarang,
        totalJenis,
        totalKategori,
        totalLokasi,
        barangBaik,
        barangRusak: totalJenis - barangBaik,
        barangMasuk: transaksiHariIni.filter(t => t.jenis === 'masuk').length,
        barangKeluar: transaksiHariIni.filter(t => t.jenis === 'keluar').length
    };
}

function getBarangByKategori() {
    const barang = getAllBarang();
    const kategori = getAllKategori();
    
    return kategori.map(k => ({
        kategori: k.nama,
        jumlah: barang.filter(b => b.id_kategori === k.id).reduce((sum, b) => sum + parseInt(b.jumlah), 0),
        warna: k.warna
    }));
}

function getBarangByLokasi() {
    const barang = getAllBarang();
    const lokasi = getAllLokasi();
    
    return lokasi.map(l => ({
        lokasi: l.nama,
        jumlah: barang.filter(b => b.lokasi === l.nama).reduce((sum, b) => sum + parseInt(b.jumlah), 0),
        jenis: barang.filter(b => b.lokasi === l.nama).length
    }));
}

function getLowStockBarang(threshold = 10) {
    const barang = getAllBarang();
    return barang.filter(b => parseInt(b.jumlah) < threshold);
}

// ========================================
// BARCODE GENERATOR (Simple)
// ========================================

function generateBarcodeSVG(kode) {
    // Simple barcode-like visualization using canvas
    // In production, use a proper barcode library
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = 200;
    canvas.height = 80;
    
    // Background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Generate bars based on code
    ctx.fillStyle = '#000000';
    let x = 10;
    for (let i = 0; i < kode.length; i++) {
        const charCode = kode.charCodeAt(i);
        const barWidth = (charCode % 3) + 1;
        const barHeight = 40 + (charCode % 20);
        
        ctx.fillRect(x, 10, barWidth, barHeight);
        x += barWidth + 2;
        
        if (x > 190) break;
    }
    
    // Add text
    ctx.fillStyle = '#000000';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(kode, canvas.width / 2, 70);
    
    return canvas.toDataURL('image/png');
}

// ========================================
// UI HELPERS
// ========================================

function showAlert(message, type = 'error') {
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} show`;
    alert.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i> ${message}`;
    
    // Remove existing alerts
    document.querySelectorAll('.alert').forEach(a => a.remove());
    
    // Add to DOM
    const container = document.querySelector('.login-box') || document.querySelector('.card-body') || document.querySelector('.page-content');
    if (container) {
        container.insertBefore(alert, container.firstChild);
        
        // Auto hide after 3 seconds
        setTimeout(() => {
            alert.remove();
        }, 3000);
    }
}

function showModal(modalId) {
    document.getElementById(modalId).classList.add('show');
}

function hideModal(modalId) {
    document.getElementById(modalId).classList.remove('confirm-modal');
    document.getElementById(modalId).classList.remove('show');
}

function formatDate(dateString) {
    if (!dateString) return '-';
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
}

function formatDateTime(dateString) {
    if (!dateString) return '-';
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
}

function confirmDelete(title, message, callback) {
    const modal = document.getElementById('confirmModal');
    if (!modal) return;
    
    document.getElementById('confirmTitle').textContent = title;
    document.getElementById('confirmMessage').textContent = message;
    
    modal.classList.add('show');
    
    // Remove old event listeners
    const yesBtn = document.getElementById('confirmYes');
    const noBtn = document.getElementById('confirmNo');
    
    const newYesBtn = yesBtn.cloneNode(true);
    const newNoBtn = noBtn.cloneNode(true);
    yesBtn.parentNode.replaceChild(newYesBtn, yesBtn);
    noBtn.parentNode.replaceChild(newNoBtn, noBtn);
    
    newYesBtn.onclick = () => {
        modal.classList.remove('show');
        callback();
    };
    
    newNoBtn.onclick = () => {
        modal.classList.remove('show');
    };
}

// ========================================
// DOMContentLoaded
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    initializeData();
    applyDarkMode();
    
    // Login Form Handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            const result = login(username, password);
            
            if (result.success) {
                window.location.href = 'dashboard.html';
            } else {
                showAlert(result.message, 'error');
            }
        });
    }

    // Logout Button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
    }

    // User Info Display
    const userDisplay = document.getElementById('userDisplay');
    if (userDisplay && isLoggedIn()) {
        const user = getCurrentUser();
        userDisplay.innerHTML = `
            <div class="user-avatar">${user.avatar || user.nama.charAt(0)}</div>
            <div class="user-info">
                <span class="user-name">${user.nama}</span>
                <span class="user-role">${user.role === 'admin' ? 'Administrator' : 'User'}</span>
            </div>
        `;
    }

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', function() {
            sidebar.classList.toggle('show');
        });
        
        document.addEventListener('click', function(e) {
            if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('show');
            }
        });
    }

    // Dark Mode Toggle
    const darkModeToggle = document.getElementById('darkModeToggle');
    if (darkModeToggle) {
        darkModeToggle.addEventListener('click', toggleDarkMode);
    }

    // Active menu highlight
    const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'dashboard.html')) {
            item.classList.add('active');
        }
    });
});

// Export functions for use in other files
window.App = {
    // Auth
    login,
    logout,
    getCurrentUser,
    isLoggedIn,
    requireAuth,
    requireAdmin,
    
    // User Management
    getAllUsers,
    getUserById,
    addUser,
    updateUser,
    deleteUser,
    changePassword,
    
    // Barang
    getAllBarang,
    getBarangById,
    addBarang,
    updateBarang,
    deleteBarang,
    searchBarang,
    
    // Kategori
    getAllKategori,
    getKategoriById,
    addKategori,
    updateKategori,
    deleteKategori,
    
    // Lokasi
    getAllLokasi,
    getLokasiById,
    addLokasi,
    updateLokasi,
    deleteLokasi,
    
    // Transaksi
    getAllTransaksi,
    addTransaksi,
    getTransaksiByBarang,
    
    // Activity Log
    getActivityLog,
    clearActivityLog,
    
    // Export/Import
    exportToCSV,
    importFromCSV,
    
    // Backup/Restore
    backupData,
    restoreData,
    resetAllData,
    
    // Dark Mode
    toggleDarkMode,
    applyDarkMode,
    isDarkMode,
    
    // Stats
    getStats,
    getBarangByKategori,
    getBarangByLokasi,
    getLowStockBarang,
    
    // Barcode
    generateBarcodeSVG,
    
    // UI
    showAlert,
    showModal,
    hideModal,
    formatDate,
    formatDateTime,
    confirmDelete
};
