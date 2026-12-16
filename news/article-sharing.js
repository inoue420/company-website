(() => {
  const articleUrl = document.querySelector('link[rel="canonical"]').href;
  const twitterShare = document.getElementById('share-twitter');
  const twitterUrl = new URL(twitterShare.href);
  twitterUrl.searchParams.set('text', document.querySelector('.c-articleTitle').textContent);
  twitterShare.href = twitterUrl.href;

  document.getElementById('bookmark-page').addEventListener('click', () => {
    alert('ブラウザのメニューからブックマークに追加できます。ショートカットは Ctrl+D（Macでは ⌘+D）です。');
  });

  const copyStatus = document.getElementById('copy-link-status');
  let copyStatusTimeout;
  document.getElementById('copy-link').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(articleUrl);
    } catch {
      window.prompt('記事のURLをコピーしてください。', articleUrl);
      return;
    }

    copyStatus.textContent = 'リンクをコピーしました';
    copyStatus.classList.add('show');
    clearTimeout(copyStatusTimeout);
    copyStatusTimeout = setTimeout(() => {
      copyStatus.classList.remove('show');
      copyStatus.textContent = '';
    }, 2300);
  });
})();
