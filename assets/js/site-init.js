/**
 * White-label site initializer. Injects SITE_CONFIG into the DOM.
 * Requires config.js to be loaded first. No frameworks.
 */
(function () {
  if (typeof SITE_CONFIG === 'undefined') return;

  var c = SITE_CONFIG;
  var sel = document.querySelector.bind(document);
  var selAll = document.querySelectorAll.bind(document);

  function applyWhenReady(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  function initNavbarAndFooter() {
    var logoTextEl = document.getElementById('site-logo-text');
    if (logoTextEl) {
      logoTextEl.textContent = c.logoText;
    } else {
      var brand = sel('.navbar-brand');
      if (brand) {
        var icon = brand.querySelector('i.fa-tooth, i.fas.fa-tooth');
        brand.innerHTML = '';
        if (icon) brand.appendChild(icon.cloneNode(true));
        brand.appendChild(document.createTextNode(c.logoText));
      }
    }

    selAll('.footer-title-29').forEach(function (h) {
      if (h.textContent.trim() === 'Dentition') h.textContent = c.clinicName;
    });
    var footerClinicName = sel('.footer-clinic-name');
    if (footerClinicName) footerClinicName.textContent = c.clinicName;

    var contactBlock = sel('.footer-list-29 p.mb-2.pe-xl-5');
    if (contactBlock) {
      contactBlock.textContent = 'Address : ' + c.addressLine1 + ', ' + c.addressLine2 + '.';
    }

    var footerPhones = selAll('.footer-top-29 a[href^="tel:"]');
    footerPhones.forEach(function (a) { a.href = 'tel:' + c.primaryPhone.replace(/\s/g, ''); a.textContent = c.primaryPhone; });
    var footerEmails = selAll('.footer-top-29 a[href^="mailto:"]');
    footerEmails.forEach(function (a) { a.href = 'mailto:' + c.email; a.textContent = c.email; });

    var doctorCol = null;
    selAll('.footer-list-29').forEach(function (div) {
      var title = div.querySelector('.footer-title-29');
      var ul = div.querySelector('ul');
      if (title && ul && ul.querySelector('a[href="#doctor"]')) {
        doctorCol = div;
      }
    });
    if (doctorCol) {
      var titleEl = doctorCol.querySelector('.footer-title-29');
      if (titleEl) titleEl.textContent = c.clinicName;
      var ulEl = doctorCol.querySelector('ul');
      if (ulEl && c.doctors && c.doctors.length) {
        ulEl.innerHTML = c.doctors.map(function (d) {
          return '<li><a href="#doctor">' + d.name + '</a></li>';
        }).join('');
      }
    }

    var copyFooter = sel('.copy-footer-29');
    if (copyFooter) {
      copyFooter.innerHTML = '© ' + new Date().getFullYear() + ' ' + c.clinicName + '. All rights reserved.';
    }
  }

  function initBannerText() {
    var line1 = document.getElementById('banner-line-1');
    var line2 = document.getElementById('banner-line-2');
    if (line1) {
      line1.setAttribute('data-text', c.taglineLine1);
      line1.textContent = '';
    }
    if (line2) {
      line2.setAttribute('data-text', c.taglineLine2);
      line2.textContent = '';
    }
  }

  function initPhoneAndEmailLinks() {
    selAll('a[href^="tel:"]').forEach(function (a) {
      a.href = 'tel:' + c.primaryPhone.replace(/\s/g, '');
      if (!a.textContent.trim()) a.textContent = c.primaryPhone;
    });
    selAll('a[href^="mailto:"]').forEach(function (a) {
      var email = (a.getAttribute('href') || '').replace('mailto:', '');
      if (email === 'info@example.com' || email === 'mail@example.com' || !email) {
        a.href = 'mailto:' + c.email;
        a.textContent = c.email;
      }
    });
  }

  function initCallSection() {
    var callPhone = sel('.w3l-call-to-action-6 .call-style-w3');
    if (callPhone) callPhone.href = 'tel:' + c.primaryPhone.replace(/\s/g, '');
    if (callPhone) callPhone.textContent = c.primaryPhone;
  }

  function initHomeBlock1() {
    var box = sel('.imginfo__box');
    if (box) {
      var phoneLink = box.querySelector('a[href^="tel:"]');
      if (phoneLink) {
        phoneLink.href = 'tel:' + c.primaryPhone.replace(/\s/g, '');
        phoneLink.innerHTML = '<i class="fas fa-phone-alt"></i> ' + c.primaryPhone;
      }
      if (c.appointmentCta) {
        var titleEl = box.querySelector('.imginfo__title');
        if (titleEl && c.appointmentCta.title) titleEl.textContent = c.appointmentCta.title;
        var textEl = box.querySelector('p');
        if (textEl && c.appointmentCta.text) textEl.innerHTML = c.appointmentCta.text.replace(/\n/g, '<br>');
      }
    }
    if (c.welcome) {
      var titleEl = sel('.w3l-servicesblock .title-style');
      if (titleEl && c.welcome.title) titleEl.innerHTML = c.welcome.title;
      var subPara = sel('.w3l-servicesblock .sub-para');
      if (subPara && c.welcome.subtext) subPara.textContent = '"' + c.welcome.subtext + '"';
      var paras = selAll('.w3l-servicesblock p.mt-4.pt-sm-2');
      if (paras[0] && c.welcome.para1) paras[0].textContent = c.welcome.para1;
      if (paras[1] && c.welcome.para2) paras[1].textContent = c.welcome.para2;
    }
  }

  function initHomeBlock2Services() {
    var items = selAll('.about-section .about-single');
    if (!c.services || !items.length) return;
    for (var i = 0; i < Math.min(c.services.length, items.length); i++) {
      var item = items[i];
      var titleLink = item.querySelector('.about-content h5 a');
      var desc = item.querySelector('.about-content p');
      if (titleLink) titleLink.textContent = c.services[i].title;
      if (desc) desc.textContent = c.services[i].description;
    }
  }

  function initServicesCarousel() {
    var owl = sel('.owl-three');
    if (!owl || !c.services || !c.services.length) return;
    var serviceImages = ['assets/images/s1.jpg', 'assets/images/s2.jpg', 'assets/images/s3.jpg', 'assets/images/s4.jpg', 'assets/images/s5.jpg', 'assets/images/s7.jpg'];
    var html = c.services.map(function (s, i) {
      var img = serviceImages[i % serviceImages.length];
      return '<div class="item">' +
        '<div class="content-left-sec">' +
        '<a class="blog-link d-block zoom-image" href="#url"><img src="' + img + '" class="img-fluid scale-image" alt="" loading="lazy"></a>' +
        '<div class="blog-info">' +
        '<a href="#url"><h4 class="mb-0">' + s.title + '</h4></a>' +
        '<p>' + s.description + '</p>' +
        '<a href="services.html" class="btn btn-style-primary">Learn More<i class="fas fa-arrow-right"></i></a>' +
        '</div></div></div>';
    }).join('');
    owl.innerHTML = html;
  }

  function initStats() {
    if (c.statsIntro) {
      var statsSection = sel('.w3-bottom-stats');
      if (statsSection) {
        var h5 = statsSection.querySelector('h5.text-new');
        if (h5 && c.statsIntro.heading) h5.textContent = c.statsIntro.heading;
        var leftCol = statsSection.querySelector('.col-md-7');
        if (leftCol) {
          var ps = leftCol.querySelectorAll('p');
          if (ps.length >= 1 && c.statsIntro.para1) ps[0].textContent = c.statsIntro.para1;
          if (ps.length >= 2 && c.statsIntro.para2) ps[1].textContent = c.statsIntro.para2;
        }
      }
    }
    var stats = c.statistics;
    if (!stats) return;
    var counters = selAll('.w3-bottom-stats .counter');
    if (counters.length >= 3) {
      var timer1 = counters[0].querySelector('.timer.count-title.count-number');
      var text1 = counters[0].querySelector('.count-text');
      if (timer1) { timer1.setAttribute('data-to', stats.happyPatients); timer1.textContent = stats.happyPatients; }
      if (text1) text1.textContent = 'Happy Patients';

      var timer2 = counters[1].querySelector('.timer.count-title.count-number');
      var text2 = counters[1].querySelector('.count-text');
      if (timer2) { timer2.setAttribute('data-to', stats.yearsExperience); timer2.textContent = stats.yearsExperience; }
      if (text2) text2.textContent = 'Years of experience';

      var timer3 = counters[2].querySelector('.timer.count-title.count-number');
      var text3 = counters[2].querySelector('.count-text');
      if (timer3) { timer3.setAttribute('data-to', stats.proceduresDone); timer3.textContent = stats.proceduresDone; }
      if (text3) text3.textContent = 'Procedures Done';
    }
  }

  function initTeamSection() {
    var row = sel('.w3l-team .row.text-center');
    if (!row || !c.doctors || !c.doctors.length) return;
    var fb = (c.socialLinks && c.socialLinks.facebook) ? c.socialLinks.facebook : '#facebook';
    var tw = '#twitter';
    var gp = '#google-plus';
    var html = c.doctors.map(function (d, i) {
      return '<div class="col-lg-3 col-sm-6' + (i === 0 ? '' : ' mt-sm-0 mt-4') + '">' +
        '<div class="team-block-single">' +
        '<div class="team-grids">' +
        '<a href="#team-single">' +
        '<img src="' + d.image + '" class="img-fluid" alt="" loading="lazy">' +
        '<div class="team-info">' +
        '<div class="social-icons-section">' +
        '<a class="fac" href="' + fb + '"><i class="fab fa-facebook-f"></i></a>' +
        '<a class="twitter mx-2" href="' + tw + '"><i class="fab fa-twitter"></i></a>' +
        '<a class="google" href="' + gp + '"><i class="fab fa-google-plus-g"></i></a>' +
        '</div></div></a></div>' +
        '<div class="team-bottom-block p-4">' +
        '<h5 class="member mb-1' + (i === 1 ? ' active' : '') + '"><a href="#team">' + d.name + '</a></h5>' +
        '<small>' + d.qualification + '</small>' +
        '</div></div></div>';
    }).join('');
    row.innerHTML = html;
  }

  function initWhyChooseUs() {
    if (!c.whyChooseUs || !c.whyChooseUs.length) return;
    var titles = selAll('#why-choose-us-row .why-choose-title');
    var descs = selAll('#why-choose-us-row .why-choose-desc');
    var subs = selAll('#why-choose-us-row .why-choose-sub');
    for (var i = 0; i < c.whyChooseUs.length && i < titles.length; i++) {
      if (titles[i]) titles[i].textContent = c.whyChooseUs[i].title;
      if (descs[i]) descs[i].textContent = c.whyChooseUs[i].description;
      if (subs[i]) subs[i].textContent = c.clinicName;
    }
  }

  function initContactPage() {
    var contactInfosLoc = selAll('.w3l-contact-11 .contact-info');
    contactInfosLoc.forEach(function (div) {
      var h4 = div.querySelector('h4');
      if (h4 && h4.textContent.indexOf('Location') !== -1) {
        var p = div.querySelector('p');
        if (p) p.textContent = c.addressLine1 + ', ' + c.addressLine2;
      }
    });

    var contactInfos = selAll('.w3l-contact-11 .contact-info');
    contactInfos.forEach(function (div) {
      var h4 = div.querySelector('h4');
      if (!h4) return;
      var p = div.querySelector('p');
      if (!p) return;
      if (h4.textContent.indexOf('Phone') !== -1) {
        var a = p.querySelector('a');
        if (a) { a.href = 'tel:' + c.primaryPhone.replace(/\s/g, ''); a.textContent = c.primaryPhone; }
      } else if (h4.textContent.indexOf('Email') !== -1) {
        var ea = p.querySelector('a');
        if (ea) { ea.href = 'mailto:' + c.email; ea.textContent = c.email; }
      } else if (h4.textContent.indexOf('Working') !== -1) {
        p.textContent = c.openingHours.weekdays + '. ' + c.openingHours.sunday + '.';
      }
    });
  }

  function initContactMap() {
    if (c.googleMapsEmbedLink) {
      var iframe = sel('.map iframe');
      if (iframe) iframe.src = c.googleMapsEmbedLink;
    }
  }

  function initAboutPage() {
    var welcomeTitle = sel('.w3l-homeblock1 .title-style');
    if (welcomeTitle) welcomeTitle.innerHTML = 'Welcome to <span>' + c.clinicName + '</span>';
    if (c.aboutIntro) {
      var firstPara = sel('.w3l-homeblock1 .col-lg-6.pe-xl-5 p');
      if (firstPara) firstPara.textContent = c.aboutIntro;
    }
  }

  function initAboutTeam() {
    var row = sel('.w3l-team .row.text-center');
    if (!row || !c.doctors || !c.doctors.length) return;
    var fb = (c.socialLinks && c.socialLinks.facebook) ? c.socialLinks.facebook : '#facebook';
    var html = c.doctors.map(function (d, i) {
      return '<div class="col-lg-3 col-sm-6' + (i > 0 ? ' mt-sm-0 mt-4' : '') + '">' +
        '<div class="team-block-single">' +
        '<div class="team-grids">' +
        '<a href="#team-single">' +
        '<img src="' + d.image + '" class="img-fluid" alt="" loading="lazy">' +
        '<div class="team-info">' +
        '<div class="social-icons-section">' +
        '<a class="fac" href="' + fb + '"><i class="fab fa-facebook-f"></i></a>' +
        '<a class="twitter mx-2" href="#twitter"><i class="fab fa-twitter"></i></a>' +
        '<a class="google" href="#google-plus"><i class="fab fa-google-plus-g"></i></a>' +
        '</div></div></a></div>' +
        '<div class="team-bottom-block p-4">' +
        '<h5 class="member mb-1' + (i === 1 ? ' active' : '') + '"><a href="#team">' + d.name + '</a></h5>' +
        '<small>' + d.qualification + '</small>' +
        '</div></div></div>';
    }).join('');
    row.innerHTML = html;
  }

  function initServicesPageServices() {
    var row = sel('.service-section .row.justify-content-center');
    if (!row || !c.services || !c.services.length) return;
    var imgs = ['assets/images/s1.jpg', 'assets/images/s2.jpg', 'assets/images/s3.jpg', 'assets/images/s4.jpg', 'assets/images/s5.jpg', 'assets/images/s7.jpg'];
    var html = c.services.map(function (s, i) {
      var mt = i === 0 ? ' item' : (i < 4 ? ' mt-md-0 mt-4 pt-md-0 pt-2' : ' mt-4 pt-2');
      if (i === 1 || i === 2 || i === 3) mt = ' mt-lg-0 mt-4 pt-lg-0 pt-2';
      if (i === 4) mt = ' item mt-4 pt-2';
      if (i === 5) mt = ' mt-4 pt-2';
      return '<div class="col-lg-3 col-md-6' + mt + '">' +
        '<div class="card">' +
        '<div class="card-header p-0 position-relative border-0">' +
        '<a href="services.html"><img class="d-block img-responsive" src="' + imgs[i % imgs.length] + '" alt="card-image" loading="lazy"></a>' +
        '</div>' +
        '<div class="card-body service-details">' +
        '<h4 href="services.html" class="service-heading">' + s.title + '</h4>' +
        '</div></div></div>';
    }).join('');
    row.innerHTML = html;
  }

  function initSEO() {
    if (c.seo) {
      var path = (window.location.pathname || '').replace(/^\//, '').toLowerCase();
      if (path.indexOf('about') !== -1) document.title = c.seo.aboutTitle || (c.clinicName + ' - About Us');
      else if (path.indexOf('services') !== -1) document.title = c.seo.servicesTitle || (c.clinicName + ' - Our Services');
      else if (path.indexOf('contact') !== -1) document.title = c.seo.contactTitle || (c.clinicName + ' - Contact Us');
      else if (c.seo.defaultTitle) document.title = c.seo.defaultTitle;
      var metaDesc = sel('meta[name="description"]');
      if (metaDesc && c.seo.metaDescription) metaDesc.setAttribute('content', c.seo.metaDescription);
      var metaKw = sel('meta[name="keywords"]');
      if (metaKw && c.seo.metaKeywords) metaKw.setAttribute('content', c.seo.metaKeywords);
    }
  }

  function initHeroImages() {
    var banner = document.getElementById('demo-1');
    if (!banner || !c.heroImages || !c.heroImages.length) return;
    banner.style.backgroundImage = "url('" + c.heroImages[0] + "')";
  }

  applyWhenReady(function () {
    initSEO();
    initNavbarAndFooter();
    initBannerText();
    initPhoneAndEmailLinks();
    initCallSection();
    initHomeBlock1();
    initHomeBlock2Services();
    initServicesCarousel();
    initStats();
    initTeamSection();
    initWhyChooseUs();
    initContactPage();
    initContactMap();
    initAboutPage();
    initAboutTeam();
    initServicesPageServices();
    initHeroImages();
  });
})();
