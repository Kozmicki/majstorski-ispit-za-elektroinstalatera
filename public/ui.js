export function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function createLessonImage(image) {
  const figure = element('figure', 'example-figure');
  const img = element('img', 'example-image');
  img.alt = image.alt;
  img.loading = 'lazy';
  img.decoding = 'async';
  const caption = element('figcaption');
  caption.append(element('p', 'image-description', image.caption));
  const credit = element('p', 'image-credit', `${image.author} · `);
  const links = [[image.sourceUrl, image.sourceName ?? 'Wikimedia Commons']];
  if (image.licenseUrl && image.license) links.push([image.licenseUrl, image.license]);
  for (const [href, text] of links) {
    const link = element('a', '', text);
    link.href = href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', `${text} (nova kartica)`);
    credit.append(link, document.createTextNode(' · '));
  }
  credit.append(document.createTextNode(image.changes));
  caption.append(credit);
  const failure = element('p', 'image-error', 'Sliku nije moguće učitati. Opis i poveznica na izvor dostupni su ispod.');
  failure.setAttribute('role', 'status');
  failure.hidden = true;
  img.addEventListener('error', () => {
    img.hidden = true;
    failure.hidden = false;
  });
  img.src = image.src;
  figure.append(img, failure, caption);
  return figure;
}
