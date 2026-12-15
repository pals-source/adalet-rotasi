// YouTube oynatma listesinin RSS akışını okuyup JSON döndürür. API anahtarı gerekmez.
const PLAYLIST = process.env.YT_PLAYLIST_ID || 'PLUghcWdSnn0M';
const dec = (s = '') => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&apos;/g, "'").replace(/&amp;/g, '&');
const pick = (xml, tag) => { const m = xml.match(new RegExp('<' + tag + '[^>]*>([\\s\\S]*?)</' + tag + '>')); return m ? dec(m[1]).trim() : ''; };
module.exports = async (req, res) => {
  try {
    const r = await fetch('https://www.youtube.com/feeds/videos.xml?playlist_id=' + encodeURIComponent(PLAYLIST), { headers: { 'User-Agent': 'Mozilla/5.0 adalet-rotasi' } });
    if (!r.ok) throw new Error('youtube ' + r.status);
    const xml = await r.text();
    const head = xml.split('<entry>')[0];
    const videos = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(m => {
      const e = m[1];
      return { id: pick(e, 'yt:videoId'), title: pick(e, 'title'), published: pick(e, 'published'), channel: pick(e, 'name'), description: pick(e, 'media:description') };
    }).filter(v => /^[\w-]{6,20}$/.test(v.id));
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    res.status(200).json({ playlistId: PLAYLIST, title: pick(head, 'title'), channel: pick(head, 'name'), fetchedAt: new Date().toISOString(), videos });
  } catch (err) {
    res.setHeader('Cache-Control', 's-maxage=300');
    res.status(502).json({ error: 'playlist_unavailable', playlistId: PLAYLIST });
  }
};
