const profile = {
  name: "Christian",
  location: "Philippines",
  avatar:
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=320&q=80&auto=format&fit=crop",
  bio: "Hi there! I'm Christian, a simple human being.",
  typedRoles: [
    "anong silbi ng pag para mo sa jeep kung",
    "ako ang para sayo",
    "HAHAHAHAHHAHAHAHHAHAHAHAHAHAHHAHAHAHAHHAHAHAHAHAHAHAHAHAA"
  ],
  introMessages: [
    "Click anywhere to view profile..."
  ],

  socials: [
    { label: "Instagram", url: "https://www.instagram.com/imchriiisss/", handle: "@imchriiisss" },
    { label: "TikTok", url: "https://www.tiktok.com/@shira0033", handle: "@shira0033" },
    { label: "GitHub", url: "https://github.com/Chriiisss03", handle: "@Chriiisss03" }
  ],
  discord: {
    userId: "1248049719612018799",
    profileLink: "https://discord.com/users/1248049719612018799"
  },
  music: {
    spotifyTrackUrl: "https://open.spotify.com/track/5Aq4XQsU1SjFdx0diILEhl?si=036579c0c6244b5c",
    audioUrl: "assets/music.mp3",
    defaultVolume: 0.4
  }
};

const el = {
  overlay: document.getElementById("enter-overlay"),
  enterButton: document.getElementById("enter-button"),
  main: document.getElementById("main-content"),
  avatar: document.getElementById("avatar"),
  location: document.getElementById("location"),
  name: document.getElementById("display-name"),
  bio: document.getElementById("bio-text"),
  introTypedText: document.getElementById("intro-typed-text"),
  typedText: document.getElementById("typed-text"),
  socials: document.getElementById("social-links"),
  discordDot: document.getElementById("discord-dot"),
  discordName: document.getElementById("discord-name"),
  discordStatus: document.getElementById("discord-status"),
  discordActivity: document.getElementById("discord-activity"),
  discordLink: document.getElementById("discord-link"),
  viewCountNumber: document.getElementById("view-count-number"),
  musicPlayPause: document.getElementById("music-play-pause"),
  musicToggle: document.getElementById("music-toggle"),
  musicReset: document.getElementById("music-reset"),
  musicVolume: document.getElementById("music-volume"),
  musicStatus: document.getElementById("music-status"),
  musicOpenSpotify: document.getElementById("music-open-spotify"),
  backToIntro: document.getElementById("back-to-intro"),
  bgAudio: document.getElementById("bg-audio"),
  bgAudioSource: document.getElementById("bg-audio-source")
};

let shouldAutoPlayMusic = false;

function getResolvedDiscordUserId() {
  const configured = (profile.discord.userId || "").trim();
  if (/^\d+$/.test(configured)) {
    return configured;
  }

  const fromLink = (profile.discord.profileLink || "").match(/discord\.com\/users\/(\d+)/i);
  if (fromLink && fromLink[1]) {
    return fromLink[1];
  }

  return null;
}

function syncAvatarFromDiscordHandleFallback() {
  const handle = (profile.discord.userId || "").trim();
  if (!handle || /^\d+$/.test(handle)) {
    return;
  }

  // Unavatar can resolve many Discord handles and keeps avatar reasonably fresh.
  el.avatar.src = `https://unavatar.io/discord/${encodeURIComponent(handle)}`;
}

function setProfileContent() {
  el.avatar.src = profile.avatar;
  el.name.textContent = profile.name;
  el.location.textContent = profile.location;
  el.bio.textContent = profile.bio;
  el.discordLink.href = profile.discord.profileLink;
  el.musicOpenSpotify.href = profile.music.spotifyTrackUrl;
  syncAvatarFromDiscordHandleFallback();
}

function renderSocials() {
  const iconByPlatform = {
    instagram: "fa-brands fa-instagram",
    tiktok: "fa-brands fa-tiktok",
    github: "fa-brands fa-github",
    youtube: "fa-brands fa-youtube",
    facebook: "fa-brands fa-facebook",
    twitter: "fa-brands fa-x-twitter",
    x: "fa-brands fa-x-twitter",
    discord: "fa-brands fa-discord"
  };

  const pickIconClass = (social) => {
    const key = String(social.label || "").trim().toLowerCase();
    if (iconByPlatform[key]) {
      return iconByPlatform[key];
    }

    const url = String(social.url || "").toLowerCase();
    if (url.includes("instagram.com")) return iconByPlatform.instagram;
    if (url.includes("tiktok.com")) return iconByPlatform.tiktok;
    if (url.includes("github.com")) return iconByPlatform.github;
    if (url.includes("youtube.com") || url.includes("youtu.be")) return iconByPlatform.youtube;
    if (url.includes("facebook.com")) return iconByPlatform.facebook;
    if (url.includes("twitter.com") || url.includes("x.com")) return iconByPlatform.twitter;
    if (url.includes("discord.com") || url.includes("discord.gg")) return iconByPlatform.discord;
    return "fa-solid fa-link";
  };

  const socialMarkup = profile.socials
    .map(
      (social) =>
        `<a class="social-link" href="${social.url}" target="_blank" rel="noopener noreferrer">` +
        `<span class="social-label"><i class="social-icon ${pickIconClass(social)}" aria-hidden="true"></i>${social.label}</span>` +
        `<span>${social.handle}</span></a>`
    )
    .join("");

  el.socials.innerHTML = socialMarkup;
}

