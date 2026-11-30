(() => {
  const searchHosts = ['annas-archive.pk', 'annas-archive.gd', 'annas-archive.gl'];
  const links = searchHosts.map(host => {
    const link = document.createElement('a');
    link.textContent = host;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  });
  const [primaryLink, ...alternateLinks] = links;
  primaryLink.id = 'aa-redirect-search';
  primaryLink.textContent = 'Search Anna’s Archive';

  const summary = document.createElement('summary');
  summary.textContent = 'Other domains';
  const alternatives = document.createElement('details');
  alternatives.append(summary, ...alternateLinks);
  const controls = document.createElement('div');
  controls.id = 'aa-redirect-controls';
  controls.append(primaryLink, alternatives);

  let currentTitle;

  function updateLink() {
    const { pathname, searchParams } = new URL(location.href);
    const isBookPage = pathname === '/books' || pathname.startsWith('/books/about/');
    if (!isBookPage || !searchParams.get('id')?.trim()) {
      controls.remove();
      return;
    }

    const heading = document.querySelector('h1.booktitle, h1.gb-volume-title');
    const metadata = document.querySelector('meta[property="og:title"]');
    const title = metadata?.content.trim() || heading?.textContent.trim();
    if (!title) {
      controls.remove();
      return;
    }

    if (currentTitle !== title) {
      links.forEach((link, index) => {
        const destination = new URL('/search', `https://${searchHosts[index]}`);
        destination.searchParams.set('q', title);
        link.href = destination.href;
      });
      currentTitle = title;
    }

    if (heading) {
      controls.classList.remove('aa-redirect-fixed');
      if (heading.nextElementSibling !== controls) {
        heading.after(controls);
      }
    } else {
      controls.classList.add('aa-redirect-fixed');
      if (controls.parentElement !== document.body) {
        document.body.append(controls);
      }
    }
  }

  let updateScheduled = false;
  function scheduleUpdate() {
    if (updateScheduled) return;
    updateScheduled = true;
    requestAnimationFrame(() => {
      updateScheduled = false;
      updateLink();
    });
  }

  updateLink();
  new MutationObserver(scheduleUpdate).observe(document.documentElement, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['class', 'content', 'property'],
  });
  window.addEventListener('popstate', scheduleUpdate);
  window.navigation?.addEventListener('currententrychange', scheduleUpdate);
})();
