const sidebar = document.getElementById('sidebar');
const closeBtn = document.getElementById('closeBtn');
const menuItems = document.getElementById('menuItems');
const toggleBtn = document.getElementById('toggleBtn');
const overlay = document.getElementById('overlay');
const statusText = document.getElementById('statusText');


function isSidebarOpen() {
    return sidebar.classList.contains('active');
}


function updateStatus() {
    if (isSidebarOpen()) {
        statusText.textContent = 'Sidebar is OPEN';
    } else {
        statusText.textContent = 'Sidebar is CLOSED';
    }
}


function openSidebar() {
    sidebar.classList.add('active');
    overlay.classList.add('active');
    updateStatus();
}


function closeSidebar() {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
    updateStatus();
}

toggleBtn.addEventListener('click', function () {
    if (isSidebarOpen()) {
        closeSidebar();
    } else {
        openSidebar();
    }
});


closeBtn.addEventListener('click', closeSidebar);
overlay.addEventListener('click', closeSidebar);


menuItems.addEventListener('click', function (event) {
    if (event.target.tagName === 'LI') {
        closeSidebar();
    }
});


document.addEventListener('keydown', function (event) {
    if (event.key.toLowerCase() === 'o') {
        openSidebar();
    }

    if (event.key.toLowerCase() === 'c') {
        closeSidebar();
    }
});

/* Initial state */
updateStatus();