(() => {
  const searchEndpoint = 'https://annas-archive.is/search';
  const link = document.createElement('a');
  link.id = 'aa-redirect-search';
  link.textContent = 'Search Anna’s Archive';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';

  function updateLink() {
    const { pathname, searchParams } = new URL(location.href);
    const isBookPage = pathname === '/books' || pathname.startsWith('/books/about/');
    if (!isBookPage || !searchParams.get('id')?.trim()) {
      link.remove();
      return;
    }

    const heading = document.querySelector('h1.booktitle, h1.gb-volume-title');
    const metadata = document.querySelector('meta[property="og:title"]');
    const title = metadata?.content.trim() || heading?.textContent.trim();
    if (!title) {
      link.remove();
      return;
    }

    const destination = new URL(searchEndpoint);
    destination.searchParams.set('q', title);
    if (link.href !== destination.href) {
      link.href = destination.href;
    }

    if (heading) {
      link.classList.remove('aa-redirect-fixed');
      if (heading.nextElementSibling !== link) {
        heading.after(link);
      }
    } else {
      link.classList.add('aa-redirect-fixed');
      if (link.parentElement !== document.body) {
        document.body.append(link);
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
