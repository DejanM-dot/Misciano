document.addEventListener('DOMContentLoaded', function () {
  const container = document.querySelector('.article-template__container');
  const content = document.querySelector('.article-template__content');

  const headings = content?.querySelectorAll('h2, h3');
  if (!headings || headings.length === 0) return;

  const toc = document.createElement('nav');
  toc.className = 'article-template__toc';
  toc.innerHTML = `
    <h2>Table of Content</h2>
    <ul style="list-style:none; padding-left:0;"></ul>
  `;

  const ul = toc.querySelector('ul');
  const tocLinks = [];

  let currentH2Li = null;

  headings.forEach((heading, index) => {
    const tag = heading.tagName.toLowerCase();
    const text = heading.textContent.trim();
    const slug = text
        .toLowerCase()
        .replace(/[^\w]+/g, '-')
        .replace(/(^-|-$)/g, '') + '-' + index;

    heading.id = slug;

    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = `#${slug}`;
    a.textContent = text;
    li.appendChild(a);

    tocLinks.push({ link: a, heading });

    if (tag === 'h2') {
      currentH2Li = li;
      ul.appendChild(li);
    } else if (tag === 'h3' && currentH2Li) {
      let subUl = currentH2Li.querySelector('ul');
      if (!subUl) {
        subUl = document.createElement('ul');
        subUl.style.listStyle = 'none';
        subUl.style.paddingLeft = '1rem';
        currentH2Li.appendChild(subUl);
      }
      subUl.appendChild(li);
    }
  });

  container.insertBefore(toc, container.firstChild);

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 120;

    let activeFound = false;

    for (let i = tocLinks.length - 1; i >= 0; i--) {
      const { link, heading } = tocLinks[i];
      const rect = heading.getBoundingClientRect();
      const offsetTop = window.scrollY + rect.top;

      if (scrollPos >= offsetTop - 32) {
        tocLinks.forEach(({ link }) => link.classList.remove('active'));
        link.classList.add('active');
        activeFound = true;
        break;
      }
    }

    if (!activeFound) {
      tocLinks.forEach(({ link }) => link.classList.remove('active'));
    }
  });
});
