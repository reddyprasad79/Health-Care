(() => {
  const images = [
    'downloaded_images/healthcare/care-hero.webp',
    'downloaded_images/healthcare/care-team.webp',
    'downloaded_images/healthcare/care-telehealth.webp',
    'downloaded_images/healthcare/care-wellness.webp'
  ];
  const pageHeroes = {
    'index.html':'downloaded_images/healthcare/hero-home.webp', 'about.html':'downloaded_images/healthcare/hero-about.webp',
    'blog.html':'downloaded_images/healthcare/hero-blog.webp', 'contact.html':'downloaded_images/healthcare/hero-contact.webp',
    'features.html':'downloaded_images/healthcare/hero-features.webp', 'services.html':'downloaded_images/healthcare/hero-services.webp',
    'login.html':'downloaded_images/healthcare/hero-login.webp', 'signup.html':'downloaded_images/healthcare/hero-signup.webp'
  };
  const replace = [
    [/Real Estateal/gi, 'Healthcare'], [/Real Estate/gi, 'Healthcare'], [/real estate/gi, 'healthcare'], [/Realty/gi, 'Healthcare'],
    [/Property Search/gi, 'Care Navigation'], [/property search/gi, 'care navigation'],
    [/Properties/g, 'Care Plans'], [/properties/g, 'care plans'], [/Property/g, 'Care'], [/property/g, 'care'],
    [/Listings/g, 'Appointments'], [/listings/g, 'appointments'], [/Listing/g, 'Appointment'], [/listing/g, 'appointment'],
    [/Home With Confidence/gi, 'Care With Confidence'], [/Find Your Next Home/gi, 'Find Your Next Care Team'],
    [/Open House/gi, 'Care Visit'], [/Site Visit/gi, 'Clinic Visit'], [/Luxury Apartment/gi, 'Wellness Program'],
    [/Apartment/g, 'Care Clinic'], [/Villa/g, 'Wellness Center'], [/Residential/g, 'Primary Care'],
    [/Investment/g, 'Preventive Care'], [/Buyers/g, 'Patients'], [/buyer/gi, 'patient'],
    [/agent/gi, 'care coordinator'], [/rent/gi, 'care'], [/mortgage/gi, 'coverage'],
    [/villas?/gi, 'care centers'], [/apartments?/gi, 'care clinics'], [/houses?/gi, 'health centers'],
    [/plots?/gi, 'care locations'], [/neighborhoods?/gi, 'local care network'], [/site visits?/gi, 'clinic visits'],
    [/tours?/gi, 'appointments'], [/buying/gi, 'choosing care'], [/selling/gi, 'care coordination'],
    [/purchase/gi, 'appointment'], [/valuation/gi, 'health assessment'], [/ownership/gi, 'care eligibility'],
    [/BHK/gi, 'Care'], [/Price:/gi, 'Care details:'], [/Beds/gi, 'Services'], [/Baths/gi, 'Visits'],
    [/sq ft/gi, 'care plan'], [/ROI/gi, 'wellbeing score'], [/Fully Leased/gi, 'Care team available'],
    [/home loans?/gi, 'health coverage'], [/legal documentation/gi, 'health records'], [/builders?/gi, 'care providers'],
    [/Courses/g, 'Care Programs'], [/courses/g, 'care programs'], [/Course/g, 'Care Program'], [/course/g, 'care program'],
    [/lectures?/gi, 'consultations'], [/instructor/gi, 'care specialist'], [/teachers?/gi, 'care team'],
    [/students?/gi, 'patients'], [/classroom/gi, 'care center'], [/learning/gi, 'wellbeing'],
    [/coding/gi, 'health'], [/programming/gi, 'care planning'], [/technology/gi, 'clinical technology'],
    [/portfolio/gi, 'care plan'], [/customer/gi, 'patient'], [/customers/gi, 'patients'],
    [/career placement/gi, 'care coordination'], [/interview/gi, 'consultation'], [/homework/gi, 'care plan']
  ];
  function changeText(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => { if (n.parentElement && !/SCRIPT|STYLE/.test(n.parentElement.tagName)) { const original=n.nodeValue; let t=original; replace.forEach(([a,b])=>t=t.replace(a,b)); if (t !== original) n.nodeValue=t; } });
  }
  function changeNode(node) {
    if (!node.parentElement || /SCRIPT|STYLE/.test(node.parentElement.tagName)) return;
    const original = node.nodeValue; let text = original;
    replace.forEach(([from, to]) => text = text.replace(from, to));
    if (text !== original) node.nodeValue = text;
  }
  function brand() {
    document.querySelectorAll('.nav-logo-img, .footer-logo-img, .loader-logo-img, .mobile-header-logo img, .mob-menu-logo img, .sidebar-brand-logo').forEach(img => {
      img.src = 'Stackly logo.webp';
      img.alt = 'Stackly Logo';
      img.setAttribute('data-brand-logo', '');
      img.classList.remove('health-hero-photo');
    });
  }
  let imageIndex=0;
  function healthImages(root=document) {
    root.querySelectorAll('img').forEach(img => {
      if (!img.classList.contains('care-brand') && !img.matches('[data-brand-logo]')) { img.src=images[imageIndex++ % images.length]; img.alt='Carely healthcare'; img.classList.add('health-hero-photo'); }
    });
  }
  document.addEventListener('DOMContentLoaded', () => {
    changeText(document.body); brand(); healthImages();
    const page = location.pathname.split('/').pop() || 'index.html';
    const hero = pageHeroes[page];
    if (hero) {
      document.documentElement.style.setProperty('--page-hero', `url('${hero}')`);
      const heroImages = document.querySelectorAll('[id$="-hero"] .hero-right img, .auth-visual img, .login-visual img, .signup-visual img, .page-hero img, .hero-image img');
      heroImages.forEach(heroImage => {
        heroImage.src = hero;
        heroImage.alt = 'Healthcare care experience';
        heroImage.setAttribute('data-page-hero-image', '');
      });
    }
    document.title=document.title.replace(/Real Estate/gi,'Healthcare');
    new MutationObserver(records => records.forEach(record => {
      if (record.type === 'characterData') changeNode(record.target);
      record.addedNodes.forEach(node => {
        if (node.nodeType === 1) { changeText(node); healthImages(node); }
        if (node.nodeType === 3) changeNode(node);
      });
    })).observe(document.body,{childList:true,characterData:true,subtree:true});
  });
})();
