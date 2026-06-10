document.addEventListener('DOMContentLoaded', () => {
    
    const menuHamburger = document.getElementById('menuHamburger');
    const navMenu = document.getElementById('navMenu');
    
    console.log('Menu encontrado:', menuHamburger);
    console.log('Nav encontrado:', navMenu); 
    
    if (menuHamburger && navMenu) {
        menuHamburger.style.cursor = 'pointer';
        menuHamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            const icon = this.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
                console.log('Menu aberto');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
                console.log('Menu fechado');
            }
        });
        
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = menuHamburger.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    } else {
        console.log('Menu ou Nav não encontrados! Verifique os IDs.');
    }
    
    const contadores = document.querySelectorAll('.indicador-numero[data-contador]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const final = parseInt(el.getAttribute('data-contador'));
                let atual = 0;
                const timer = setInterval(() => {
                    atual += final / 50;
                    if (atual >= final) {
                        el.textContent = final;
                        clearInterval(timer);
                    } else {
                        el.textContent = Math.floor(atual);
                    }
                }, 20);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    contadores.forEach(c => observer.observe(c));
    
    const btnAgendar = document.getElementById('btnAgendar');
    if (btnAgendar) {
        btnAgendar.addEventListener('click', () => {
            const contato = document.getElementById('contato');
            if (contato) contato.scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    const btnConhecer = document.getElementById('btnConhecer');
    if (btnConhecer) {
        btnConhecer.addEventListener('click', () => {
            alert('🐾 Nossa equipe está pronta para atender você e seu pet!');
        });
    }
    
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#' || href === '') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    const form = document.getElementById('formContato');
    const feedback = document.getElementById('formFeedback');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const nome = document.getElementById('nome')?.value.trim();
            const email = document.getElementById('email')?.value.trim();
            
            if (!nome || !email) {
                feedback.innerHTML = '<span style="color:#D9534F">Preencha nome e e-mail</span>';
                return;
            }
            
            feedback.innerHTML = '<span style="color:#5FAD56">Mensagem enviada! Entraremos em contato.</span>';
            form.reset();
            setTimeout(() => feedback.innerHTML = '', 5000);
        });
    }
    
    console.log('MiAu PetShop carregado!');
});