function startTyping(words) {
  let wordIndex = 0;
  let letterIndex = 0;
  let deleting = false;

  const tick = () => {
    const currentWord = words[wordIndex] || "";
    const shown = currentWord.slice(0, letterIndex);
    el.typedText.textContent = shown;

    if (!deleting) {
      letterIndex += 1;
      if (letterIndex > currentWord.length) {
        deleting = true;
        setTimeout(tick, 1200);
        return;
      }
      setTimeout(tick, 58);
      return;
    }

    letterIndex -= 1;
    if (letterIndex < 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      letterIndex = 0;
    }
    setTimeout(tick, 42);
  };

  tick();
}

function startIntroTyping(words) {
  if (!el.introTypedText || !Array.isArray(words) || words.length === 0) {
    return;
  }

  let wordIndex = 0;
  let letterIndex = 0;
  let deleting = false;

  const tick = () => {
    const currentWord = words[wordIndex] || "";
    el.introTypedText.textContent = currentWord.slice(0, letterIndex);

    if (!deleting) {
      letterIndex += 1;
      if (letterIndex > currentWord.length) {
        deleting = true;
        setTimeout(tick, 1300);
        return;
      }
      setTimeout(tick, 65);
      return;
    }

    letterIndex -= 1;
    if (letterIndex < 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      letterIndex = 0;
    }
    setTimeout(tick, 36);
  };

  tick();
}

function normalizeStatus(status) {
  if (status === "online" || status === "idle" || status === "dnd") {
    return status;
  }
  return "offline";
}

function titleCaseStatus(status) {
  if (status === "dnd") {
    return "Do Not Disturb";
  }
  return status.charAt(0).toUpperCase() + status.slice(1);
}

function readActivity(data) {
  if (!data.activities || data.activities.length === 0) {
    return "No active session.";
  }

  const custom = data.activities.find((a) => a.type === 4);
  const game = data.activities.find((a) => a.type !== 4);

  if (custom && custom.state) {
    return `Status: ${custom.state}`;
  }

  if (game && game.name) {
    if (game.details) {
      return `${game.name}: ${game.details}`;
    }
    return `Playing ${game.name}`;
  }

  return "No active session.";
}

async function updateDiscordStatus() {
  const userId = getResolvedDiscordUserId();
  if (!userId) {
    el.discordStatus.textContent = "Offline";
    el.discordName.textContent = "Discord ID required";
    el.discordActivity.textContent = "Set numeric Discord ID or use /users/<numeric-id> link for live status.";
    el.discordDot.className = "discord-dot offline";
    return;
  }

  try {
    const response = await fetch(`https://api.lanyard.rest/v1/users/${userId}`);
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("Discord user not monitored by Lanyard yet");
      }
      throw new Error("Discord status request failed");
    }

    const payload = await response.json();
    if (!payload.success || !payload.data) {
      throw new Error("Discord status data missing");
    }

    const data = payload.data;
    const status = normalizeStatus(data.discord_status);
    const discordAvatarHash = data.discord_user?.avatar;
    if (discordAvatarHash) {
      el.avatar.src = `https://cdn.discordapp.com/avatars/${userId}/${discordAvatarHash}.png?size=256`;
    }

    el.discordDot.className = `discord-dot ${status}`;
    el.discordName.textContent = data.discord_user?.display_name || data.discord_user?.username || "Discord user";
    el.discordStatus.textContent = titleCaseStatus(status);
    el.discordActivity.textContent = readActivity(data);
  } catch (error) {
    el.discordDot.className = "discord-dot offline";
    el.discordStatus.textContent = "Offline";
    if (String(error.message).includes("not monitored by Lanyard")) {
      el.discordActivity.textContent = "Join discord.gg/lanyard first, then wait a minute for live status.";
    } else {
      el.discordActivity.textContent = "Could not fetch live Discord presence.";
    }
  }
}

function enterSite() {
  el.overlay.classList.add("hidden");
  el.main.classList.add("visible");
  el.main.setAttribute("aria-hidden", "false");
  shouldAutoPlayMusic = true;

  if (el.bgAudio) {
    el.bgAudio.play().catch(() => {
      el.musicStatus.textContent = "Press Play to start music.";
    });
  }
}

function returnToIntro() {
  el.overlay.classList.remove("hidden");
  el.main.classList.remove("visible");
  el.main.setAttribute("aria-hidden", "true");
}

