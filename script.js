const developerDetails = {
  name: 'Varddaan Gupta',
  link: 'https://varddaan-gupta.pages.dev/'
};

const developerNameElements = document.querySelectorAll('[data-dev-name]');

for (const element of developerNameElements) {
  element.textContent = developerDetails.name;
}

const developerLinkElements = document.querySelectorAll('[data-dev-link]');

for (const element of developerLinkElements) {
  element.href = developerDetails.link;
  element.setAttribute('target', '_blank');
  element.setAttribute('rel', 'noopener');
}

const siteHeader = document.querySelector('.site-header');

function updateHeaderAppearance() {
  if (!siteHeader) {
    return;
  }

  const pageHasScrolled = window.scrollY > 10;
  siteHeader.classList.toggle('is-scrolled', pageHasScrolled);
}

if (siteHeader) {
  window.addEventListener('scroll', updateHeaderAppearance, {
    passive: true
  });

  updateHeaderAppearance();
}

const navigationToggle = document.getElementById('navToggle');
const navigationMenu = document.getElementById('nav');

if (navigationToggle && navigationMenu) {
  navigationToggle.addEventListener('click', function () {
    const navigationIsOpen = navigationMenu.classList.toggle('open');
    navigationToggle.setAttribute(
      'aria-expanded',
      String(navigationIsOpen)
    );
  });

  navigationMenu.addEventListener('click', function (event) {
    const clickedElement = event.target;

    if (clickedElement.tagName === 'A') {
      navigationMenu.classList.remove('open');
      navigationToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

function getIndiaTimeParts() {
  const indiaTimeFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });

  const formattedParts = indiaTimeFormatter.formatToParts(new Date());

  const hourPart = formattedParts.find(function (part) {
    return part.type === 'hour';
  });

  const minutePart = formattedParts.find(function (part) {
    return part.type === 'minute';
  });

  return {
    hours: parseInt(hourPart.value, 10),
    minutes: parseInt(minutePart.value, 10)
  };
}

function updateOpenStatus() {
  const indiaTime = getIndiaTimeParts();
  const minutesSinceMidnight =
    (indiaTime.hours * 60) + indiaTime.minutes;

  const openingTimeMinutes = 10 * 60;
  const closingTimeMinutes = 21 * 60;

  const storeIsOpen =
    minutesSinceMidnight >= openingTimeMinutes &&
    minutesSinceMidnight < closingTimeMinutes;

  const statusBadges = document.querySelectorAll('[data-status-badge]');

  for (const badge of statusBadges) {
    badge.classList.toggle('is-closed', !storeIsOpen);

    const statusText = badge.querySelector('[data-status-text]');

    if (statusText) {
      if (storeIsOpen) {
        statusText.textContent = 'Open now · closes 9 PM';
      } else {
        statusText.textContent = 'Closed · opens 10 AM';
      }
    }
  }
}

updateOpenStatus();

window.setInterval(updateOpenStatus, 60000);

const revealObserver = new IntersectionObserver(
  function (entries) {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    }
  },
  {
    threshold: 0.06,
    rootMargin: '0px 0px -40px 0px'
  }
);

const revealElements = document.querySelectorAll('.reveal');

for (const element of revealElements) {
  revealObserver.observe(element);
}

const pageSections = document.querySelectorAll('section[id]');
const navigationLinks = document.querySelectorAll('[data-nav]');

const navigationObserver = new IntersectionObserver(
  function (entries) {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        for (const link of navigationLinks) {
          const linkTarget = link.getAttribute('href');
          const sectionTarget = '#' + entry.target.id;

          link.classList.toggle(
            'active',
            linkTarget === sectionTarget
          );
        }
      }
    }
  },
  {
    rootMargin: '-40% 0px -55% 0px'
  }
);

for (const section of pageSections) {
  navigationObserver.observe(section);
}

const yearElements = document.querySelectorAll('[data-year]');
const currentYear = new Date().getFullYear();

for (const element of yearElements) {
  element.textContent = currentYear;
}
