const CACHE = 'elev50-v12';
const CORE = [
  "index.html",
  "audio.js",
  "manifest.json",
  "assets/bg_floor.webp",
  "assets/bg_quiet.webp",
  "assets/bg_evil.webp",
  "assets/lift.webp",
  "assets/npc_man.png",
  "assets/npc_man_cut.png",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "albatross.png",
  "altynka.png",
  "babkaSemki.png",
  "barista.png",
  "biker.png",
  "chef.png",
  "cleaner.png",
  "clerk.png",
  "cop.png",
  "courier.png",
  "crypto.png",
  "dedInsayd.png",
  "freeman.png",
  "gopnik.png",
  "granny.png",
  "guard.png",
  "hero.png",
  "hipster.png",
  "informatik.png",
  "kosmo.png",
  "lady.png",
  "mon_amogus.png",
  "mon_bear.png",
  "mon_bloodGolem.png",
  "mon_brownTree.png",
  "mon_chemTeacher.png",
  "mon_clown.png",
  "mon_luntik.png",
  "mon_masha.png",
  "mon_mossCloak.png",
  "mon_redSpider.png",
  "mon_redVine.png",
  "mon_rootback.png",
  "mon_shadow.png",
  "mon_snowman.png",
  "mon_suit.png",
  "mon_toothyNeighbor.png",
  "mon_tralalero.png",
  "mon_tutunSahur.png",
  "mon_vineStalker.png",
  "mon_wetCrawler.png",
  "mon_xmasDeer.png",
  "nurse.png",
  "pirate.png",
  "pizzaiolo.png",
  "plumber.png",
  "punk.png",
  "santa.png",
  "shaman.png",
  "sidorovich.png",
  "strymer.png",
  "student.png",
  "studentSleep.png",
  "tactic.png",
  "taxist.png",
  "trainer.png",
  "ushankaMan.png",
  "zhdun.png",
  "audio/amb/amb_breathing.wav",
  "audio/amb/amb_distant_thumps.wav",
  "audio/amb/amb_drone_dark.wav",
  "audio/amb/amb_hum_low.wav",
  "audio/amb/amb_static_radio.wav",
  "audio/amb/amb_water_drip.wav",
  "audio/amb/amb_whispers.wav",
  "audio/amb/amb_wind_cold.wav",
  "audio/amb/floor_amb_default.wav",
  "audio/amb/floor_amb_ice.wav",
  "audio/amb/floor_amb_rust.wav",
  "audio/amb/floor_amb_steel.wav",
  "audio/amb/floor_amb_toxic.wav",
  "audio/amb/floor_amb_violet.wav",
  "audio/sfx/mon_amogus_attack.wav",
  "audio/sfx/mon_amogus_death.wav",
  "audio/sfx/mon_amogus_idle.wav",
  "audio/sfx/mon_bear_attack.wav",
  "audio/sfx/mon_bear_death.wav",
  "audio/sfx/mon_bear_idle.wav",
  "audio/sfx/mon_bloodGolem_attack.wav",
  "audio/sfx/mon_bloodGolem_death.wav",
  "audio/sfx/mon_bloodGolem_idle.wav",
  "audio/sfx/mon_brownTree_attack.wav",
  "audio/sfx/mon_brownTree_death.wav",
  "audio/sfx/mon_brownTree_idle.wav",
  "audio/sfx/mon_chemTeacher_attack.wav",
  "audio/sfx/mon_chemTeacher_death.wav",
  "audio/sfx/mon_chemTeacher_idle.wav",
  "audio/sfx/mon_clown_attack.wav",
  "audio/sfx/mon_clown_death.wav",
  "audio/sfx/mon_clown_idle.wav",
  "audio/sfx/mon_luntik_attack.wav",
  "audio/sfx/mon_luntik_death.wav",
  "audio/sfx/mon_luntik_idle.wav",
  "audio/sfx/mon_masha_attack.wav",
  "audio/sfx/mon_masha_death.wav",
  "audio/sfx/mon_masha_idle.wav",
  "audio/sfx/mon_mossCloak_attack.wav",
  "audio/sfx/mon_mossCloak_death.wav",
  "audio/sfx/mon_mossCloak_idle.wav",
  "audio/sfx/mon_redSpider_attack.wav",
  "audio/sfx/mon_redSpider_death.wav",
  "audio/sfx/mon_redSpider_idle.wav",
  "audio/sfx/mon_redVine_attack.wav",
  "audio/sfx/mon_redVine_death.wav",
  "audio/sfx/mon_redVine_idle.wav",
  "audio/sfx/mon_rootback_attack.wav",
  "audio/sfx/mon_rootback_death.wav",
  "audio/sfx/mon_rootback_idle.wav",
  "audio/sfx/mon_shadow_attack.wav",
  "audio/sfx/mon_shadow_death.wav",
  "audio/sfx/mon_shadow_idle.wav",
  "audio/sfx/mon_snowman_attack.wav",
  "audio/sfx/mon_snowman_death.wav",
  "audio/sfx/mon_snowman_idle.wav",
  "audio/sfx/mon_suit_attack.wav",
  "audio/sfx/mon_suit_death.wav",
  "audio/sfx/mon_suit_idle.wav",
  "audio/sfx/mon_toothyNeighbor_attack.wav",
  "audio/sfx/mon_toothyNeighbor_death.wav",
  "audio/sfx/mon_toothyNeighbor_idle.wav",
  "audio/sfx/mon_tralalero_attack.wav",
  "audio/sfx/mon_tralalero_death.wav",
  "audio/sfx/mon_tralalero_idle.wav",
  "audio/sfx/mon_tutunSahur_attack.wav",
  "audio/sfx/mon_tutunSahur_death.wav",
  "audio/sfx/mon_tutunSahur_idle.wav",
  "audio/sfx/mon_vineStalker_attack.wav",
  "audio/sfx/mon_vineStalker_death.wav",
  "audio/sfx/mon_vineStalker_idle.wav",
  "audio/sfx/mon_wetCrawler_attack.wav",
  "audio/sfx/mon_wetCrawler_death.wav",
  "audio/sfx/mon_wetCrawler_idle.wav",
  "audio/sfx/mon_xmasDeer_attack.wav",
  "audio/sfx/mon_xmasDeer_death.wav",
  "audio/sfx/mon_xmasDeer_idle.wav",
  "floors/floor_ice.jpg",
  "floors/floor_poster_ever.png",
  "floors/floor_rust.jpg",
  "floors/floor_steel.jpg",
  "floors/floor_toxic.jpg",
  "floors/floor_violet.jpg"
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE).then(c => Promise.all(
      CORE.map(u => c.add(u).catch(() => null))
    ))
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE).map(k => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

function isFresh(req){
  const u = new URL(req.url);
  return u.pathname.endsWith('/') || /\.html$/.test(u.pathname) ||
         u.pathname.endsWith('/sw.js') || u.pathname.endsWith('/manifest.json');
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (isFresh(req)) {
    // network-first: свежий index.html / manifest / sw.js, кэш — запасной
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
        return res;
      }).catch(() => caches.match(req).then(hit => hit || caches.match('./index.html')))
    );
    return;
  }

  // cache-first для картинок, звуков, скриптов
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
