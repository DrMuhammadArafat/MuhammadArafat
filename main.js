// Initialize variables
let currentLanguage = 'en'; // Default language
let mobileMenuOpen = false;
let ticking = false;


// Language Toggle Functions
function toggleLanguage() {
    currentLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
    updateContent();
    updateDirection();
}
const siteContent = {
            en: {
                nav: {
                    home: "Muhammad Arafat",
                    services: "Services",
                    projects: "Projects", 
                    about: "About",
                    contact: "Contact",
                    langBtn: "عربي"
                },
                hero: {
                    title: "Dr Muhammed Arafat",
                    subtitle: "Head of Training, Scientific Support & eLearning @ United Pharmacy", 
                    description: "A visionary leader with over 13 years of experience in top pharmaceutical companies across Egypt and KSA. Specialized in training, scientific consultation, and digital learning transformation. Proven expertise in identifying organizational gaps and designing solutions that enhance performance, build capabilities, and make competitive advantage.", 
                    cta: "Let's Connect"
                },
                services: { 
                    title: "Services", 
                    items: [ 
                        { 
                            icon: "🎓", 
                            title: "Training Program Development", 
                            desc: "Design and implement tailored training programs that equip pharmacists and employees with the knowledge and skills required to excel in their roles." 
                        }, 
                        { 
                            icon: "📊",  
                            title: "Performance & Talent Management", 
                            desc: "Build frameworks that improve productivity, set measurable KPIs, and align employee performance with business objectives." 
                        }, 
                        { 
                            icon: "🚀", 
                            title: "Leadership Development",  
                            desc: "Empower leaders and future managers through coaching, mentoring, and structured leadership programs to enhance decision-making and inspire teams." 
                        }, 
                        { 
                            icon: "💡", 
                            title: "Digital Learning & eLearning Transformation", 
                            desc: "Lead digital learning initiatives, from LMS implementation to creating interactive eLearning courses, ensuring scalable and impactful learning experiences." 
                        }, 
                        { 
                            icon: "🔬", 
                            title: "Scientific & Strategic Support", 
                            desc: "Provide expert scientific consultation and evidence-based solutions for eCommerce, commercial, category management, operations, and marketing teams within pharmaceutical companies." 
                        } 
                    ] 
                }, 
               projects: { 
                    title: "Featured Projects", 
                    items: [ 
                        { 
                            title: "Onboarding Excellence Program", 
                            pic: "photos/1.jpg",
                            desc: "Developed and launched a structured onboarding program to prepare new employees for immediate job readiness, accelerating integration and performance.", 
                            tags: ["Digital Skills", "Change Management", "Training"] 
                        }, 
                        { 
                            title: "Consultation Program & Advanced Call Center Teams", 
                            pic: "photos/2.jpg",
                            desc: "Created and led a specialized consultation program for call center pharmacists. Trained 7 waves of ‘super pharmacists’ capable of delivering evidence-based answers, generating revenue, enhancing brand reputation, and creating a unique competitive advantage.", 
                            tags: ["Leadership", "Mentoring", "Development"] 
                        }, 
                        { 
                            title: "Micro-Learning & Knowledge Hub", 
                            pic: "photos/3.jpg",
                            desc: "Established a consultation section responsible for micro-learning materials (flashcards, manuals, newsletters). Supported operations, commercial, and marketing teams with scientific content, sales tools, and EBM articles to boost performance and sales.", 
                            tags: ["Assessment", "Analytics", "Innovation"] 
                        }, 
                        { 
                            title: "Pre-Hiring Program 2.0", 
                            pic: "photos/4.png",
                            desc: "Redesigned and managed a new version of the pre-hiring program that equipped trainees with essential pharmaceutical knowledge and skills, ensuring a higher quality of new hires and reducing onboarding time.", 
                            tags: ["Training", "Talent Acquisition", "Capability Building"] 
                        }, 
                        { 
                            title: "Digital Learning Transformation", 
                            pic: "photos/5.webp",
                            desc: "Led the digital learning team to design and implement eLearning modules, interactive courses, and LMS solutions that supported organizational digital transformation in training.", 
                            tags: ["eLearning", "Innovation", "Digital Transformation"] 
                        }, 
                        { 
                            title: "Commercial & Marketing Scientific Support", 
                            pic: "photos/6.jpg",
                            desc: "Provided scientific support to commercial and marketing teams by creating evidence-based content, campaign materials, and preferred-list selling point cards that drove sales and improved customer engagement.", 
                            tags: ["Scientific Support", "Marketing", "Sales Enablement"] 
                        } 
                    ] 
                }, 
                 about: { 
                    title: "About Me", 
                    text1: "I am a results-driven Training, Scientific Support & eLearning Head with 13+ years of proven experience in leading pharmaceutical companies across Egypt and KSA.", 
                    text2: "Holding an MBA in Strategic Management and an MSc in Pharmaceutical Chemistry, I specialize in bridging knowledge gaps with innovative learning, performance, and scientific solutions that drive business growth.",
                    stats: [
                        { number: "3000+", label: "Professionals Trained" },
                        { number: "15+", label: "Training Programs" },
                        { number: "13+", label: "Years Experience" },
                        { number: "7+", label: "Organizational Projects" }
                    ]
                },
                contact: {
                    title: "Contact Me",
                    form: {
                        name: "Name",
                        email: "Email", 
                        subject: "Subject",
                        message: "Message",
                        send: "Send Message"
                    },
                    info: {
                        email: "mmd_pharma@yahoo.com",
                        phone: "(+20) 10 668 763 69",
                        location: "Cairo, EG",
                        linkedin: "https://www.linkedin.com/in/muhammad-arafat-m-sc-mba-a7530258"
                    }
                }
            },
            ar: {
                nav: {
                    home: "محمد عرفات",
                    services: "الخدمات",
                    projects: "المشاريع",
                    about: "حولي", 
                    contact: "تواصل",
                    langBtn: "English"
                },
                hero: {
                    title: "د/ محمد عرفات",
                     subtitle: " رئيس قسم التدريب والدعم العلمي والتعلم الإلكتروني بصيدليات المتحدة", 
                     description: " قائد ذو رؤية يتمتع بخبرة تزيد عن 13 عامًا في كبرى شركات الصيدلة بمصر والسعودية. متخصص في التدريب، والاستشارات العلمية، والتحول الرقمي. يمتلك خبرة مثبتة في تحديد الفجوات المؤسسية وتصميم حلول تعزز الأداء وتبني القدرات وتحقق ميزة تنافسية للشركات.", 
                    cta: "دعنا نتواصل"
                },
                services: { 
                    title: "خدماتي", 
                    items: [ 
                        { 
                            icon: "🎓", 
                            title: "تطوير البرامج التدريبية", 
                            desc: "تصميم وتنفيذ برامج تدريبية مخصّصة تزوّد الصيادلة والموظفين بالمعرفة والمهارات اللازمة للتميز في وظائفهم." 
                        }, 
                        { 
                            icon: "📊", 
                            title: "إدارة الأداء والموارد البشرية",  
                            desc: "بناء أنظمة تقييم الأداء وتطوير الأطر التي تحسن الإنتاجية وتحدد مؤشرات أداء واضحة وتربط أداء الموظفين بأهداف الشركة." 
                        }, 
                        { 
                            icon: "🚀", 
                            title: "تطوير القيادات", 
                            desc: "تمكين القادة والمديرين المستقبليين من خلال التدريب والإرشاد والبرامج المتخصصة لتعزيز مهارات القيادة واتخاذ القرار وتحفيز الفرق." 
                        }, 
                        { 
                            icon: "💡", 
                            title: "التحول الرقمي والتعلم الإلكتروني", 
                            desc: "قيادة مبادرات التعلم الرقمي بدءًا من تنفيذ أنظمة إدارة التعلم (LMS) وحتى إنشاء دورات إلكترونية تفاعلية تضمن تجربة تعليمية مؤثرة وقابلة للتوسع." 
                        }, 
                        { 
                            icon: "🔬", 
                            title: "الدعم العلمي والاستراتيجي", 
                            desc: "تقديم استشارات علمية متخصصة وحلول قائمة على الأدلة لدعم فرق التجارة الإلكترونية والمبيعات وإدارة الفئات والعمليات والتسويق داخل شركات الأدوية." 
                        } 
                    ] 
                }, 
                projects: { 
                    title: "المشاريع المميزة", 
                    items: [ 
                        { 
                            title: "برنامج التهيئة الوظيفية", 
                            pic: "photos/1.jpg", 
                            desc: "تصميم وتنفيذ برنامج تهيئة متكامل لإعداد الموظفين الجدد للجاهزية الوظيفية بشكل أسرع مما يرفع مستوى الأداء منذ اليوم الأول.", 
                            tags: ["المهارات الرقمية", "إدارة التغيير", "التدريب"] 
                        }, 
                        { 
                            title: "برنامج الاستشارات وفِرق الكول سنتر المتقدمة", 
                            pic: "photos/2.jpg", 
                            desc: "إنشاء وتنفيذ برنامج استشارات متخصص لصيادلة الكول سنتر وتدريب 7 دفعات من «الصيادلة المتقدمين» القادرين على تقديم إجابات علمية دقيقة، مما ساهم في تحقيق إيرادات إضافية وتعزيز صورة العلامة التجارية واكتساب ميزة تنافسية.", 
                            tags: ["القيادة", "الإرشاد", "التطوير"] 
                        }, 
                        { 
                            title: "مركز المعرفة والتعلم المصغّر", 
                            pic: "photos/3.jpg", 
                            desc: "إنشاء قسم استشارات مسؤول عن المواد التعليمية المصغرة مثل بطاقات التذكير والكتيبات والنشرات الأسبوعية. دعم فرق العمليات والتسويق والتجاري بمحتوى علمي وأدوات بيع ومقالات EBM لزيادة الأداء والمبيعات.", 
                            tags: ["التقييم", "التحليل", "الابتكار"] 
                        }, 
                        { 
                            title: "برنامج ما قبل التوظيف 2.0", 
                            pic: "photos/4.png", 
                            desc: "إعادة تصميم وإدارة نسخة جديدة من برنامج ما قبل التوظيف لتزويد المتدربين بالمعرفة والمهارات الأساسية في المجال الصيدلي، مما رفع من جودة التعيينات الجديدة وقلل وقت التهيئة الوظيفية.", 
                            tags: ["التدريب", "اكتساب المواهب", "بناء القدرات"] 
                        }, 
                        { 
                            title: "التحول الرقمي في التعلم", 
                            pic: "photos/5.webp", 
                            desc: "قيادة فريق التعلم الإلكتروني لتصميم وتنفيذ وحدات تدريبية رقمية ودورات تفاعلية وحلول LMS دعمت التحول الرقمي في التدريب داخل المؤسسة.", 
                            tags: ["التعلم الإلكتروني", "الابتكار", "التحول الرقمي"] 
                        }, 
                        { 
                            title: "الدعم العلمي للمبيعات والتسويق", 
                            pic: "photos/6.jpg", 
                            desc: "تقديم دعم علمي متكامل لفرق المبيعات والتسويق من خلال إعداد محتوى قائم على الأدلة، ومواد الحملات، وبطاقات نقاط البيع للأدوية المفضلة مما ساعد على رفع المبيعات وتحسين تفاعل العملاء.", 
                            tags: ["الدعم العلمي", "التسويق", "تمكين المبيعات"] 
                        } 
                    ] 
                }, 
                about: {
                    title: "عني",
                     text1: "أنا رئيس قسم التدريب والدعم العلمي والتعلم الإلكتروني بخبرة تزيد عن 13 عامًا في كبرى شركات الأدوية بمصر والسعودية.", 
                     text2: "حاصل على ماجستير إدارة الأعمال في الإدارة الاستراتيجية وماجستير العلوم في الكيمياء الصيدلية، أتميز بتحديد الفجوات وصياغة حلول مبتكرة في التعلم والأداء والدعم العلمي لتحقيق نمو الأعمال.", 
                    stats: [
                        { number: "3000+", label: "متدرب" },
                        { number: "15+", label: "برنامج تدريبي" },
                        { number: "13+", label: "سنوات خبرة" },                        
                        { number: "7+", label: "مشاريع مؤسسية" }
                    ]
                },
                contact: {
                    title: "تواصل معي",
                    form: {
                        name: "الاسم",
                        email: "البريد الإلكتروني",
                        subject: "الموضوع",
                        message: "الرسالة",
                        send: "إرسال الرسالة"
                    },
                    info: {
                        email: "mmd_pharma@yahoo.com",
                        phone: "(+20) 10 668 763 69",
                        location: "القاهرة، مصر",
                        linkedin: "www.linkedin.com/in/muhammad-arafat-m-sc-mba-a7530258"
                    }
                }
            }
        };

        
        function toggleLanguage() {
            currentLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
            updateContent();
            updateDirection();
        }

        function updateContent() {
            const data = siteContent[currentLanguage];
            
            if (!data) {
                console.error(`No data found for language: ${currentLanguage}`);
                return;
            }

            // Navbar
            document.querySelector('.logo').textContent = data.nav.home;
            const navLinks = document.querySelectorAll('.nav-item a');
            navLinks[0].textContent = data.nav.services;
            navLinks[1].textContent = data.nav.services;
            navLinks[2].textContent = data.nav.projects;
            navLinks[3].textContent = data.nav.about;
            navLinks[4].textContent = data.nav.contact;
            document.getElementById('lang-btn-text').textContent = data.nav.langBtn;

            // Hero
            document.querySelector('.hero h1').textContent = data.hero.title;
            document.querySelector('.hero-subtitle').textContent = data.hero.subtitle;
            document.querySelector('.hero-description').textContent = data.hero.description;
            document.querySelector('.hero-cta').textContent = data.hero.cta;

            // Services
            document.querySelector('.services .section-title').textContent = data.services.title;
            const servicesGrid = document.querySelector('.services-grid');
            servicesGrid.innerHTML = '';
            data.services.items.forEach(service => {
                const serviceCard = document.createElement('div');
                serviceCard.className = 'service-card';
                serviceCard.innerHTML = `
                    <div class="service-icon">${service.icon}</div>
                    <h3>${service.title}</h3>
                    <p>${service.desc}</p>
                `;
                servicesGrid.appendChild(serviceCard);
            });

            // Projects
            document.querySelector('.projects .section-title').textContent = data.projects.title;
            const projectsGrid = document.querySelector('.projects-grid');
            projectsGrid.innerHTML = '';
            data.projects.items.forEach(project => {
                const projectCard = document.createElement('div');
                projectCard.className = 'project-card';
                projectCard.innerHTML = `
                    <div class="project-image">
                        <div class="project-overlay">
                            <img src="${project.pic || 'photos/Dr-Arafat.jpg'}" alt="${project.title}">
                        </div>
                    </div>
                    <div class="project-content">
                        <h3>${project.title}</h3>
                        <p>${project.desc}</p>
                        <div class="project-tags">
                            ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('')}
                        </div>
                    </div>
                `;
                projectsGrid.appendChild(projectCard);
            });

            // About
            document.querySelector('.about .section-title').textContent = data.about.title;
            const aboutText = document.querySelector('.about-text');
            aboutText.innerHTML = `<p>${data.about.text1}</p><p>${data.about.text2}</p>`;
            
            const aboutStats = document.querySelector('.about-stats');
            aboutStats.innerHTML = '';
            data.about.stats.forEach(stat => {
                const statCard = document.createElement('div');
                statCard.className = 'stat-card';
                statCard.innerHTML = `
                    <span class="stat-number">${stat.number}</span>
                    <span class="stat-label">${stat.label}</span>
                `;
                aboutStats.appendChild(statCard);
            });

            // Contact
            document.querySelector('.contact .section-title').textContent = data.contact.title;
            const formLabels = document.querySelectorAll('.contact-form .form-group label');
            formLabels[0].textContent = data.contact.form.name;
            formLabels[1].textContent = data.contact.form.email;
            formLabels[2].textContent = data.contact.form.subject;
            formLabels[3].textContent = data.contact.form.message;
            document.querySelector('.contact-form .submit-btn').textContent = data.contact.form.send;

            const contactItems = document.querySelectorAll('.contact-info .contact-item');
            contactItems[0].querySelector('p').textContent = data.contact.info.email;
            contactItems[1].querySelector('p').textContent = data.contact.info.phone;
            contactItems[2].querySelector('p').textContent = data.contact.info.location;
            contactItems[3].querySelector('p').textContent = data.contact.info.linkedin;
            
            contactItems[0].querySelector('h4').textContent = currentLanguage === 'en' ? 'Email' : 'البريد الإلكتروني';
            contactItems[1].querySelector('h4').textContent = currentLanguage === 'en' ? 'Phone' : 'الهاتف';
            contactItems[2].querySelector('h4').textContent = currentLanguage === 'en' ? 'Location' : 'الموقع';
            contactItems[3].querySelector('h4').textContent = currentLanguage === 'en' ? 'LinkedIn' : 'لينكد إن';

            
        }

        function updateDirection() {
            document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
            document.documentElement.lang = currentLanguage;
        }



