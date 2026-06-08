document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile Sidebar Toggle
    const mobileToggle = document.getElementById('mobileToggle');
    const sidebar = document.getElementById('sidebar');
    
    if (mobileToggle && sidebar) {
        mobileToggle.addEventListener('click', function() {
            sidebar.classList.toggle('open');
            
            // Toggle icon
            const icon = mobileToggle.querySelector('i');
            if (sidebar.classList.contains('open')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(event) {
        if (window.innerWidth <= 992) {
            if (!sidebar.contains(event.target) && !mobileToggle.contains(event.target) && sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
                const icon = mobileToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });

    // Smooth Scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Close mobile sidebar on click
            if (window.innerWidth <= 992 && sidebar.classList.contains('open')) {
                sidebar.classList.remove('open');
                const icon = mobileToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }

            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - (window.innerWidth <= 992 ? 80 : 40);
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active link highlighting on scroll
    const sections = document.querySelectorAll('.section-card');
    
    window.addEventListener('scroll', function() {
        let current = '';
        const scrollPosition = window.scrollY + 150; // Offset for header

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // Add staggered animation to workflow items
    const workflowSteps = document.querySelectorAll('.workflow-step, .workflow-arrow');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100); // Staggered delay
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    workflowSteps.forEach(step => {
        step.style.opacity = '0';
        step.style.transform = 'translateY(20px)';
        step.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(step);
    });

    // Section Navigation Logic
    const sectionsArray = Array.from(document.querySelectorAll('.section-card'));
    const btnNext = document.getElementById('nextSection');
    const btnPrev = document.getElementById('prevSection');
    
    function navigateSection(direction) {
        let currentIdx = -1;
        const scrollPosition = window.scrollY + (window.innerHeight / 3);
        
        sectionsArray.forEach((section, index) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition <= (sectionTop + sectionHeight)) {
                currentIdx = index;
            }
        });
        
        // If at top (before first section)
        if (currentIdx === -1 && sectionsArray.length > 0 && scrollPosition < sectionsArray[0].offsetTop) {
            currentIdx = direction === 1 ? -1 : 0;
        }

        let targetIdx = currentIdx + direction;
        
        if (targetIdx >= 0 && targetIdx < sectionsArray.length) {
            const targetSection = sectionsArray[targetIdx];
            const offsetTop = targetSection.offsetTop - (window.innerWidth <= 992 ? 80 : 40);
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        } else if (targetIdx < 0) {
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }

    if (btnNext) btnNext.addEventListener('click', () => navigateSection(1));
    if (btnPrev) btnPrev.addEventListener('click', () => navigateSection(-1));
});
