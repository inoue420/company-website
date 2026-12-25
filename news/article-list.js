(() => {
  const source = new URL('articles.json', document.currentScript.src);
  const homeList = document.getElementById('news-list');
  const newsIndex = document.getElementById('article-list');
  const archive = document.querySelector('[data-article-archive]') ?? document.getElementById('procurement-back-issues');
  const dateFormat = new Intl.DateTimeFormat('ja-JP', { dateStyle: 'long', timeZone: 'Asia/Tokyo' });

  function setDate(time, date) {
    time.dateTime = date;
    time.textContent = dateFormat.format(new Date(date));
  }

  function showCards(list, articles) {
    const card = list.firstElementChild;
    if (!card || !articles.length) return;

    const items = articles.map(article => {
      const entry = card.cloneNode(true);
      const link = entry.querySelector('a');
      const image = entry.querySelector('img');
      const summary = entry.querySelector('.p-postList__summary');
      link.href = article.url.href;
      entry.querySelector('.p-postList__title').textContent = article.title;
      setDate(entry.querySelector('time'), article.date);
      entry.querySelector('.p-postList__tags')?.remove();
      if (article.tags?.length) {
        const tags = document.createElement('span');
        tags.className = 'p-postList__tags';
        for (const name of article.tags) {
          const tag = document.createElement('span');
          tag.textContent = '#' + name;
          tags.append(tag);
        }
        entry.querySelector('time').after(tags);
      }

      if (article.image?.src) {
        image.src = new URL(`..${article.image.src}`, source).href;
        image.width = article.image.width;
        image.height = article.image.height;
      } else {
        image.remove();
        link.classList.add('p-postList__link--text');
      }

      if (article.summary) summary.textContent = article.summary;
      else summary.remove();

      return entry;
    });

    list.replaceChildren(...items);
  }

  function showArchive(articles) {
    const entries = articles.filter(article => article.url.pathname !== location.pathname);
    if (!entries.length) return;

    const items = entries.map(article => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      const time = document.createElement('time');
      link.href = article.url.href;
      link.textContent = article.title;
      setDate(time, article.date);
      item.append(link, time);
      return item;
    });

    archive.replaceChildren(...items);
  }

  if (source.protocol === 'file:') return;

  fetch(source)
    .then(response => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then(data => {
      const articles = data
        .map(article => ({ ...article, url: new URL(`..${article.link}`, source) }))
        .sort((a, b) => b.date.localeCompare(a.date));

      if (homeList) {
        const featured = homeList.querySelector('a').href;
        const first = articles.find(article => article.url.href === featured);
        const remaining = articles.filter(article => article !== first);
        const homeArticles = first ? [first, ...remaining.slice(0, 2)] : remaining.slice(0, 3);
        showCards(homeList, homeArticles);
      }

      if (newsIndex) showCards(newsIndex, articles);
      if (archive) showArchive(articles);
    })
    .catch(error => console.warn('ニュース記事一覧を取得できませんでした。', error));
})();
