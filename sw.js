const CACHE = 'elev50-v11';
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
  "sprites/albatross.png",
  "sprites/altynka.png",
  "sprites/babkaSemki.png",
  "sprites/barista.png",
  "sprites/biker.png",
  "sprites/chef.png",
  "sprites/cleaner.png",
  "sprites/clerk.png",
  "sprites/cop.png",
  "sprites/courier.png",
  "sprites/crypto.png",
  "sprites/dedInsayd.png",
  "sprites/freeman.png",
  "sprites/gopnik.png",
  "sprites/granny.png",
  "sprites/guard.png",
  "sprites/hero.png",
  "sprites/hipster.png",
  "sprites/informatik.png",
  "sprites/kosmo.png",
  "sprites/lady.png",
  "sprites/mon_amogus.png",
  "sprites/mon_bear.png",
  "sprites/mon_bloodGolem.png",
  "sprites/mon_brownTree.png",
  "sprites/mon_chemTeacher.png",
  "sprites/mon_clown.png",
  "sprites/mon_luntik.png",
  "sprites/mon_masha.png",
  "sprites/mon_mossCloak.png",
  "sprites/mon_redSpider.png",
  "sprites/mon_redVine.png",
  "sprites/mon_rootback.png",
  "sprites/mon_shadow.png",
  "sprites/mon_snowman.png",
  "sprites/mon_suit.png",
  "sprites/mon_toothyNeighbor.png",
  "sprites/mon_tralalero.png",
  "sprites/mon_tutunSahur.png",
  "sprites/mon_vineStalker.png",
  "sprites/mon_wetCrawler.png",
  "sprites/mon_xmasDeer.png",
  "sprites/nurse.png",
  "sprites/pirate.png",
  "sprites/pizzaiolo.png",
  "sprites/plumber.png",
  "sprites/punk.png",
  "sprites/santa.png",
  "sprites/shaman.png",
  "sprites/sidorovich.png",
  "sprites/strymer.png",
  "sprites/student.png",
  "sprites/studentSleep.png",
  "sprites/tactic.png",
  "sprites/taxist.png",
  "sprites/trainer.png",
  "sprites/ushankaMan.png",
  "sprites/zhdun.png",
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
