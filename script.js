document.addEventListener('DOMContentLoaded', () => {
    const mainLayout = document.getElementById('main-layout');
    const logoutButton = document.getElementById('logout-button');
    const sidebar = document.getElementById('sidebar');
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navLinks = document.querySelectorAll('.sidebar-item');
    const userDisplayName = document.getElementById('user-display-name');
    
    const logoutOverlay = document.getElementById('logout-overlay');
    const logoutCard = document.getElementById('logout-card');
    const countdownElement = document.getElementById('countdown-timer');
    
    let isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    let currentView = 'dashboard';
    const LOGIN_PAGE_URL = 'index.html';
    
    let countdown = 3; 

    function checkAuth() {
        if (!isAuthenticated) {
            window.location.href = LOGIN_PAGE_URL;
            return;
        }

        userDisplayName.textContent = localStorage.getItem('userName') || 'Student';
        
        lucide.createIcons();
        navigateTo(currentView);
    }

    mobileMenuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('translate-x-0');
    });

    function navigateTo(viewId) {
        document.querySelectorAll('.view-content').forEach(view => {
            view.classList.add('hidden');
        });
        const targetView = document.getElementById(`view-${viewId}`);
        if (targetView) {
            targetView.classList.remove('hidden');
            currentView = viewId;
            
            navLinks.forEach(link => {
                link.classList.remove('active-link');
                link.classList.add('text-blue-100');
                if (link.getAttribute('data-view') === viewId) {
                    link.classList.add('active-link');
                    link.classList.remove('text-blue-100');
                }
            });

            if (viewId === 'dashboard') {
                renderChart();
            }
        }
        if (window.innerWidth <= 768) {
            sidebar.classList.remove('translate-x-0');
        }
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const view = link.getAttribute('data-view');
            if (view) {
                navigateTo(view);
            }
        });
    });

    logoutButton.addEventListener('click', (e) => {
        e.preventDefault();
        
        isAuthenticated = false;
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('userName');

        if (logoutOverlay && logoutCard) {
            logoutOverlay.classList.remove('hidden');
            
            setTimeout(() => {
                logoutCard.classList.remove('scale-90', 'opacity-0');
                logoutCard.classList.add('scale-100', 'opacity-100');
            }, 10); 
        }

        const interval = setInterval(() => {
            countdown--;
            
            if (countdownElement) {
                 countdownElement.textContent = countdown;
            }

            if (countdown <= 0) {
                clearInterval(interval);
                window.location.href = LOGIN_PAGE_URL;
            }
        }, 1000);
    });

    function renderChart() {
        const ctx = document.getElementById('gradeChart');
        if (window.gradeChartInstance) {
            window.gradeChartInstance.destroy();
        }

        const chartData = {
            labels: ['Bahasa Melayu', 'English', 'Maths', 'Science', 'Pendidikan Islam', 'History'],
            datasets: [{
                label: 'Assessment Score (%)',
                data: [89, 74, 51, 68, 83, 65],
                backgroundColor: 'rgba(132, 166, 221, 0.8)',
                borderColor: 'rgba(16, 32, 75, 1)',
                borderWidth: 1,
                borderRadius: 4,
                hoverBackgroundColor: 'rgba(103, 118, 159, 1)',
            }]
        };

        window.gradeChartInstance = new Chart(ctx, {
            type: 'bar',
            data: chartData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        title: {
                            display: true,
                            text: 'Percentage Score'
                        }
                    }
                },
                plugins: {
                    legend: { display: false },
                }
            }
        });
    }

    checkAuth();
});