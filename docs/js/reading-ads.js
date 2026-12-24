// Não carregue scripts publicitários na sessão de um aluno conectado.
(function () {
  try {
    if (
      localStorage.getItem("nc-test-auth") ||
      localStorage.getItem("nc-test-active")
    ) return;
  } catch {
    return;
  }
  const ad = document.createElement("script");
  ad.async = true;
  ad.crossOrigin = "anonymous";
  ad.src =
    "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5165360207303935";
  document.head.appendChild(ad);
})();
