// Ohjaa vanhan sivun uuteen osoitteeseen; polun parametrit ja #-osa säilyvät. ?vanha jättää ohjauksen väliin.
// Käyttö <head>-osan alussa: <script src="../ohjaus.js" data-uusi="https://pilke.dev/mgrs/" data-avaimet="avain1 avain2"></script>
// Selaimen muisti on osoitekohtainen, joten data-avaimet-tiedot viedään mukana #-osassa (ei lähde palvelimelle).
// Vastaanotto: pilkedev-repon siirto.js ja ruutu-repon index.html (importMoved).
(function () {
  if (/[?&]vanha(=|&|$)/.test(location.search)) return;
  var cfg = document.currentScript.dataset, data = {}, hash = location.hash;
  try {
    (cfg.avaimet || '').split(' ').filter(Boolean).forEach(function (k) {
      var v = localStorage.getItem(k);
      if (v !== null) data[k] = v;
    });
    if (Object.keys(data).length) {
      var bytes = new TextEncoder().encode(JSON.stringify({ v: 1, data: data, hash: hash })), bin = '';
      for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      hash = '#siirto=' + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      if (hash.length > 1000000) throw new Error('liikaa tietoa osoitteeseen / too much data for a link'); // Firefoxin osoiteraja 1 Mt
    }
  } catch (e) {
    alert('Tallennettujen tietojen siirto epäonnistui: ' + e.message + '. Vie tiedot tiedostoon tältä sivulta ja jatka osoitteessa ' + cfg.uusi +
      '\n\nMoving your saved data failed. Export it from this page and continue at ' + cfg.uusi);
    return;
  }
  location.replace(cfg.uusi + location.search + hash);
})();
