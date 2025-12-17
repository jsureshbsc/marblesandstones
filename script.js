// Mobile Navigation Toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// Image Lazy Loading
document.addEventListener('DOMContentLoaded', function() {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    // Make sure images have data-src attribute for lazy loading
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                    }
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => {
            // Store original src in data-src if not already
            if (!img.dataset.src && img.src) {
                img.dataset.src = img.src;
            }
            imageObserver.observe(img);
        });
    }
});

// WhatsApp Auto Message - Fixed to work correctly
document.querySelectorAll('.product-enquiry, .btn-whatsapp').forEach(button => {
    // Check if button already has click listener to avoid duplicates
    if (!button.hasAttribute('data-whatsapp-configured')) {
        button.setAttribute('data-whatsapp-configured', 'true');
        
        button.addEventListener('click', function(e) {
            // Only modify if it's a product enquiry button without specific href
            if (this.classList.contains('product-enquiry') && this.href.includes('whatsapp')) {
                const productName = this.closest('.product-card') ? 
                    this.closest('.product-card').querySelector('h3').textContent : 
                    'marble / tiles';
                
                const message = `Hello, I'm interested in ${productName} from Sri Krishna Stones.`;
                this.href = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
            }
        });
    }
});

// Form Submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: this.querySelector('#name').value,
            phone: this.querySelector('#phone').value,
            message: this.querySelector('#message').value
        };
        
        // Create WhatsApp message
        const whatsappMessage = `New Enquiry from Sri Krishna Stones Website%0A%0A` +
                               `Name: ${formData.name}%0A` +
                               `Phone: ${formData.phone}%0A` +
                               `Message: ${formData.message}`;
        
        // Open WhatsApp
        window.open(`https://wa.me/919876543210?text=${whatsappMessage}`, '_blank');
        
        // Reset form
        this.reset();
        
        // Show success message
        alert('Thank you! Opening WhatsApp to send your enquiry.');
    });
}

// Scroll to Top Button
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.className = 'scroll-top';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 100px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: var(--primary-color);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 20px;
    display: none;
    z-index: 999;
    transition: all 0.3s ease;
    box-shadow: 0 2px 10px rgba(0,0,0,0.2);
