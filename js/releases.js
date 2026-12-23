(function () {
(function () {
window.RML = window.RML || {};
/* GitHub API: latest rml / rmlib release info (hardcoded defaults stay if fetch fails) */
const releaseState = { rml: null, rmlib: null };
function shortVersion(tag) { return (tag || "").split("-")[0]; }
function formatReleaseDate(iso) {
  try {
    return new Date(iso).toLocaleDateString(document.documentElement.lang === "uk" ? "uk-UA" : document.documentElement.lang === "ru" ? "ru-RU" : "en-US", { day: "numeric", month: "short", year: "numeric" });
  } catch (e) { return ""; }
}
function formatSize(bytes) {
  if (!bytes && bytes !== 0) return "";
  return bytes >= 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}
function applyAssetLink(linkId, sizeId, asset) {
  if (!asset) return;
  const link = document.querySelector(linkId);
  if (link) link.href = asset.browser_download_url;
  const size = document.querySelector(sizeId);
  if (size) size.textContent = `· ${formatSize(asset.size)}`;
}
function renderReleaseMetas() {
  const rml = releaseState.rml;
  if (rml) {
    const version = document.querySelector("#rml-version");
    if (version) version.textContent = shortVersion(rml.tag_name);
    const heroVersion = document.querySelector("#release-version");
    if (heroVersion) heroVersion.textContent = shortVersion(rml.tag_name);
    const meta = document.querySelector("#rml-release-meta");
    if (meta) meta.textContent = `${rml.name} · ${formatReleaseDate(rml.published_at)}`;
    const btn = document.querySelector("#rml-download-btn");
    if (btn) btn.href = rml.html_url;
    const byName = (name) => (rml.assets || []).find((a) => a.name === name);
    applyAssetLink("#dl-rml-linux", "#dl-rml-linux-size", byName("rml"));
    applyAssetLink("#dl-rml-windows", "#dl-rml-windows-size", byName("rml.exe"));
  }
  const rmlib = releaseState.rmlib;
  if (rmlib) {
    const version = document.querySelector("#rmlib-version");
    if (version) version.textContent = shortVersion(rmlib.tag_name);
    const meta = document.querySelector("#rmlib-release-meta");
    if (meta) meta.textContent = `${rmlib.name} · ${formatReleaseDate(rmlib.published_at)}`;
    const btn = document.querySelector("#rmlib-download-btn");
    if (btn) btn.href = rmlib.html_url;
    const byName = (name) => (rmlib.assets || []).find((a) => a.name === name);
    applyAssetLink("#dl-rmlib-so", "#dl-rmlib-so-size", byName("librmlib.so"));
    applyAssetLink("#dl-rmlib-h", "#dl-rmlib-h-size", byName("rmlib.h"));
  }
}

/* GitHub API: repo stats (stars / forks / updated), rendered under each card meta */
const repoState = { rml: null, rmlib: null };
function renderRepoStats() {
  const rml = repoState.rml;
  if (rml) {
    const el = document.querySelector("#rml-repo-stats");
    if (el) el.textContent = `★ ${rml.stargazers_count} · ⑂ ${rml.forks_count} · ${formatReleaseDate(rml.updated_at)}`;
  }
  const rmlib = repoState.rmlib;
  if (rmlib) {
    const el = document.querySelector("#rmlib-repo-stats");
    if (el) el.textContent = `★ ${rmlib.stargazers_count} · ⑂ ${rmlib.forks_count} · ${formatReleaseDate(rmlib.updated_at)}`;
  }
}


async function loadLatestRelease(repo, key) {
  try {
    const resp = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers: { "Accept": "application/vnd.github+json" }
    });
    if (!resp.ok) return;
    releaseState[key] = await resp.json();
    renderReleaseMetas();
  } catch (e) { /* offline / rate-limited: hardcoded defaults stay */ }
}
async function loadRepoStats(repo, key) {
  try {
    const resp = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: { "Accept": "application/vnd.github+json" }
    });
    if (!resp.ok) return;
    repoState[key] = await resp.json();
    renderRepoStats();
  } catch (e) { /* offline / rate-limited: hardcoded defaults stay */ }
}
window.RML.renderReleaseMetas = renderReleaseMetas;
window.RML.renderRepoStats = renderRepoStats;
window.RML.loadReleaseData = () => {
  loadLatestRelease("musdev13/rml", "rml");
  loadLatestRelease("musdev13/rmlib", "rmlib");
  loadRepoStats("musdev13/rml", "rml");
  loadRepoStats("musdev13/rmlib", "rmlib");
};

})();

})();