function setupEnterGate() {
  if (el.enterButton) {
    el.enterButton.addEventListener("click", enterSite);
  }
  el.overlay.addEventListener("click", (event) => {
    if (event.target === el.overlay || event.target.closest(".enter-message")) {
      enterSite();
    }
  });

  if (el.backToIntro) {
    el.backToIntro.addEventListener("click", returnToIntro);
  }
}

function getPageKey() {
  const raw = `${window.location.hostname}${window.location.pathname}` || "local-preview";
  return raw.replace(/[^a-zA-Z0-9]/g, "-").toLowerCase();
}

async function updateViewCounter() {
  const pageKey = getPageKey();

  try {
    const namespace = "christianbio";
    const endpoint = `https://api.countapi.xyz/hit/${namespace}/${pageKey}`;
    const response = await fetch(endpoint);
    if (!response.ok) {
      throw new Error("Counter request failed");
    }

    const data = await response.json();
    if (typeof data.value !== "number") {
      throw new Error("Counter response missing value");
    }

    el.viewCountNumber.textContent = data.value.toLocaleString();
    return;
  } catch (error) {
    const localKey = `views-${pageKey}`;
    const current = Number(localStorage.getItem(localKey) || "0") + 1;
    localStorage.setItem(localKey, String(current));
    el.viewCountNumber.textContent = current.toLocaleString();
  }
}

function updateMusicUiState() {
  if (!el.bgAudio) {
    return;
  }
  el.musicPlayPause.textContent = el.bgAudio.paused ? "Play" : "Pause";
}

function setupMusicControlEvents() {
  if (!el.bgAudio) {
    el.musicStatus.textContent = "Music player unavailable.";
    return;
  }

  if (el.musicToggle) {
    const setMusicMinimized = (isMinimized) => {
      const controls = document.getElementById("music-controls");
      if (!controls) {
        return;
      }
      controls.classList.toggle("minimized", isMinimized);
      el.musicToggle.textContent = isMinimized ? "+" : "-";
      el.musicToggle.setAttribute("aria-label", isMinimized ? "Expand music controls" : "Minimize music controls");
    };

    // Keep music controls compact on mobile so they don't block the avatar.
    if (window.matchMedia("(max-width: 600px)").matches) {
      setMusicMinimized(true);
    }

    el.musicToggle.addEventListener("click", () => {
      const controls = document.getElementById("music-controls");
      const isMinimized = !controls.classList.contains("minimized");
      setMusicMinimized(isMinimized);
    });
  }

  el.musicPlayPause.addEventListener("click", async () => {
    if (el.bgAudio.paused) {
      try {
        await el.bgAudio.play();
        el.musicStatus.textContent = "Playing";
      } catch (error) {
        el.musicStatus.textContent = "Click Play again to allow audio.";
      }
    } else {
      el.bgAudio.pause();
      el.musicStatus.textContent = "Paused";
    }
    updateMusicUiState();
  });

  el.musicReset.addEventListener("click", async () => {
    el.bgAudio.currentTime = 0;
    try {
      await el.bgAudio.play();
      el.musicStatus.textContent = "Track reset";
    } catch (error) {
      el.musicStatus.textContent = "Track reset. Press Play.";
    }
    updateMusicUiState();
  });

  el.musicVolume.addEventListener("input", (event) => {
    const value = Number(event.target.value || 0);
    el.bgAudio.volume = Math.max(0, Math.min(1, value / 100));
  });

  el.bgAudio.addEventListener("play", updateMusicUiState);
  el.bgAudio.addEventListener("pause", updateMusicUiState);
}

function initBackgroundMusic() {
  if (!el.bgAudio || !el.bgAudioSource) {
    return;
  }

  const configuredAudioUrl = (profile.music.audioUrl || "").trim();
  if (configuredAudioUrl) {
    el.bgAudioSource.src = configuredAudioUrl;
  }

  el.bgAudio.load();
  el.bgAudio.volume = Math.max(0, Math.min(1, Number(profile.music.defaultVolume || 0.4)));
  el.musicVolume.value = String(Math.round(el.bgAudio.volume * 100));

  el.bgAudio.addEventListener("canplay", () => {
    if (shouldAutoPlayMusic) {
      el.bgAudio.play().catch(() => {
        el.musicStatus.textContent = "Press Play to start music.";
      });
    } else {
      el.musicStatus.textContent = "Ready";
    }
  });

  el.bgAudio.addEventListener("error", () => {
    el.musicStatus.textContent = "Add assets/music.mp3 to enable volume controls.";
  });

  updateMusicUiState();
}

function init() {
  setProfileContent();
  renderSocials();
  startIntroTyping(profile.introMessages || ["Click anywhere to view profile..."]);
  startTyping(profile.typedRoles || ["Welcome"]);
  updateDiscordStatus();
  updateViewCounter();
  setupEnterGate();
  setupMusicControlEvents();
  initBackgroundMusic();

  setInterval(updateDiscordStatus, 45000);
}

init();
