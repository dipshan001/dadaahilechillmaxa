document.addEventListener('DOMContentLoaded', () => {
  /* ---------------- STATE ---------------- */
  const state = {
    theme: localStorage.getItem('vantage_theme') || 'dark',
    offline: false,
    activeView: 'home',
    exploreCat: 'All',
    activeReelIdx: 0,
    reelsMuted: true,
    activeChatId: 'c1',
    studioType: 'post',
    studioGrad: 'linear-gradient(135deg,#1d4ed8,#0f172a)',
    studioImg: null,
    storyIdx: 0,
    storyTimer: null,
    profile: {
      name: 'Aarav Verma',
      role: 'Managing Partner · Vantage Capital',
      bio: 'Building resilient fintech & AI infrastructure across emerging markets. Always offline-ready.'
    },
    stories: [
      { id: 's1', author: 'Elena Vance', initials: 'EV', time: '1h ago', bg: 'linear-gradient(135deg,#2563eb,#1e1b4b)', text: 'Keynote rehearsals in Zurich — AI compute sovereignty is the #1 theme.', seen: false },
      { id: 's2', author: 'Marcus Thorne', initials: 'MT', time: '3h ago', bg: 'linear-gradient(135deg,#059669,#022c22)', text: 'Q4 APAC cross-border payment volume up 64% YoY.', seen: false },
      { id: 's3', author: 'Dr. Priya Nair', initials: 'PN', time: '5h ago', bg: 'linear-gradient(135deg,#7c3aed,#2e1065)', text: 'Published our new whitepaper on edge inference models.', seen: false },
      { id: 's4', author: 'David Chen', initials: 'DC', time: '7h ago', bg: 'linear-gradient(135deg,#db2777,#500724)', text: 'Touchdown in Tokyo. Testing offline mode on the Shinkansen!', seen: false }
    ],
    posts: [
      {
        id: 'p1',
        author: 'Elena Vance',
        role: 'VP of Infrastructure · CloudScale',
        initials: 'EV',
        color: '#2563eb',
        time: '2h ago',
        tag: 'AI & Compute',
        title: 'Why Edge Inference Will Outpace Centralized Cloud by 2028',
        body: 'Latency-sensitive enterprise workflows are moving directly onto local silicon. Teams designing offline-first architectures today are capturing massive enterprise retention.',
        mediaBg: 'linear-gradient(135deg,#1d4ed8,#0f172a)',
        mediaText: 'EDGE COMPUTE · 4.2ms LATENCY',
        mediaImg: null,
        likes: 248,
        liked: false,
        saved: true,
        comments: [
          { user: 'Marcus Thorne', text: 'Completely agree — local caching saved our field ops last quarter.' }
        ]
      },
      {
        id: 'p2',
        author: 'Marcus Thorne',
        role: 'Macro Strategist · Meridian',
        initials: 'MT',
        color: '#059669',
        time: '5h ago',
        tag: 'Markets',
        title: 'Treasury Yields & Sovereign Tech Allocations in Q4',
        body: 'Institutional capital continues rotating into cash-flow-positive AI enablers and industrial automation leaders across Asia-Pacific.',
        mediaBg: 'linear-gradient(135deg,#059669,#064e3b)',
        mediaText: 'APAC TECH CAPEX +38%',
        mediaImg: null,
        likes: 184,
        liked: false,
        saved: false,
        comments: []
      }
    ],
    reels: [
      {
        id: 'r1',
        author: '@elenavance',
        title: '60s Breakdown: Designing Zero-Latency Offline Apps',
        views: '1.4M',
        cat: 'Tech',
        likes: 9420,
        liked: false,
        palette: ['#1d4ed8', '#38bdf8', '#020617'],
        comments: [
          { user: 'David Chen', text: 'The local-first outbox sync pattern is pure gold.' },
          { user: 'Priya Nair', text: 'Sharing this with our mobile engineering leads.' }
        ]
      },
      {
        id: 'r2',
        author: '@marcusthorne',
        title: 'Inside Singapore’s New FinTech Liquidity Corridor',
        views: '860K',
        cat: 'Markets',
        likes: 6150,
        liked: false,
        palette: ['#059669', '#34d399', '#022c22'],
        comments: [
          { user: 'Elena Vance', text: 'Settlement times dropping from T+2 to T+0 changes everything.' }
        ]
      },
      {
        id: 'r3',
        author: '@priyanair.ai',
        title: 'How Small Language Models Run Locally on Phones',
        views: '2.1M',
        cat: 'AI',
        likes: 14800,
        liked: false,
        palette: ['#7c3aed', '#c084fc', '#1e1b4b'],
        comments: [
          { user: 'Aarav Verma', text: 'Quantization breakthroughs in 2026 made this seamless.' }
        ]
      }
    ],
    news: [
      { id: 'n1', cat: 'MARKETS', title: 'Sovereign Wealth Funds Double Direct AI Infrastructure Stakes', time: '2h ago · 14.2K readers', color: '#2563eb', content: 'Sovereign allocators across the Middle East and Asia have committed over $110B toward dedicated power-and-compute campuses, signaling a multi-decade shift in institutional portfolio construction.' },
      { id: 'n2', cat: 'FINTECH', title: 'Instant Cross-Border B2B Settlement Rails Launch Across 18 Hubs', time: '4h ago · 8.9K readers', color: '#059669', content: 'A consortium of commercial banks unveiled real-time multi-currency clearing rails, cutting corporate treasury FX friction by up to 65 basis points.' },
      { id: 'n3', cat: 'LEADERSHIP', title: 'Why Top Product Teams Are Adopting Offline-First Architecture', time: '6h ago · 11.4K readers', color: '#7c3aed', content: 'Executives traveling globally demand uninterrupted access to messaging, briefings, and workflows regardless of flight Wi-Fi or cellular dead zones.' }
    ],
    chats: [
      {
        id: 'c1',
        name: 'Elena Vance',
        role: 'VP Infrastructure',
        initials: 'EV',
        color: '#2563eb',
        unread: 2,
        messages: [
          { sender: 'them', text: 'Hey Aarav, did you get a chance to review the Series B memo?', status: '10:14 AM' },
          { sender: 'them', text: 'Let me know before our 4 PM partner call.', status: '10:15 AM' }
        ]
      },
      {
        id: 'c2',
        name: 'Deal Room · APAC',
        role: '6 Members',
        initials: 'DR',
        color: '#059669',
        unread: 0,
        messages: [
          { sender: 'them', text: 'Marcus: Updated valuation comps uploaded to the dataroom.', status: 'Yesterday' }
        ]
      }
    ],
    scores: {
      snake: Number(localStorage.getItem('v_best_snake') || 0),
      football: Number(localStorage.getItem('v_best_football') || 0),
      range: Number(localStorage.getItem('v_best_range') || 0)
    }
  };

  /* ---------------- AUDIO ENGINE ---------------- */
  let audioCtx = null;
  let ambientInterval = null;

  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  }

  function playTone(freq, duration = 0.12, type = 'sine', gainVal = 0.08) {
    try {
      ensureAudio();
      if (!audioCtx) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (_) {}
  }

  function updateReelSound() {
    clearInterval(ambientInterval);
    if (!state.reelsMuted && state.activeView === 'reels') {
      const notes = [261.63, 329.63, 392.0, 493.88];
      let step = 0;
      playTone(notes[0], 0.35, 'triangle', 0.05);
      ambientInterval = setInterval(() => {
        if (state.reelsMuted || state.activeView !== 'reels') return;
        step = (step + 1) % notes.length;
        playTone(notes[step], 0.35, 'triangle', 0.04);
      }, 650);
    }
  }

  /* ---------------- HELPERS ---------------- */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  function showToast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2600);
  }

  /* ---------------- THEME & OFFLINE ---------------- */
  function applyTheme() {
    document.body.classList.toggle('light-theme', state.theme === 'light');
    $('#themeLabel').textContent = state.theme === 'light' ? 'Bright Mode' : 'Dark Mode';
    $('#themeIcon').textContent = state.theme === 'light' ? '☀️' : '🌙';
    localStorage.setItem('vantage_theme', state.theme);
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    playTone(520, 0.08);
  }

  function toggleOffline() {
    state.offline = !state.offline;
    $('#offlineSwitch').classList.toggle('on', state.offline);
    $('#netDot').classList.toggle('offline', state.offline);
    $('#netLabel').textContent = state.offline ? 'Offline' : 'Online';
    $('#topNetText').textContent = state.offline ? 'Offline' : 'Online';
    $('#offlineBanner').classList.toggle('visible', state.offline);

    if (!state.offline) {
      let synced = 0;
      state.chats.forEach(c => {
        c.messages.forEach(m => {
          if (m.status === 'Queued (Offline)') {
            m.status = 'Delivered ✓✓';
            synced++;
          }
        });
      });
      renderMessages();
      if (synced > 0) showToast(`Back online! Synced ${synced} queued message(s).`);
      else showToast('Connected — Live sync active.');
    } else {
      showToast('Offline Mode enabled — Outbox & Arcade ready.');
    }
  }

  /* ---------------- NAVIGATION ---------------- */
  function switchView(view) {
    state.activeView = view;
    $$('.view-section').forEach(s => s.classList.remove('active'));
    $(`#view-${view}`).classList.add('active');
    $$('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.view === view));

    if (view === 'reels') {
      renderReels();
      updateReelSound();
    } else {
      clearInterval(ambientInterval);
    }

    if (view === 'arcade') {
      startArcadeGame(currentGame);
    } else {
      stopArcadeLoop();
    }
  }

  /* ---------------- RENDER STORIES ---------------- */
  function renderStories() {
    const rail = $('#storiesRail');
    rail.innerHTML = `
      <div class="story-item" id="addStoryQuick">
        <div class="story-ring">
          <div class="story-avatar" style="background:linear-gradient(135deg,#3b82f6,#8b5cf6);">AV</div>
          <div class="story-add-badge">+</div>
        </div>
        <span class="story-name">Your Story</span>
      </div>
      ${state.stories.map((s, idx) => `
        <div class="story-item" data-story-idx="${idx}">
          <div class="story-ring ${s.seen ? 'seen' : ''}">
            <div class="story-avatar" style="background:${s.bg};${s.img ? `background-image:url(${s.img})` : ''}">${s.img ? '' : s.initials}</div>
          </div>
          <span class="story-name">${s.author.split(' ')[0]}</span>
        </div>
      `).join('')}
    `;

    $('#addStoryQuick').onclick = () => openStudio('story');
    $$('[data-story-idx]').forEach(el => {
      el.onclick = () => openStoryViewer(Number(el.dataset.storyIdx));
    });
  }

  function openStoryViewer(idx) {
    state.storyIdx = idx;
    const s = state.stories[idx];
    if (!s) return closeStoryViewer();
    s.seen = true;
    renderStories();

    const card = $('#storyViewerCard');
    card.style.background = s.bg;
    if (s.img) card.style.backgroundImage = `url(${s.img})`;
    $('#svAvatar').textContent = s.initials;
    $('#svAuthor').textContent = s.author;
    $('#svTime').textContent = s.time;
    $('#svText').textContent = s.text;

    $('#storyBars').innerHTML = state.stories.map((_, i) => `
      <div class="story-bar"><div class="story-bar-fill" style="width:${i < idx ? '100%' : i === idx ? '100%' : '0%'};transition:${i === idx ? 'width 4.5s linear' : 'none'}"></div></div>
    `).join('');

    $('#storyModal').classList.add('open');
    clearTimeout(state.storyTimer);
    state.storyTimer = setTimeout(() => {
      if (state.storyIdx + 1 < state.stories.length) openStoryViewer(state.storyIdx + 1);
      else closeStoryViewer();
    }, 4500);
  }

  function closeStoryViewer() {
    clearTimeout(state.storyTimer);
    $('#storyModal').classList.remove('open');
  }

  /* ---------------- RENDER HOME FEED ---------------- */
  function renderFeed(query = '') {
    const q = query.toLowerCase();
    const filtered = state.posts.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.body.toLowerCase().includes(q) ||
      p.author.toLowerCase().includes(q)
    );

    $('#homeFeed').innerHTML = filtered.map(p => `
      <article class="post-card">
        <div class="post-header">
          <div class="author-meta">
            <div class="avatar-circle" style="background:${p.color}">${p.initials}</div>
            <div>
              <div class="author-name">${p.author} <span class="verified-dot">✓</span></div>
              <div class="author-sub">${p.role} · ${p.time}</div>
            </div>
          </div>
          <span class="tag-chip">${p.tag}</span>
        </div>
        <div class="post-body">
          <div class="post-title">${p.title}</div>
          <p>${p.body}</p>
        </div>
        ${p.mediaImg
          ? `<img class="post-media" src="${p.mediaImg}" alt="Briefing visual" style="padding:0;" />`
          : `<div class="post-media" style="background:${p.mediaBg}">${p.mediaText}</div>`
        }
        <div class="post-actions">
          <div class="action-group">
            <button class="action-btn ${p.liked ? 'liked' : ''}" data-like-post="${p.id}">
              ${p.liked ? '♥' : '♡'} <span>${p.likes}</span>
            </button>
            <button class="action-btn" data-toggle-comments="${p.id}">
              💬 <span>${p.comments.length}</span>
            </button>
          </div>
          <button class="action-btn ${p.saved ? 'saved' : ''}" data-save-post="${p.id}">
            ${p.saved ? '✓ Saved Offline' : '⬇ Save Offline'}
          </button>
        </div>
        <div class="inline-comments" id="comments-${p.id}">
          ${p.comments.map(c => `<div class="comment-row"><strong>${c.user}</strong>${c.text}</div>`).join('')}
          <form class="comment-form" data-comment-post="${p.id}">
            <input type="text" placeholder="Write a comment..." required />
            <button type="submit">Post</button>
          </form>
        </div>
      </article>
    `).join('');

    $$('[data-like-post]').forEach(btn => {
      btn.onclick = () => {
        const post = state.posts.find(x => x.id === btn.dataset.likePost);
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
        playTone(620, 0.08);
        renderFeed($('#globalSearch').value);
      };
    });

    $$('[data-toggle-comments]').forEach(btn => {
      btn.onclick = () => {
        $(`#comments-${btn.dataset.toggleComments}`).classList.toggle('open');
      };
    });

    $$('[data-save-post]').forEach(btn => {
      btn.onclick = () => {
        const post = state.posts.find(x => x.id === btn.dataset.savePost);
        post.saved = !post.saved;
        showToast(post.saved ? 'Cached for offline reading.' : 'Removed from offline cache.');
        renderFeed($('#globalSearch').value);
        renderProfile();
      };
    });

    $$('[data-comment-post]').forEach(form => {
      form.onsubmit = (e) => {
        e.preventDefault();
        const input = form.querySelector('input');
        const post = state.posts.find(x => x.id === form.dataset.commentPost);
        post.comments.push({ user: state.profile.name, text: input.value.trim() });
        renderFeed($('#globalSearch').value);
        $(`#comments-${post.id}`).classList.add('open');
      };
    });
  }

  /* ---------------- EXPLORE GRID ---------------- */
  function renderExplore() {
    const cats = ['All', 'Tech', 'Markets', 'AI'];
    $('#exploreFilters').innerHTML = cats.map(c => `
      <button class="pill-btn ${state.exploreCat === c ? 'active' : ''}" data-ecat="${c}">${c}</button>
    `).join('');

    $$('[data-ecat]').forEach(b => {
      b.onclick = () => {
        state.exploreCat = b.dataset.ecat;
        renderExplore();
      };
    });

    const items = state.reels.filter(r => state.exploreCat === 'All' || r.cat === state.exploreCat);
    $('#exploreGrid').innerHTML = items.map((r, i) => `
      <div class="explore-tile" data-open-reel="${i}" style="background:linear-gradient(135deg,${r.palette[0]},${r.palette[2]});">
        <div class="explore-tile-info">
          <div style="font-size:13px;font-weight:700;margin-bottom:4px;">${r.title}</div>
          <div class="explore-views">▶ ${r.views}</div>
        </div>
      </div>
    `).join('');

    $$('[data-open-reel]').forEach(tile => {
      tile.onclick = () => {
        state.activeReelIdx = Number(tile.dataset.openReel);
        switchView('reels');
      };
    });
  }

  /* ---------------- REELS THEATER ---------------- */
  let reelAnimFrame = null;

  function renderReels() {
    const container = $('#reelsContainer');
    container.innerHTML = state.reels.map((r, idx) => `
      <div class="reel-slide" data-reel-index="${idx}">
        <canvas class="reel-canvas" id="reelCanvas-${idx}" width="400" height="700"></canvas>
        <div class="reel-top-bar">
          <span class="tag-chip" style="background:rgba(0,0,0,0.5);color:#fff;">${r.cat}</span>
          <button class="sound-btn" data-toggle-sound title="Toggle Sound">
            ${state.reelsMuted ? '🔇' : '🔊'}
          </button>
        </div>
        <div class="reel-bottom-overlay">
          <div class="reel-meta">
            <div style="font-weight:700;font-size:14px;margin-bottom:4px;">${r.author}</div>
            <div style="font-size:14px;line-height:1.4;">${r.title}</div>
          </div>
          <div class="reel-actions-col">
            <button class="reel-action-item" data-like-reel="${idx}">
              <div class="reel-action-circle" style="color:${r.liked ? '#f43f5e' : '#fff'}">${r.liked ? '♥' : '♡'}</div>
              <span>${r.likes}</span>
            </button>
            <button class="reel-action-item" data-focus-reel-comments="${idx}">
              <div class="reel-action-circle">💬</div>
              <span>${r.comments.length}</span>
            </button>
          </div>
        </div>
      </div>
    `).join('');

    $$('[data-toggle-sound]').forEach(btn => {
      btn.onclick = () => {
        state.reelsMuted = !state.reelsMuted;
        $$('[data-toggle-sound]').forEach(b => b.textContent = state.reelsMuted ? '🔇' : '🔊');
        updateReelSound();
        showToast(state.reelsMuted ? 'Reels audio muted' : 'Ambient audio enabled');
      };
    });

    $$('[data-like-reel]').forEach(btn => {
      btn.onclick = () => {
        const r = state.reels[Number(btn.dataset.likeReel)];
        r.liked = !r.liked;
        r.likes += r.liked ? 1 : -1;
        playTone(640, 0.08);
        renderReels();
      };
    });

    $$('[data-focus-reel-comments]').forEach(btn => {
      btn.onclick = () => {
        state.activeReelIdx = Number(btn.dataset.focusReelComments);
        renderReelDiscussion();
        $('#reelDiscussionPanel').classList.add('mobile-open');
        $('#reelCommentInput').focus();
      };
    });

    const slides = $$('.reel-slide');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          state.activeReelIdx = Number(entry.target.dataset.reelIndex);
          renderReelDiscussion();
        }
      });
    }, { root: container, threshold: 0.65 });

    slides.forEach(s => observer.observe(s));
    if (slides[state.activeReelIdx]) slides[state.activeReelIdx].scrollIntoView();
    renderReelDiscussion();
    animateReelCanvases();
  }

  function renderReelDiscussion() {
    const r = state.reels[state.activeReelIdx];
    if (!r) return;
    $('#reelPanelTitle').textContent = `Discussion · ${r.author} (${r.comments.length})`;
    $('#reelCommentsList').innerHTML = r.comments.length
      ? r.comments.map(c => `
          <div style="background:var(--surface-2);padding:10px 12px;border-radius:12px;font-size:13px;">
            <strong style="display:block;margin-bottom:2px;">${c.user}</strong>
            <span>${c.text}</span>
          </div>
        `).join('')
      : `<div style="color:var(--text-muted);font-size:13px;">No comments yet. Start the executive discussion below.</div>`;
  }

  function animateReelCanvases() {
    cancelAnimationFrame(reelAnimFrame);
    let t = 0;
    function loop() {
      if (state.activeView !== 'reels') return;
      t += 0.025;
      state.reels.forEach((r, idx) => {
        const cvs = document.getElementById(`reelCanvas-${idx}`);
        if (!cvs) return;
        const ctx = cvs.getContext('2d');
        const g = ctx.createLinearGradient(0, 0, cvs.width, cvs.height);
        g.addColorStop(0, r.palette[0]);
        g.addColorStop(1, r.palette[2]);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, cvs.width, cvs.height);

        ctx.strokeStyle = r.palette[1];
        ctx.globalAlpha = 0.28;
        ctx.lineWidth = 2;
        for (let i = 0; i < 5; i++) {
          ctx.beginPath();
          const rad = 70 + i * 38 + Math.sin(t + i) * 14;
          ctx.arc(200 + Math.cos(t * 0.7 + i) * 35, 310 + Math.sin(t * 0.9 + i) * 40, rad, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      });
      reelAnimFrame = requestAnimationFrame(loop);
    }
    loop();
  }

  /* ---------------- NEWS ---------------- */
  function renderNews() {
    $('#newsList').innerHTML = state.news.map(n => `
      <div class="news-row" data-news-id="${n.id}">
        <div>
          <span class="tag-chip">${n.cat}</span>
          <h4 style="font-size:16px;margin:6px 0 4px;">${n.title}</h4>
          <div style="font-size:12px;color:var(--text-muted);">${n.time}</div>
        </div>
        <div class="news-thumb" style="background:${n.color};">${n.cat[0]}</div>
      </div>
    `).join('');

    $$('[data-news-id]').forEach(row => {
      row.onclick = () => {
        const item = state.news.find(x => x.id === row.dataset.newsId);
        $('#artCategory').textContent = item.cat;
        $('#artTitle').textContent = item.title;
        $('#artMeta').textContent = item.time;
        $('#artContent').textContent = item.content;
        $('#articleModal').classList.add('open');
      };
    });
  }

  /* ---------------- MESSAGES ---------------- */
  function renderMessages() {
    const totalUnread = state.chats.reduce((acc, c) => acc + c.unread, 0);
    $('#msgBadge').textContent = totalUnread;
    $('#msgBadge').style.display = totalUnread ? 'inline-block' : 'none';

    $('#chatThreads').innerHTML = state.chats.map(c => `
      <div class="chat-thread-item ${c.id === state.activeChatId ? 'active' : ''}" data-chat-id="${c.id}">
        <div class="avatar-circle" style="background:${c.color}">${c.initials}</div>
        <div style="flex:1;min-width:0;">
          <div style="font-weight:700;font-size:14px;">${c.name}</div>
          <div style="font-size:12px;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
            ${c.messages[c.messages.length - 1]?.text || ''}
          </div>
        </div>
        ${c.unread ? `<span class="nav-badge">${c.unread}</span>` : ''}
      </div>
    `).join('');

    $$('[data-chat-id]').forEach(el => {
      el.onclick = () => {
        state.activeChatId = el.dataset.chatId;
        const chat = state.chats.find(x => x.id === state.activeChatId);
        chat.unread = 0;
        renderMessages();
      };
    });

    const active = state.chats.find(x => x.id === state.activeChatId);
    if (!active) return;
    $('#activeChatHeader').innerHTML = `<span>${active.name} <small style="color:var(--text-muted);font-weight:400;">· ${active.role}</small></span>`;
    $('#chatMessages').innerHTML = active.messages.map(m => `
      <div class="msg-bubble ${m.sender}">
        <div>${m.text}</div>
        <div class="msg-status">${m.status}</div>
      </div>
    `).join('');
    const box = $('#chatMessages');
    box.scrollTop = box.scrollHeight;
  }

  function sendChatMessage(text) {
    const active = state.chats.find(x => x.id === state.activeChatId);
    if (!active || !text.trim()) return;
    const status = state.offline ? 'Queued (Offline)' : 'Delivered ✓✓';
    active.messages.push({ sender: 'me', text: text.trim(), status });
    renderMessages();

    if (!state.offline) {
      setTimeout(() => {
        active.messages.push({ sender: 'them', text: 'Noted — synced with the team workspace.', status: 'Just now' });
        playTone(540, 0.08);
        renderMessages();
      }, 900);
    } else {
      showToast('Message queued — will deliver automatically when online.');
    }
  }

  /* ---------------- CREATION STUDIO ---------------- */
  function openStudio(defaultType = 'post') {
    state.studioType = defaultType;
    state.studioImg = null;
    $('#studioTitle').value = '';
    $('#studioBody').value = '';
    $$('#studioTabs .seg-tab').forEach(t => t.classList.toggle('active', t.dataset.type === defaultType));
    updateStudioPreview();
    $('#createModal').classList.add('open');
  }

  function updateStudioPreview() {
    const title = $('#studioTitle').value.trim() || 'Your Headline Appears Here';
    const body = $('#studioBody').value.trim() || 'Your commentary will appear cleanly formatted in the feed.';
    const tag = $('#studioTag').value.trim() || 'Strategy';
    $('#prevHeadline').textContent = title;
    $('#prevCaption').textContent = body;
    $('#prevTag').textContent = `#${tag}`;
    const card = $('#prevCard');
    card.style.background = state.studioGrad;
    if (state.studioImg) {
      card.style.backgroundImage = `url(${state.studioImg})`;
      $('#prevOverlayText').textContent = '';
    } else {
      card.style.backgroundImage = 'none';
      $('#prevOverlayText').textContent = title;
    }
  }

  function handleFileUpload(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      state.studioImg = e.target.result;
      updateStudioPreview();
    };
    reader.readAsDataURL(file);
  }

  /* ---------------- PROFILE ---------------- */
  function renderProfile() {
    $('#profName').textContent = state.profile.name;
    $('#sideProfName').textContent = state.profile.name;
    $('#profRole').textContent = state.profile.role;
    $('#profBio').textContent = state.profile.bio;
    $('#statPosts').textContent = state.posts.length;
    const saved = state.posts.filter(p => p.saved);
    $('#statSaved').textContent = saved.length;

    $('#savedList').innerHTML = saved.length
      ? saved.map(s => `<div style="padding:10px 14px;background:var(--surface-2);border-radius:12px;font-size:13px;"><strong>${s.title}</strong> · <span style="color:var(--text-muted);">${s.author}</span></div>`).join('')
      : `<div style="font-size:13px;color:var(--text-muted);">Bookmark any briefing to cache it offline.</div>`;
  }

  /* ---------------- OFFLINE ARCADE (3 GAMES) ---------------- */
  let currentGame = 'snake';
  let gameLoopId = null;
  let snakeTurbo = false;

  function stopArcadeLoop() {
    cancelAnimationFrame(gameLoopId);
    clearInterval(gameLoopId);
  }

  function updateBestScore(game, score) {
    if (score > state.scores[game]) {
      state.scores[game] = score;
      localStorage.setItem(`v_best_${game}`, score);
    }
    $(`#best-${game}`).textContent = state.scores[game];
  }

  function startArcadeGame(game) {
    currentGame = game;
    stopArcadeLoop();
    $$('.game-select-card').forEach(c => c.classList.toggle('active', c.dataset.game === game));
    const cvs = $('#gameCanvas');
    const ctx = cvs.getContext('2d');
    const controls = $('#arcadeControls');
    controls.innerHTML = '';

    if (game === 'snake') {
      $('#arcadeTitle').textContent = 'Snake Pro';
      $('#arcadeModeBtn').style.display = 'inline-block';
      $('#arcadeModeBtn').textContent = snakeTurbo ? 'Speed: Turbo' : 'Speed: Cruise';

      const grid = 20;
      const cols = cvs.width / grid;
      const rows = cvs.height / grid;
      let snake = [{ x: 10, y: 9 }, { x: 9, y: 9 }, { x: 8, y: 9 }];
      let dir = { x: 1, y: 0 };
      let food = { x: 16, y: 9 };
      let score = 0;
      $('#arcadeScoreHud').textContent = 'Score: 0';

      const setDir = (nx, ny) => {
        if (nx !== -dir.x && ny !== -dir.y) dir = { x: nx, y: ny };
      };

      window.onkeydown = (e) => {
        if (state.activeView !== 'arcade' || currentGame !== 'snake') return;
        if (e.key === 'ArrowUp' || e.key === 'w') setDir(0, -1);
        if (e.key === 'ArrowDown' || e.key === 's') setDir(0, 1);
        if (e.key === 'ArrowLeft' || e.key === 'a') setDir(-1, 0);
        if (e.key === 'ArrowRight' || e.key === 'd') setDir(1, 0);
      };

      controls.innerHTML = `
        <button class="pill-btn" id="snUp">▲</button>
        <button class="pill-btn" id="snLeft">◀</button>
        <button class="pill-btn" id="snDown">▼</button>
        <button class="pill-btn" id="snRight">▶</button>
      `;
      $('#snUp').onclick = () => setDir(0, -1);
      $('#snDown').onclick = () => setDir(0, 1);
      $('#snLeft').onclick = () => setDir(-1, 0);
      $('#snRight').onclick = () => setDir(1, 0);

      gameLoopId = setInterval(() => {
        const head = { x: (snake[0].x + dir.x + cols) % cols, y: (snake[0].y + dir.y + rows) % rows };
        if (snake.some(s => s.x === head.x && s.y === head.y)) {
          playTone(180, 0.25, 'sawtooth');
          startArcadeGame('snake');
          return;
        }
        snake.unshift(head);
        if (head.x === food.x && head.y === food.y) {
          score += 10;
          $('#arcadeScoreHud').textContent = `Score: ${score}`;
          updateBestScore('snake', score);
          playTone(680, 0.08);
          food = { x: Math.floor(Math.random() * cols), y: Math.floor(Math.random() * rows) };
        } else {
          snake.pop();
        }

        ctx.fillStyle = '#070b12';
        ctx.fillRect(0, 0, cvs.width, cvs.height);
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(food.x * grid + 10, food.y * grid + 10, 7, 0, Math.PI * 2);
        ctx.fill();

        snake.forEach((seg, i) => {
          ctx.fillStyle = i === 0 ? '#10b981' : '#059669';
          ctx.fillRect(seg.x * grid + 1, seg.y * grid + 1, grid - 2, grid - 2);
        });
      }, snakeTurbo ? 75 : 120);
    }

    if (game === 'football') {
      $('#arcadeTitle').textContent = 'Football Shootout (Click/Tap Goal to Shoot)';
      $('#arcadeModeBtn').style.display = 'none';
      let goals = 0;
      let shots = 0;
      let keeperX = 240;
      let keeperDir = 3.2;
      let ball = { x: 240, y: 315, tx: 240, ty: 315, moving: false };
      $('#arcadeScoreHud').textContent = 'Goals: 0 / 0';

      cvs.onclick = (e) => {
        if (ball.moving) return;
        const rect = cvs.getBoundingClientRect();
        const scaleX = cvs.width / rect.width;
        const scaleY = cvs.height / rect.height;
        ball.tx = (e.clientX - rect.left) * scaleX;
        ball.ty = Math.min(145, Math.max(55, (e.clientY - rect.top) * scaleY));
        ball.moving = true;
        playTone(300, 0.1, 'triangle');
      };

      function loop() {
        keeperX += keeperDir;
        if (keeperX > 345 || keeperX < 135) keeperDir *= -1;

        ctx.fillStyle = '#064e3b';
        ctx.fillRect(0, 0, cvs.width, cvs.height);
        ctx.strokeStyle = 'rgba(255,255,255,0.65)';
        ctx.lineWidth = 3;
        ctx.strokeRect(110, 45, 260, 100);

        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(keeperX - 24, 95, 48, 45);

        if (ball.moving) {
          ball.x += (ball.tx - ball.x) * 0.16;
          ball.y += (ball.ty - ball.y) * 0.16;
          if (Math.hypot(ball.tx - ball.x, ball.ty - ball.y) < 6) {
            shots++;
            const inGoal = ball.x > 115 && ball.x < 365;
            const saved = Math.abs(ball.x - keeperX) < 32;
            if (inGoal && !saved) {
              goals++;
              playTone(760, 0.18);
              showToast('GOAL! ⚽');
            } else {
              playTone(190, 0.2, 'sawtooth');
              showToast(saved ? 'Saved by the keeper!' : 'Wide of the post!');
            }
            updateBestScore('football', goals);
            $('#arcadeScoreHud').textContent = `Goals: ${goals} / ${shots}`;
            ball = { x: 240, y: 315, tx: 240, ty: 315, moving: false };
          }
        }

        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, 11, 0, Math.PI * 2);
        ctx.fill();
        gameLoopId = requestAnimationFrame(loop);
      }
      loop();
    }

    if (game === 'range') {
      $('#arcadeTitle').textContent = 'Bullseye Gun Range 🎯 (Click Targets!)';
      $('#arcadeModeBtn').style.display = 'none';
      let score = 0;
      let ammo = 8;
      let targets = [
        { x: 120, y: 120, vx: 2.5, r: 26, vip: false },
        { x: 320, y: 200, vx: -3.1, r: 22, vip: true },
        { x: 210, y: 270, vx: 2.2, r: 28, vip: false }
      ];
      $('#arcadeScoreHud').textContent = 'Score: 0 · Ammo: 8';

      controls.innerHTML = `<button class="pill-btn active" id="reloadRangeBtn">Reload Magazine [R]</button>`;
      const reload = () => {
        ammo = 8;
        playTone(440, 0.08);
        $('#arcadeScoreHud').textContent = `Score: ${score} · Ammo: ${ammo}`;
      };
      $('#reloadRangeBtn').onclick = reload;

      window.onkeydown = (e) => {
        if (state.activeView === 'arcade' && currentGame === 'range' && e.key.toLowerCase() === 'r') reload();
      };

      cvs.onclick = (e) => {
        if (ammo <= 0) {
          showToast('Empty magazine! Tap Reload.');
          playTone(150, 0.1);
          return;
        }
        ammo--;
        playTone(220, 0.09, 'square');
        const rect = cvs.getBoundingClientRect();
        const mx = (e.clientX - rect.left) * (cvs.width / rect.width);
        const my = (e.clientY - rect.top) * (cvs.height / rect.height);

        targets.forEach(t => {
          if (Math.hypot(mx - t.x, my - t.y) <= t.r) {
            score += t.vip ? 100 : 50;
            playTone(820, 0.12);
            updateBestScore('range', score);
            t.x = 60 + Math.random() * 360;
            t.y = 60 + Math.random() * 240;
          }
        });
        $('#arcadeScoreHud').textContent = `Score: ${score} · Ammo: ${ammo}`;
      };

      function loop() {
        ctx.fillStyle = '#090d16';
        ctx.fillRect(0, 0, cvs.width, cvs.height);

        targets.forEach(t => {
          t.x += t.vx;
          if (t.x < t.r + 10 || t.x > cvs.width - t.r - 10) t.vx *= -1;
          ctx.fillStyle = t.vip ? '#f59e0b' : '#f43f5e';
          ctx.beginPath();
          ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#fff';
          ctx.beginPath();
          ctx.arc(t.x, t.y, t.r * 0.55, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = t.vip ? '#f59e0b' : '#f43f5e';
          ctx.beginPath();
          ctx.arc(t.x, t.y, t.r * 0.22, 0, Math.PI * 2);
          ctx.fill();
        });
        gameLoopId = requestAnimationFrame(loop);
      }
      loop();
    }
  }

  /* ---------------- EVENT WIRING ---------------- */
  $$('.nav-btn').forEach(btn => btn.onclick = () => switchView(btn.dataset.view));
  $$('[data-view]').forEach(btn => {
    if (!btn.classList.contains('nav-btn')) btn.onclick = () => switchView(btn.dataset.view);
  });

  $('#themeToggleSide').onclick = toggleTheme;
  $('#themeToggleTop').onclick = toggleTheme;
  $('#offlineToggleSide').onclick = toggleOffline;
  $('#offlineToggleTop').onclick = toggleOffline;

  $('#globalSearch').oninput = (e) => renderFeed(e.target.value);

  // Studio Modal
  $('#openStudioBtn').onclick = () => openStudio('post');
  $('#openStudioTop').onclick = () => openStudio('post');
  $('#closeStudioBtn').onclick = () => $('#createModal').classList.remove('open');

  $$('#studioTabs .seg-tab').forEach(tab => {
    tab.onclick = () => {
      state.studioType = tab.dataset.type;
      $$('#studioTabs .seg-tab').forEach(t => t.classList.toggle('active', t === tab));
    };
  });

  $$('#swatchRow .swatch-btn').forEach(sw => {
    sw.onclick = () => {
      state.studioGrad = sw.dataset.grad;
      state.studioImg = null;
      $$('#swatchRow .swatch-btn').forEach(s => s.classList.remove('active'));
      sw.classList.add('active');
      updateStudioPreview();
    };
  });

  const dropZone = $('#dropZone');
  dropZone.onclick = () => $('#studioFileInput').click();
  dropZone.ondragover = (e) => { e.preventDefault(); dropZone.classList.add('dragover'); };
  dropZone.ondragleave = () => dropZone.classList.remove('dragover');
  dropZone.ondrop = (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    handleFileUpload(e.dataTransfer.files[0]);
  };
  $('#studioFileInput').onchange = (e) => handleFileUpload(e.target.files[0]);
  $('#studioTitle').oninput = updateStudioPreview;
  $('#studioBody').oninput = updateStudioPreview;
  $('#studioTag').oninput = updateStudioPreview;

  $('#publishStudioBtn').onclick = () => {
    const title = $('#studioTitle').value.trim() || 'Executive Market Update';
    const body = $('#studioBody').value.trim() || 'Shared via Vantage Studio.';
    const tag = $('#studioTag').value.trim() || 'Strategy';

    if (state.studioType === 'post') {
      state.posts.unshift({
        id: 'p' + Date.now(),
        author: state.profile.name,
        role: state.profile.role,
        initials: 'AV',
        color: '#3b82f6',
        time: 'Just now',
        tag,
        title,
        body,
        mediaBg: state.studioGrad,
        mediaText: title,
        mediaImg: state.studioImg,
        likes: 1,
        liked: true,
        saved: false,
        comments: []
      });
      renderFeed();
      renderProfile();
      switchView('home');
    } else if (state.studioType === 'story') {
      state.stories.unshift({
        id: 's' + Date.now(),
        author: state.profile.name,
        initials: 'AV',
        time: 'Just now',
        bg: state.studioGrad,
        img: state.studioImg,
        text: title,
        seen: false
      });
      renderStories();
      switchView('home');
    } else {
      state.reels.unshift({
        id: 'r' + Date.now(),
        author: '@aarav.vc',
        title,
        views: '1.2K',
        cat: tag,
        likes: 1,
        liked: true,
        palette: ['#3b82f6', '#38bdf8', '#090d16'],
        comments: []
      });
      state.activeReelIdx = 0;
      switchView('reels');
    }

    $('#createModal').classList.remove('open');
    showToast(`Published ${state.studioType} live!`);
  };

  // Story Viewer Controls
  $('#closeStoryBtn').onclick = closeStoryViewer;
  $('#storyPrevTap').onclick = () => openStoryViewer(Math.max(0, state.storyIdx - 1));
  $('#storyNextTap').onclick = () => {
    if (state.storyIdx + 1 < state.stories.length) openStoryViewer(state.storyIdx + 1);
    else closeStoryViewer();
  };
  $('#storyReplyForm').onsubmit = (e) => {
    e.preventDefault();
    const val = $('#storyReplyInput').value.trim();
    if (!val) return;
    $('#storyReplyInput').value = '';
    closeStoryViewer();
    showToast('Story reply sent to Direct Messages.');
  };

  // Reels Discussion Submit
  $('#reelCommentForm').onsubmit = (e) => {
    e.preventDefault();
    const input = $('#reelCommentInput');
    const r = state.reels[state.activeReelIdx];
    if (!r || !input.value.trim()) return;
    r.comments.push({ user: state.profile.name, text: input.value.trim() });
    input.value = '';
    renderReelDiscussion();
    const countSpans = $$('[data-focus-reel-comments]');
    if (countSpans[state.activeReelIdx]) {
      countSpans[state.activeReelIdx].querySelector('span').textContent = r.comments.length;
    }
  };
  $('#closeMobileReelComments').onclick = () => $('#reelDiscussionPanel').classList.remove('mobile-open');

  // News Reader
  $('#newsHero').onclick = () => {
    $('#artCategory').textContent = 'LEAD BRIEFING';
    $('#artTitle').textContent = 'Global Sovereign AI Infrastructure Spend Surpasses $340B';
    $('#artMeta').textContent = '1h ago · Vantage Global Research';
    $('#artContent').textContent = 'Sovereign infrastructure funds, hyperscalers, and energy utilities are forming joint ventures to deploy dedicated gigawatt-scale compute clusters across Asia-Pacific, Europe, and North America.';
    $('#articleModal').classList.add('open');
  };
  $('#closeArticleBtn').onclick = () => $('#articleModal').classList.remove('open');
  $('#toggleAudioBriefBtn').onclick = () => {
    playTone(440, 0.25, 'triangle');
    showToast('Playing executive audio summary...');
  };

  // Messenger
  $('#chatForm').onsubmit = (e) => {
    e.preventDefault();
    sendChatMessage($('#chatInput').value);
    $('#chatInput').value = '';
  };
  $$('[data-qr]').forEach(btn => {
    btn.onclick = () => sendChatMessage(btn.dataset.qr);
  });

  // Arcade Cards & Quick Launch
  $$('.game-select-card').forEach(card => {
    card.onclick = () => startArcadeGame(card.dataset.game);
  });
  $$('[data-launch-game]').forEach(btn => {
    btn.onclick = () => {
      currentGame = btn.dataset.launchGame;
      switchView('arcade');
    };
  });
  $('#arcadeRestartBtn').onclick = () => startArcadeGame(currentGame);
  $('#arcadeModeBtn').onclick = () => {
    snakeTurbo = !snakeTurbo;
    startArcadeGame('snake');
  };

  // Profile Edit
  $('#editProfileBtn').onclick = () => {
    $('#editNameInput').value = state.profile.name;
    $('#editRoleInput').value = state.profile.role;
    $('#editBioInput').value = state.profile.bio;
    $('#profileModal').classList.add('open');
  };
  $('#closeProfModal').onclick = () => $('#profileModal').classList.remove('open');
  $('#saveProfileBtn').onclick = () => {
    state.profile.name = $('#editNameInput').value.trim() || state.profile.name;
    state.profile.role = $('#editRoleInput').value.trim() || state.profile.role;
    state.profile.bio = $('#editBioInput').value.trim() || state.profile.bio;
    renderProfile();
    $('#profileModal').classList.remove('open');
    showToast('Profile updated.');
  };

  /* ---------------- INITIALIZE ---------------- */
  applyTheme();
  $('#best-snake').textContent = state.scores.snake;
  $('#best-football').textContent = state.scores.football;
  $('#best-range').textContent = state.scores.range;
  renderStories();
  renderFeed();
  renderExplore();
  renderNews();
  renderMessages();
  renderProfile();
});
