// People who share a device. Each has their own grade and progress. One source for every app (shared/ui).
(function () {
  const LIST = 'people', OWN = /^(gl|ml|pl|cl|geo|gss)-/, PIN = /-family-me$/;
  const read = (s, k) => { try { return JSON.parse(s.getItem(k)); } catch (e) { return null; } };
  function make(store) {
    const list = () => read(store, LIST) || { cur: 'p1', all: [{ id: 'p1', name: 'Me' }] };
    const keys = () => Array.from({ length: store.length }, (_, i) => store.key(i)).filter(k => OWN.test(k));
    const take = () => Object.fromEntries(keys().map(k => [k, store.getItem(k)]));
    const put = o => { keys().forEach(k => store.removeItem(k)); for (const k in o) store.setItem(k, o[k]); };
    // the parent PIN belongs to the device, not to a person
    function withPin(next, was) {
      for (const k in was) if (PIN.test(k)) { let a = {}, b = {}; try { a = JSON.parse(was[k]) || {}; b = JSON.parse(next[k] || '{}') || {}; } catch (e) { } if (a.pin) b.pin = a.pin; else delete b.pin; next[k] = JSON.stringify(b); }
      return next;
    }
    function add(name) {
      const l = list(), id = 'p' + (Math.max(...l.all.map(p => +p.id.slice(1))) + 1);
      l.all.push({ id, name: String(name || '').trim().slice(0, 20) || 'Person ' + id.slice(1) });
      try { store.setItem(LIST, JSON.stringify(l)); return id; } catch (e) { return null; }
    }
    // swaps the stored keys; false and nothing changed when a save fails
    function use(id) {
      const l = list(); if (id === l.cur) return true; if (!l.all.some(p => p.id === id)) return false;
      const was = take(), next = withPin(read(store, 'who:' + id) || {}, was);
      try { store.setItem('who:' + l.cur, JSON.stringify(was)); } catch (e) { return false; }
      try { put(next); l.cur = id; store.setItem(LIST, JSON.stringify(l)); store.removeItem('who:' + id); return true; }
      catch (e) { try { put(was); store.removeItem('who:' + l.cur); } catch (x) { } return false; }
    }
    return { list, add, use };
  }
  let s = null; try { s = window.localStorage; } catch (e) { }
  window.PEOPLE = Object.assign({ make }, s ? make(s) : {});
})();