`;

document.body.appendChild(scrollTopBtn);

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
    scrollTopBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
});

// Language Switching System
const translations = {
    en: {
        // Navigation
        home: "Home",
        products: "Products",
        applications: "Applications",
        gallery: "Gallery",
        about: "About Us",
        contact: "Contact",
        
        // Hero
        hero_title: "Premium Marble & Tiles for Elegant Spaces",
        hero_subtitle: "Trusted by homeowners & builders across Tamil Nadu since 2005",
        call_now: "Call Now",
        whatsapp_enquiry: "WhatsApp Enquiry",
        
        // Products
        our_products: "Our Premium Collections",
        products_subtitle: "Exquisite selection for every space",
        italian_marble: "Italian Marble",
        italian_marble_desc: "Luxurious imported marble with unique veining patterns",
        granite: "Granite",
        granite_desc: "Durable and elegant granite for countertops and flooring",
        floor_tiles: "Floor Tiles",
        floor_tiles_desc: "Premium ceramic, vitrified and porcelain floor tiles",
        wall_tiles: "Wall Tiles",
        wall_tiles_desc: "Decorative tiles for interior and exterior walls",
        bathroom_tiles: "Bathroom Tiles",
        bathroom_tiles_desc: "Water-resistant and anti-skid tiles for bathrooms",
        outdoor_tiles: "Outdoor Tiles",
        outdoor_tiles_desc: "Weather-resistant tiles for gardens and exteriors",
        enquire_whatsapp: "Enquire on WhatsApp",
        
        // Applications
        applications_title: "Where Our Products Shine",
        applications_subtitle: "Perfect solutions for every space",
        living_room: "Living Room",
        living_room_desc: "Elegant marble and tiles for welcoming spaces",
        kitchen: "Kitchen",
        kitchen_desc: "Stain-resistant countertops and backsplashes",
        bathroom: "Bathroom",
        bathroom_desc: "Waterproof and anti-skid tile solutions",
        office: "Office/Commercial",
        office_desc: "Durable flooring for high-traffic areas",
        bedroom: "Bedroom",
        bedroom_desc: "Comfortable and stylish flooring options",
        outdoor: "Outdoor",
        outdoor_desc: "Weather-resistant tiles for gardens and patios",
        
        // Brands
        brands_title: "Brands We Deal With",
        brands_subtitle: "Trusted partnerships with leading brands",
        
        // Testimonials
        testimonials_title: "What Our Customers Say",
        testimonials_subtitle: "Trusted by homeowners across Tamil Nadu",
        testimonial1: "\"Excellent quality marble for our home renovation. The team helped us choose the perfect Italian marble within our budget.\"",
        customer1: "Rajesh Kumar",
        location1: "Trichy",
        testimonial2: "\"Professional service and premium quality tiles. Our office flooring looks magnificent. Highly recommended!\"",
        customer2: "Priya Sharma",
        location2: "Chennai",
        testimonial3: "\"Great collection of bathroom tiles. They had exactly what we were looking for. Installation was also smooth.\"",
        customer3: "Arun Sundar",
        location3: "Madurai",
        
        // CTA
        cta_title: "Transform Your Space Today",
        cta_subtitle: "Visit our showroom or schedule a consultation",
        visit_showroom: "Visit Showroom",
        
        // Footer
        footer_tagline: "Premium marble & tiles dealer serving Tamil Nadu since 2005",
        quick_links: "Quick Links",
        contact_info: "Contact Info",
        address1: "123 Main Road, Trichy, Tamil Nadu",
        address2: "456 Anna Salai, Chennai, Tamil Nadu",
        business_hours: "Business Hours",
        mon_fri: "Mon - Fri: 9:00 AM - 8:00 PM",
        saturday: "Saturday: 9:00 AM - 6:00 PM",
        sunday: "Sunday: 10:00 AM - 5:00 PM",
        copyright: "© 2024 Sri Krishna Stones. All rights reserved.",
        
        // About Page
        about_hero: "Our Story",
        about_title: "Trusted Marble & Tiles Dealer Since 2005",
        about_content: "Sri Krishna Stones has been serving the Trichy and Chennai regions with premium quality marble and tiles for over 18 years. We take pride in helping homeowners, builders, and architects create beautiful and durable spaces.",
        experience: "18+ Years Experience",
        experience_desc: "Serving thousands of satisfied customers across Tamil Nadu",
        quality: "Premium Quality",
        quality_desc: "Only the finest materials from trusted brands and quarries",
        service: "Expert Guidance",
        service_desc: "Professional advice on selection, installation, and maintenance",
        trust: "Local Trust",
        trust_desc: "Trusted by local communities for reliable service and fair pricing",
        
        // Gallery Page
        gallery_title: "Our Showroom & Projects",
        gallery_subtitle: "See our premium collections and completed installations",
        
        // Contact Page
        contact_title: "Get In Touch",
        contact_subtitle: "Visit our showroom or contact us for consultation",
        form_name: "Your Name",
        form_phone: "Phone Number",
        form_message: "Your Message",
        form_submit: "Send via WhatsApp",
        visit_us: "Visit Our Showrooms",
        trichy_showroom: "Trichy Showroom",
        chennai_showroom: "Chennai Showroom",
        get_directions: "Get Directions",
        working_hours: "Working Hours"
    },
    
    ta: {
        // Navigation
        home: "முகப்பு",
        products: "தயாரிப்புகள்",
        applications: "பயன்பாடுகள்",
        gallery: "கேலரி",
        about: "எங்களை பற்றி",
        contact: "தொடர்பு கொள்ள",
        
        // Hero
        hero_title: "அழகான இடங்களுக்கான பிரீமியம் பளிங்கு & ஓடுகள்",
        hero_subtitle: "2005 முதல் தமிழ்நாடு முழுவதும் வீடுதாரர்கள் & கட்டுமான நிறுவனங்களால் நம்பப்படுகிறது",
        call_now: "அழைக்கவும்",
        whatsapp_enquiry: "வாட்ஸ்அப் விசாரணை",
        
        // Products
        our_products: "எங்கள் பிரீமியம் சேகரிப்புகள்",
        products_subtitle: "ஒவ்வொரு இடத்திற்கும் அதிநவீன தேர்வு",
        italian_marble: "இத்தாலிய பளிங்கு",
        italian_marble_desc: "தனித்துவமான நரம்பு வடிவங்களுடன் கூடிய ஆடம்பரமான இறக்குமதி பளிங்கு",
        granite: "கிரானைட்",
        granite_desc: "கவுண்டர்டாப்கள் மற்றும் தரைவிரிப்புக்கான நீடித்த மற்றும் நேர்த்தியான கிரானைட்",
        floor_tiles: "தரை ஓடுகள்",
        floor_tiles_desc: "பிரீமியம் செராமிக், வைட்ரிஃபைட் மற்றும் போர்சிலின் தரை ஓடுகள்",
        wall_tiles: "சுவர் ஓடுகள்",
        wall_tiles_desc: "உள்ளே மற்றும் வெளியே உள்ள சுவர்களுக்கான அலங்கார ஓடுகள்",
        bathroom_tiles: "குளியலறை ஓடுகள்",
        bathroom_tiles_desc: "குளியலறைகளுக்கான நீர்ப்புகா மற்றும் வழுக்கல் தடுப்பு ஓடுகள்",
        outdoor_tiles: "வெளிப்புற ஓடுகள்",
        outdoor_tiles_desc: "தோட்டங்கள் மற்றும் வெளிப்புறங்களுக்கான வானிலை எதிர்ப்பு ஓடுகள்",
        enquire_whatsapp: "வாட்ஸ்அப்பில் விசாரிக்கவும்",
        
        // Applications
        applications_title: "எங்கள் தயாரிப்புகள் பிரகாசிக்கும் இடங்கள்",
        applications_subtitle: "ஒவ்வொரு இடத்திற்கும் சரியான தீர்வுகள்",
        living_room: "வாழ்க்கை அறை",
        living_room_desc: "வரவேற்பு இடங்களுக்கான நேர்த்தியான பளிங்கு மற்றும் ஓடுகள்",
        kitchen: "சமையலறை",
        kitchen_desc: "கறை எதிர்ப்பு கவுண்டர்டாப்கள் மற்றும் பேக்ஸ்ப்ளாஷ்கள்",
        bathroom: "குளியலறை",
        bathroom_desc: "நீர்ப்புகா மற்றும் வழுக்கல் தடுப்பு ஓடு தீர்வுகள்",
        office: "அலுவலகம்/வணிகம்",
        office_desc: "அதிக போக்குவரத்து உள்ள பகுதிகளுக்கான நீடித்த தரைவிரிப்பு",
        bedroom: "படுக்கையறை",
        bedroom_desc: "வசதியான மற்றும் ஸ்டைலிஷ் தரைவிரிப்பு விருப்பங்கள்",
        outdoor: "வெளிப்புறம்",
        outdoor_desc: "தோட்டங்கள் மற்றும் முற்றங்களுக்கான வானிலை எதிர்ப்பு ஓடுகள்",
        
        // Brands
        brands_title: "நாங்கள் வணிகம் செய்யும் பிராண்டுகள்",
        brands_subtitle: "முன்னணி பிராண்டுகளுடன் நம்பிக்கையான கூட்டுப்பணிகள்",
        
        // Testimonials
        testimonials_title: "எங்கள் வாடிக்கையாளர்கள் சொல்வது",
        testimonials_subtitle: "தமிழ்நாடு முழுவதும் வீடுதாரர்களால் நம்பப்படுகிறது",
        testimonial1: "\"எங்கள் வீட்டு புதுப்பித்தலுக்கு சிறந்த தரமான பளிங்கு. எங்கள் பட்ஜெட்டுக்குள் சரியான இத்தாலிய பளிங்கைத் தேர்ந்தெடுக்க குழுவினர் உதவினர்.\"",
        customer1: "ராஜேஷ் குமார்",
        location1: "திருச்சி",
        testimonial2: "\"தொழில்முறை சேவை மற்றும் பிரீமியம் தர ஓடுகள். எங்கள் அலுவலக தரைவிரிப்பு அற்புதமாக உள்ளது. மிகவும் பரிந்துரைக்கப்படுகிறது!\"",
        customer2: "பிரியா ஷர்மா",
        location2: "சென்னை",
        testimonial3: "\"குளியலறை ஓடுகளின் சிறந்த சேகரிப்பு. நாங்கள் தேடியதை சரியாக அவர்கள் வைத்திருந்தனர். நிறுவலும் சீராக இருந்தது.\"",
        customer3: "அருண் சுந்தர்",
        location3: "மதுரை",
        
        // CTA
        cta_title: "இன்றே உங்கள் இடத்தை மாற்றவும்",
        cta_subtitle: "எங்கள் காட்சிக்கூடத்தைப் பார்வையிடவும் அல்லது ஆலோசனைக்காக பதிவு செய்யவும்",
        visit_showroom: "காட்சிக்கூடம் பார்வையிட",
        
        // Footer
        footer_tagline: "2005 முதல் தமிழ்நாடு முழுவதும் பிரீமியம் பளிங்கு & ஓடு வணிகம்",
        quick_links: "விரைவு இணைப்புகள்",
        contact_info: "தொடர்பு தகவல்",
        address1: "123 மெயின் ரோடு, திருச்சி, தமிழ்நாடு",
        address2: "456 அண்ணா சாலை, சென்னை, தமிழ்நாடு",
        business_hours: "வணிக நேரங்கள்",
        mon_fri: "திங்கள் - வெள்ளி: காலை 9:00 - மாலை 8:00",
        saturday: "சனி: காலை 9:00 - மாலை 6:00",
        sunday: "ஞாயிறு: காலை 10:00 - மாலை 5:00",
        copyright: "© 2024 ஸ்ரீ கிருஷ்ணா ஸ்டோன்ஸ். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
        
        // About Page
        about_hero: "எங்கள் கதை",
        about_title: "2005 முதல் நம்பகமான பளிங்கு & ஓடு வணிகம்",
        about_content: "ஸ்ரீ கிருஷ்ணா ஸ்டோன்ஸ் 18 ஆண்டுகளுக்கும் மேலாக பிரீமியம் தரமான பளிங்கு மற்றும் ஓடுகளுடன் திருச்சி மற்றும் சென்னை பகுதிகளை சேவை செய்து வருகிறது. வீடுதாரர்கள், கட்டுமான நிறுவனங்கள் மற்றும் கட்டிடக் கலைஞர்கள் அழகான மற்றும் நீடித்த இடங்களை உருவாக்க உதவுவதில் நாங்கள் பெருமைப்படுகிறோம்.",
        experience: "18+ ஆண்டுகள் அனுபவம்",
        experience_desc: "தமிழ்நாடு முழுவதும் ஆயிரக்கணக்கான திருப்தியான வாடிக்கையாளர்களை சேவை செய்தல்",
        quality: "பிரீமியம் தரம்",
        quality_desc: "நம்பிக்கையான பிராண்டுகள் மற்றும் குவாரிகளிலிருந்து சிறந்த பொருட்கள் மட்டுமே",
        service: "நிபுணர் வழிகாட்டுதல்",
        service_desc: "தேர்வு, நிறுவல் மற்றும் பராமரிப்பு குறித்த தொழில்முறை ஆலோசனை",
        trust: "உள்ளூர் நம்பிக்கை",
        trust_desc: "நம்பகமான சேவை மற்றும் நியாயமான விலைக்கு உள்ளூர் சமூகங்களால் நம்பப்படுகிறது",
        
        // Gallery Page
        gallery_title: "எங்கள் காட்சிக்கூடம் & திட்டங்கள்",
        gallery_subtitle: "எங்கள் பிரீமியம் சேகரிப்புகள் மற்றும் முடிக்கப்பட்ட நிறுவல்களைப் பார்க்கவும்",
        
        // Contact Page
        contact_title: "தொடர்பு கொள்ள",
        contact_subtitle: "ஆலோசனைக்காக எங்கள் காட்சிக்கூடத்தைப் பார்வையிடவும் அல்லது எங்களைத் தொடர்பு கொள்ளவும்",
        form_name: "உங்கள் பெயர்",
        form_phone: "தொலைபேசி எண்",
        form_message: "உங்கள் செய்தி",
        form_submit: "வாட்ஸ்அப் மூலம் அனுப்பு",
        visit_us: "எங்கள் காட்சிக்கூடங்களைப் பார்வையிட",
        trichy_showroom: "திருச்சி காட்சிக்கூடம்",
        chennai_showroom: "சென்னை காட்சிக்கூடம்",
        get_directions: "வழிகாட்டலைப் பெற",
        working_hours: "பணி நேரங்கள்"
    }
};

// Language Switching
let currentLang = 'en';

document.querySelectorAll('.lang-btn').forEach(button => {
    button.addEventListener('click', () => {
        const lang = button.dataset.lang;
        switchLanguage(lang);
        
        // Update active button
        document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
    });
});

function switchLanguage(lang) {
    currentLang = lang;
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ta' ? 'rtl' : 'ltr';
}

// Initialize language
switchLanguage('en');

// Google Maps Integration - REMOVED THE PLACEHOLDER API KEY
// Note: You need to get your own Google Maps API key and replace 'YOUR_API_KEY'
function initMap() {
    // Check if Google Maps API is available
    if (typeof google === 'undefined' || typeof google.maps === 'undefined') {
        console.error('Google Maps API not loaded');
        return;
    }
    
    // Trichy Location
    const trichyLocation = { lat: 10.7905, lng: 78.7047 };
    
    // Chennai Location
    const chennaiLocation = { lat: 13.0827, lng: 80.2707 };
    
    // Create maps if elements exist
    const trichyMapElement = document.getElementById('trichyMap');
    const chennaiMapElement = document.getElementById('chennaiMap');
    
    if (trichyMapElement) {
        const trichyMap = new google.maps.Map(trichyMapElement, {
            zoom: 15,
            center: trichyLocation,
            styles: [
                {
                    featureType: "all",
                    elementType: "labels.text.fill",
                    stylers: [{ color: "#7c93a3" }]
                },
                {
                    featureType: "all",
                    elementType: "labels.text.stroke",
                    stylers: [{ visibility: "on" }, { color: "#ffffff" }]
                }
            ]
        });
        
        new google.maps.Marker({
            position: trichyLocation,
            map: trichyMap,
            title: "Sri Krishna Stones - Trichy Showroom"
        });
    }
    
    if (chennaiMapElement) {
        const chennaiMap = new google.maps.Map(chennaiMapElement, {
            zoom: 15,
            center: chennaiLocation,
            styles: [
                {
                    featureType: "all",
                    elementType: "labels.text.fill",
                    stylers: [{ color: "#7c93a3" }]
                },
                {
                    featureType: "all",
                    elementType: "labels.text.stroke",
                    stylers: [{ visibility: "on" }, { color: "#ffffff" }]
                }
            ]
        });
        
        new google.maps.Marker({
            position: chennaiLocation,
            map: chennaiMap,
            title: "Sri Krishna Stones - Chennai Showroom"
        });
    }
}

// Load Google Maps API - You need to add your API key here
function loadGoogleMaps() {
    // IMPORTANT: Replace 'YOUR_API_KEY' with your actual Google Maps API key
    const apiKey = 'YOUR_API_KEY_HERE'; // Add your API key here
    
    if (!apiKey || apiKey === 'YOUR_API_KEY_HERE') {
        console.warn('Please add your Google Maps API key in script.js');
        return;
    }
    
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=initMap`;
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
}

// Check if maps are needed on current page
if (document.querySelector('.map-container')) {
    loadGoogleMaps();
}

// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
        }
    });
});

// Add loading animation for images
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        img.style.transition = 'opacity 0.3s ease';
        img.style.opacity = img.complete ? '1' : '0';
    });
});