const viewer = document.querySelector<HTMLDialogElement>('.credits-viewer');

if (viewer && typeof viewer.showModal === 'function') {
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.credits-portraits a'));
  const image = viewer.querySelector('img')!;
  const name = viewer.querySelector('#credit-name')!;
  const count = viewer.querySelector('.credit-count')!;
  const [previous, next] = viewer.querySelectorAll<HTMLButtonElement>('.credit-arrows button');
  let current = 0;

  function show(index: number) {
    current = (index + links.length) % links.length;
    const link = links[current];
    image.src = link.href;
    name.textContent = link.querySelector('span')!.textContent;
    count.textContent = String(current + 1).padStart(2, '0') + ' / ' + links.length;
  }

  links.forEach((link, index) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(index);
      viewer.showModal();
    });
  });

  previous.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  viewer.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (event.key === 'ArrowRight') show(current + 1);
    if (event.key === 'ArrowLeft') show(current - 1);
  });
  viewer.querySelector('.credit-close')!.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}

export {};
