document.addEventListener("DOMContentLoaded", function() {
    const headerHTML = `
    <header class="wrapper">
        <div class="navigation">
            <div class="primary-nav">
                <a href="index.html" class="logo"></a>
                <ul class="desktop-nav gradient-text-nav" style="display: flex; gap: 1.2rem; list-style: none; margin: 0; padding: 0;">
                    <li><a href="index.html">HOME</a></li>
                    <li><a href="about.html">ABOUT</a></li>
                    <li><a href="portfolio.html">PORTFOLIO</a></li>
                    <li><a href="services.html">SERVICES</a></li>
                    <li><a href="contact.html">CONTACT</a></li>
                    <li><a class="nav-whatsapp" href="https://wa.me/256754852414" target="_blank" rel="noopener noreferrer" aria-label="Chat with NJCC on WhatsApp"><i class="fa-brands fa-whatsapp"></i> CONNECT</a></li>
                </ul>
                <button class="menu-toggle" id="menuToggle" aria-label="Open navigation menu" onclick="toggleSidebar()" style="display: none; background: transparent; border: none; color: #ffd700; font-size: 1.5rem; cursor: pointer;">
                    <i class="fa-solid fa-bars"></i>
                </button>
            </div>
        </div>
    </header>

    <div class="sidebar-overlay" id="sidebarOverlay" onclick="toggleSidebar()"></div>
    <aside class="sidebar" id="navSidebar">
        <button class="close-sidebar" onclick="toggleSidebar()" style="align-self: flex-end; font-size: 1.8rem; color: #9ca3af; cursor: pointer; background: none; border: none;">&times;</button>
        <a href="index.html" class="logo" style="width: 150px; height: 60px; display: block; margin-bottom: 1rem;"></a>
        <div class="sidebar-links" style="display: flex; flex-direction: column; gap: 1.2rem; margin-top: 1rem;">
            <a href="index.html" style="color: #f8f9fa; text-decoration: none; font-weight: 700; font-size: 0.95rem;"><i class="fa-solid fa-house" style="color: #ffd700; margin-right: 10px;"></i> HOME</a>
            <a href="about.html" style="color: #f8f9fa; text-decoration: none; font-weight: 700; font-size: 0.95rem;"><i class="fa-solid fa-circle-info" style="color: #ffd700; margin-right: 10px;"></i> ABOUT</a>
            <a href="portfolio.html" style="color: #f8f9fa; text-decoration: none; font-weight: 700; font-size: 0.95rem;"><i class="fa-solid fa-images" style="color: #ffd700; margin-right: 10px;"></i> PORTFOLIO</a>
            <a href="services.html" style="color: #f8f9fa; text-decoration: none; font-weight: 700; font-size: 0.95rem;"><i class="fa-solid fa-hands-praying" style="color: #ffd700; margin-right: 10px;"></i> SERVICES</a>
            <a href="contact.html" style="color: #f8f9fa; text-decoration: none; font-weight: 700; font-size: 0.95rem;"><i class="fa-solid fa-envelope" style="color: #ffd700; margin-right: 10px;"></i> CONTACT</a>
            <a href="https://wa.me/256754852414" target="_blank" rel="noopener noreferrer" style="color:#f8f9fa;text-decoration:none;font-weight:700;font-size:.95rem"><i class="fa-brands fa-whatsapp" style="color:#ffd700;margin-right:10px"></i> WHATSAPP</a>
        </div>
    </aside>
    `;

    document.body.insertAdjacentHTML('afterbegin', headerHTML);
});

function toggleSidebar() {
    const sidebar = document.getElementById("navSidebar");
    const overlay = document.getElementById("sidebarOverlay");
    if(sidebar && overlay) {
        sidebar.classList.toggle("active");
        overlay.classList.toggle("active");
    }
}
// Mark the current page and provide responsive navigation behavior.
document.addEventListener('DOMContentLoaded',()=>{
 const current=(location.pathname.split('/').pop()||'index.html').toLowerCase();
 document.querySelectorAll('.desktop-nav a, .sidebar-links a').forEach(a=>{
  if((a.getAttribute('href')||'').toLowerCase()===current){a.classList.add('active');a.setAttribute('aria-current','page')}
 });
 const style=document.createElement('style');style.textContent=`@media(max-width:900px){.desktop-nav{display:none!important}.menu-toggle{display:block!important}.primary-nav{justify-content:space-between}.nav-whatsapp{display:none}}`;document.head.appendChild(style);
});
