(function () {
  let moduleOpen = false;

  const oldOpenModule = window.openModule;
  const oldGoHome = window.goHome;

  window.openModule = function (id) {
    if (!moduleOpen) {
      history.pushState({ englishBuddy: true }, '', location.href);
      moduleOpen = true;
    }
    oldOpenModule(id);
  };

  window.goHome = function () {
    if (moduleOpen) history.back();
    else oldGoHome();
  };

  window.addEventListener('popstate', function () {
    if (moduleOpen) {
      moduleOpen = false;
      oldGoHome();
    }
  });
})();
