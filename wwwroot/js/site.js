// ===== GYM Management - Site JS =====

// Auto-dismiss toasts after 4 seconds
document.addEventListener('DOMContentLoaded', function () {
    const toasts = document.querySelectorAll('.toast.show');
    toasts.forEach(toastEl => {
        setTimeout(() => {
            const bsToast = bootstrap.Toast.getOrCreateInstance(toastEl);
            bsToast.hide();
        }, 4000);
    });

    // Sidebar toggle
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    const content = document.getElementById('content');

    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', function () {
            if (window.innerWidth <= 768) {
                sidebar.classList.toggle('show');
            } else {
                sidebar.classList.toggle('collapsed');
                if (content) content.classList.toggle('expanded');
            }
        });

        // Close sidebar on outside click (mobile)
        document.addEventListener('click', function (e) {
            if (window.innerWidth <= 768 &&
                sidebar.classList.contains('show') &&
                !sidebar.contains(e.target) &&
                e.target !== sidebarToggle) {
                sidebar.classList.remove('show');
            }
        });
    }

    // Delete confirmation modals
    document.querySelectorAll('[data-delete-form]').forEach(btn => {
        btn.addEventListener('click', function () {
            const formId = this.getAttribute('data-delete-form');
            if (confirm('Bạn có chắc muốn xóa không? Hành động này không thể hoàn tác.')) {
                document.getElementById(formId)?.submit();
            }
        });
    });

    // Image preview on file input change
    document.querySelectorAll('input[type="file"][data-preview]').forEach(input => {
        input.addEventListener('change', function () {
            const previewId = this.getAttribute('data-preview');
            const preview = document.getElementById(previewId);
            if (preview && this.files && this.files[0]) {
                const reader = new FileReader();
                reader.onload = e => {
                    preview.src = e.target.result;
                    preview.style.display = 'block';
                };
                reader.readAsDataURL(this.files[0]);
            }
        });
    });

    // Format currency inputs
    document.querySelectorAll('.currency-input').forEach(input => {
        input.addEventListener('blur', function () {
            const val = parseFloat(this.value.replace(/,/g, ''));
            if (!isNaN(val)) this.value = val;
        });
    });
});

// Sort table helper
function sortTable(column, currentSort, currentDesc, baseUrl) {
    const newDesc = currentSort === column ? !currentDesc : false;
    const url = new URL(baseUrl, window.location.origin);
    const params = new URLSearchParams(window.location.search);
    params.set('sortBy', column);
    params.set('sortDesc', newDesc);
    params.set('page', '1');
    window.location.href = url.pathname + '?' + params.toString();
}

// Format number as VND
function formatVND(amount) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}
