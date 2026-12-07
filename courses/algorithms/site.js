const stageButton = document.querySelector('#next-stage');
if (stageButton) {
  const stages = [
    { name: '输入序列', values: [3, 8, 1, 6, 0], note: '读到 0 就停。倒过来，该先输出谁？', button: '走一步' },
    { name: '存入 vector', values: [3, 8, 1, 6], note: '遇到 0，停止读入。容器里留下四个数。', button: '逆序输出' },
    { name: '逆序输出', values: [6, 1, 8, 3], note: '从最后一格往前读，第一个输出的是 6。', button: '再试一次' }
  ];
  let step = 0;
  stageButton.hidden = false;
  stageButton.addEventListener('click', () => {
    step = (step + 1) % stages.length;
    const stage = stages[step];
    document.querySelector('#stage-label').textContent = stage.name;
    document.querySelector('#stage-note').textContent = stage.note;
    const entries = stage.values.map(value => {
      const cell = document.createElement('span');
      cell.textContent = String(value);
      if (!value) cell.className = 'stop';
      return cell;
    });
    document.querySelector('#seq').replaceChildren(...entries);
    stageButton.firstChild.textContent = stage.button + ' ';
    document.querySelector('#fish-art').classList.toggle('reverse',step === 2);
  });
}
const filters = document.querySelector('.filters');
if (filters) {
  const problems = [...document.querySelectorAll('.problem')];
  filters.hidden = false;
  filters.addEventListener('click', (event) => {
    const choice = event.target.closest('[data-filter]');
    if (!choice) return;
    filters.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed',String(button === choice)));
    problems.forEach(problem => {
      problem.hidden = choice.dataset.filter !== 'all' && problem.dataset.group !== choice.dataset.filter;
    });
    document.querySelector('.result-count').textContent = '共 ' + problems.filter(problem => !problem.hidden).length + ' 题';
  });
  const openLinkedProblem = () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target && target.classList.contains('problem')) {
      if (target.hidden) filters.querySelector('[data-filter=all]').click();
      target.open = true;
      target.scrollIntoView();
    }
  };
  openLinkedProblem();
  window.addEventListener('hashchange', openLinkedProblem);
}
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('arrive');
      observer.unobserve(entry.target);
    }
  }, {threshold:0.08});
  document.querySelectorAll('.plate,.section-head,.sticky,.curriculum li,.faq details').forEach(item => observer.observe(item));
}