window.addEventListener('load', function() {
    const loadingElement = document.getElementById('loading');
    if (loadingElement) {
        setTimeout(() => {
            loadingElement.classList.add('hidden');
        }, 500);
    }
});

// Scroll Effects (Throttled)
function updateOnScroll() {
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    // Scroll to top button
    const scrollTop = document.getElementById('scrollTop');
    if (scrollTop) {
        if (window.scrollY > 300) {
            scrollTop.classList.add('visible');
        } else {
            scrollTop.classList.remove('visible');
        }
    }
    
    // Parallax Effect for Hero Section
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
    
    ticking = false;
}

function requestTick() {
    if (!ticking) {
        requestAnimationFrame(updateOnScroll);
        ticking = true;
    }
}

window.addEventListener('scroll', requestTick);

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Scroll to Top Function
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
});

function submitting(){
const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;
  const submitBtn = document.getElementById('submitBtn');

  submitBtn.addEventListener('click', async function() {
    // e.preventDefault();
    if (document.getElementById('name').value === '' ||  document.getElementById('email').value === '' || document.getElementById('subject').value === '' || document.getElementById('message').value === '') {
      showNotification("❌ Error sending your message, please fill all the data.", "error");
      return;
    }
    // const submitBtn = this.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    const formData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      subject: document.getElementById('subject').value,
      message: document.getElementById('message').value
    };

    try {
      const response = await fetch ("https://script.google.com/macros/s/AKfycbzKMD5wZiBV2CxVNlJZ_neW6Ly3C6QVGPDRmeBauFtvFIhwiNsoHT9OfjCmdCRqfQ/exec", {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

    //   const data = await response.json();
    //   console.log('Server response:', data);

      showNotification("✅ Thank you for your message! I'll get back to you soon.", "success");
      document.getElementById('name').value = '';
      document.getElementById('email').value = '';
      document.getElementById('subject').value = '';
      document.getElementById('message').value = '';
      submitBtn.textContent = 'Send Message';

    } catch (err) {
      console.error("Send error:", err);
      showNotification("❌ Error sending your message, please try again.", "error");
    } finally {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }
  });

  
}
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: ${type === "success" ? "#4CAF50" : "#E53935"};
      color: white;
      padding: 15px 25px;
      border-radius: 5px;
      box-shadow: 0 4px 8px rgba(0,0,0,0.2);
      z-index: 10000;
      animation: slideIn 0.3s ease-out;
    `;
    document.body.appendChild(notification);

    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease-out';
      setTimeout(() => notification.remove(), 300);
    }, 5000);
  }
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (!navMenu) return;
    
    mobileMenuOpen = !mobileMenuOpen;
    
    if (mobileMenuOpen) {
        navMenu.classList.add('mobile-menu-open');
    } else {
        navMenu.classList.remove('mobile-menu-open');
    }
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Set initial language
    updateContent();
    updateDirection();
    
    // Add entrance animations with delays
    const heroElements = document.querySelectorAll('.hero h1, .hero-subtitle, .hero-cta, .hero-image');
    heroElements.forEach((element, index) => {
        element.style.animationDelay = `${0.5 + (index * 0.2)}s`;
    });
    
    // Create mobile menu button if needed
    const navContainer = document.querySelector('.nav-container');
    if (navContainer) {
        const menuButton = document.createElement('button');
        menuButton.innerHTML = '☰';
        menuButton.className = 'mobile-menu-btn';
        menuButton.setAttribute('aria-label', 'Toggle navigation menu');
        menuButton.onclick = toggleMobileMenu;
        navContainer.appendChild(menuButton);
    }
    
    // Show mobile menu button on smaller screens
    function checkScreenSize() {
        const menuButton = document.querySelector('.mobile-menu-btn');
        const navMenu = document.querySelector('.nav-menu');
        
        if (window.innerWidth <= 768) {
            if (menuButton) menuButton.style.display = 'block';
            if (navMenu) navMenu.classList.add('mobile-hidden');
        } else {
            if (menuButton) menuButton.style.display = 'none';
            if (navMenu) {
                navMenu.classList.remove('mobile-hidden');
                navMenu.classList.remove('mobile-menu-open');
            }
        }
    }
    
    window.addEventListener('resize', checkScreenSize);
    checkScreenSize();
});