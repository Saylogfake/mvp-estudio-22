(function () {
  if (!window.STUDIO_DATA) return;

  var raw;
  try { raw = localStorage.getItem("studio22_db_v1"); } catch (e) { return; }
  if (!raw) return;

  var db;
  try { db = JSON.parse(raw); } catch (e) { return; }

  function applyList(target, incoming, keep) {
    var list = incoming || [];
    target.splice(0, target.length);
    list.forEach(function (item) {
      if (!keep || keep(item)) target.push(item);
    });
  }

  applyList(window.STUDIO_DATA.designs, db.designs, function (d) { return d.status !== "draft"; });

  applyList(window.STUDIO_DATA.categories, (db.categories || []).map(function (c) {
    return { slug: c.slug, label: c.label, order: c.order };
  }));

  applyList(window.STUDIO_DATA.faqs, db.faqs);

  applyList(window.STUDIO_DATA.promotions, db.promotions, function (p) { return p.active !== false; });

  if (window.STUDIO_DATA.featuredSelection) {
    window.STUDIO_DATA.featuredSelection = window.STUDIO_DATA.featuredSelection.filter(function (id) {
      return window.STUDIO_DATA.designs.some(function (d) { return d.id === id; });
    });
  }

  window.STUDIO_DATA.__synced = db.revision;
})();
