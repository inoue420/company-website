(() => {
  const demo = document.querySelector('.macro-demo');
  if (!demo) return;
  const field = key => demo.querySelector('[data-' + key + ']');
  const job = field('job'), minutes = field('time');
  const status = (message, stale = true) => {
    field('status').textContent = 'J2　' + message + (stale ? '（提出不可）' : '');
    demo.classList.toggle('stale', stale);
  };
  const run = () => {
    const inspection = job.value === '検査';
    if (!inspection && !minutes.value) {
      status('未更新　明細07の分数が空欄です');
      return;
    }
    field('last').textContent = '第2班 ／ P02 ／ ' + job.value;
    field('total').textContent = 'H2　' + (inspection ? 30 + 120 : Number(minutes.value)) + '分';
    field('ids').textContent = 'I2　明細 ' + (inspection ? '05・08' : '07');
    status('更新済み', false);
  };
  job.addEventListener('change', () => status('条件変更・再集計が必要'));
  minutes.addEventListener('change', () => status('明細変更・再集計が必要'));
  field('run').addEventListener('click', run);
  field('reset').addEventListener('click', () => {
    job.selectedIndex = minutes.selectedIndex = 0;
    run();
  });
  job.selectedIndex = minutes.selectedIndex = 0;
  run();
})();
