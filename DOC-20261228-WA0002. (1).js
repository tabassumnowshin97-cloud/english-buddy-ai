function visibleHomeBtn() {
  return [...document.querySelectorAll('button, a, [onclick]')]
    .find(el => el.textContent.trim() === '← Home' && el.offsetParent !== null);
}

document.addEventListener('click', () => {
  setTimeout(() => {
    const inside = !!visibleHomeBtn();
    const saved = !!(history.state && history.state.inside);
    if (inside && !saved) history.pushState({ inside: true }, '');
    else if (!inside && saved) history.back();
  }, 0);
}, true);

window.addEventListener('popstate', () => {
  const btn = visibleHomeBtn();
  if (btn) btn.click();
});
