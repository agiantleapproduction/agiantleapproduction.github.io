(() => {
  const WORLDS = [
    { id: 'space', name: 'Space', ride: 'starship', rides: 'Corsair · Nightfall · Hornet · Raven',
      line: 'Your car becomes a starship. Roads become glowing lanes and buildings become orbital stations.',
      bg: 'linear-gradient(160deg,#0c0826 0%,#1d1466 55%,#3a22a0 100%)' },
    { id: 'sky', name: 'Sky', ride: 'duster', rides: 'Crop Duster · Private Jet · Fighter Jet',
      line: 'Glide a plane over a world of clouds, following every real turn below.',
      bg: 'linear-gradient(160deg,#2f8ff0 0%,#62b6ff 55%,#a9dcff 100%)' },
    { id: 'arcade', name: 'Storybook Town', ride: 'bike', rides: 'Bike · Skateboard · Scooter',
      line: 'A bright storybook town. Ride a bike, a skateboard or a scooter and collect gold coins along the way.',
      bg: 'linear-gradient(160deg,#ff9f43 0%,#ffbe4d 50%,#ffd86b 100%)' },
    { id: 'christmas', name: 'Christmas', ride: 'sleigh', rides: "Santa's Sleigh · Elf Sled",
      line: 'Gingerbread houses and candy-cane roads, with Santa and his reindeer out front.',
      bg: 'linear-gradient(160deg,#b8213c 0%,#d9374f 45%,#1f7a55 100%)' },
    { id: 'boutique', name: 'Boutique Street', ride: 'convertible', rides: 'Pink Convertible · Pink Scooter',
      line: 'Pastel shop fronts all the way to your destination, top down.',
      bg: 'linear-gradient(160deg,#ff7fb2 0%,#ffa5c8 55%,#ffd0a8 100%)' },
    { id: 'kingdom', name: 'Princess Kingdom', ride: 'unicorn', rides: 'Unicorn · Royal Carriage',
      line: 'Castles on every corner and a unicorn to ride you home.',
      bg: 'linear-gradient(160deg,#a56cf5 0%,#d08ef0 50%,#ffb3dc 100%)' },
    { id: 'jungle', name: 'Dinosaur Jungle', ride: 'dino', rides: 'Brontosaurus · Gorgon · Safari Jeep',
      line: 'Ride a long-neck dinosaur down Main Street. Watch out for the Gorgosaurus.',
      bg: 'linear-gradient(160deg,#1f9a55 0%,#4cc36b 55%,#c9dd5e 100%)' },
    { id: 'western', name: 'Wild West', ride: 'horse', rides: 'Horse · Stagecoach',
      line: 'Saddle up. Dusty roads, saloons and a stagecoach for the long haul.',
      bg: 'linear-gradient(160deg,#c2552b 0%,#e8823c 55%,#f6be6a 100%)' },
    { id: 'underwater', name: 'Underwater', ride: 'submarine', rides: 'Submarine · Sea Turtle',
      line: 'Coral homes and kelp-lined streets, cruised by submarine or sea turtle.',
      bg: 'linear-gradient(160deg,#0a3f86 0%,#0f6fb3 55%,#22b6c9 100%)' },
    { id: 'pirate', name: 'Pirate Islands', ride: 'pirateship', rides: 'Pirate Ship · Pirate Raft',
      line: 'Roads turn into rivers. Sail them on a pirate ship, or a raft if you are feeling brave.',
      bg: 'linear-gradient(160deg,#1074c4 0%,#1b9ae0 55%,#5fd3ee 100%)' },
  ];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (id) => document.getElementById(id);

  // spiked stars in the night skies
  document.querySelectorAll('.sky').forEach((sky, k) => {
    let seed = 7 + k * 13;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const n = innerWidth < 700 ? 36 : 70;
    for (let i = 0; i < n; i++) {
      const s = document.createElement('i');
      const big = rnd() < 0.14;
      s.className = 'star' + (big ? '' : ' dot');
      s.style.cssText = `left:${rnd() * 100}%;top:${rnd() * 70}%;--s:${big ? 10 + rnd() * 12 : 1.5 + rnd() * 2.5}px;` +
        `--o:${0.45 + rnd() * 0.55};--d:${3 + rnd() * 5}s;--dl:${-rnd() * 6}s`;
      sky.appendChild(s);
    }
  });

  // preload screenshots and rides
  WORLDS.forEach((w) => { new Image().src = `img/${w.id}.webp`; if (w.ride) new Image().src = `img/v-${w.ride}.webp`; });

  function swapScreen(screen, w, alt) {
    const old = screen.querySelector('img.on');
    const img = document.createElement('img');
    img.src = `img/${w.id}.webp`;
    img.alt = alt ? `Magic Maps in the ${w.name} world, driving on real streets` : '';
    screen.appendChild(img);
    requestAnimationFrame(() => requestAnimationFrame(() => img.classList.add('on')));
    if (old) { old.classList.remove('on'); setTimeout(() => old.remove(), 800); }
  }
  function swapRide(el, w) {
    el.classList.add('out');
    setTimeout(() => {
      if (!w.ride) return;
      el.src = `img/v-${w.ride}.webp`;
      el.onload = () => el.classList.remove('out');
    }, 300);
  }

  // hero: cycles the worlds on its own
  const heroScreen = $('heroScreen'), heroRide = $('heroRide'), heroTag = $('heroTag');
  let hi = 0;
  if (!reduce) setInterval(() => {
    if (document.hidden) return;
    hi = (hi + 1) % WORLDS.length;
    const w = WORLDS[hi];
    swapScreen(heroScreen, w, false);
    swapRide(heroRide, w);
    heroTag.style.opacity = 0;
    setTimeout(() => { heroTag.textContent = w.name; heroTag.style.opacity = 1; }, 300);
  }, 3200);

  // worlds explorer
  const tabs = $('tabs'), bg = $('worldBg'), copy = $('worldCopy');
  const layers = WORLDS.map((w, i) => {
    const l = document.createElement('i'); l.style.background = w.bg; if (i === 0) l.className = 'on'; bg.appendChild(l); return l;
  });
  const buttons = WORLDS.map((w, i) => {
    const b = document.createElement('button');
    b.className = 'tab'; b.type = 'button'; b.role = 'tab'; b.textContent = w.name;
    b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    b.setAttribute('aria-controls', 'worldCopy');
    b.addEventListener('click', () => { pick(i); stopAuto(); });
    tabs.appendChild(b); return b;
  });
  let cur = 0;
  function pick(i) {
    if (i === cur) return;
    const w = WORLDS[i];
    layers[cur].classList.remove('on'); layers[i].classList.add('on');
    buttons[cur].setAttribute('aria-selected', 'false'); buttons[i].setAttribute('aria-selected', 'true');
    if (innerWidth < 880) buttons[i].scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
    swapScreen($('worldScreen'), w, true);
    swapRide($('worldRide'), w);
    copy.classList.add('swap');
    setTimeout(() => {
      $('worldNum').textContent = `${String(i + 1).padStart(2, '0')} / ${WORLDS.length}`;
      $('worldName').textContent = w.name; $('worldLine').textContent = w.line; $('worldRides').textContent = w.rides;
      copy.classList.remove('swap');
    }, 250);
    cur = i;
  }
  tabs.addEventListener('keydown', (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    const n = (cur + d + WORLDS.length) % WORLDS.length; pick(n); buttons[n].focus(); stopAuto();
  });
  // auto-advance while the section is on screen, until the visitor picks one
  let auto = null, seen = false;
  function stopAuto() { clearInterval(auto); auto = null; seen = true; }
  if (!reduce && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => {
      if (seen) return;
      if (e.isIntersecting && !auto) auto = setInterval(() => pick((cur + 1) % WORLDS.length), 3600);
      else if (!e.isIntersecting) { clearInterval(auto); auto = null; }
    }, { threshold: 0.45 }).observe($('worlds'));
  }

  // nav gets solid after the hero
  const nav = document.querySelector('.nav');
  addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > 300), { passive: true });

  // reveal on scroll
  if (!reduce && 'IntersectionObserver' in window) {
    const els = document.querySelectorAll('.sec-head, .what .wrap, .features li, .cp-copy, .cp-stack, .fam-art, .fam-copy, .faq details, .final-inner, .world-view');
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach((el, i) => { el.classList.add('reveal'); el.style.transitionDelay = (el.matches('.features li') ? (i % 4) * 70 : 0) + 'ms'; io.observe(el); });
  }
})();
