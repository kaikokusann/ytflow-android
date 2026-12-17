// @ts-check

const DEFAULTS = {
  enabled: true,
  hideAvatar: true,
  hideName: true,
  compact: true,
  alignRight: false,
  chatWidthPercent: 100
};

const APP_ENABLED_KEY = 'ytcc-app-ycc-enabled';

const CLASS_MAP = {
  enabled: 'ytcc-enabled',
  hideAvatar: 'ytcc-hide-avatar',
  hideName: 'ytcc-hide-name',
  compact: 'ytcc-compact',
  alignRight: 'ytcc-align-right'
};

init();

async function init() {
  const config = await loadConfig();
  const updateVisibility = window === window.top ? observeChatVisibility() : null;
  function refresh() {
    applyConfig(config);
    updateVisibility?.();
  }

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName !== 'sync') return;
    for (const key of Object.keys(DEFAULTS)) {
      if (changes[key]) config[key] = changes[key].newValue ?? DEFAULTS[key];
    }
    refresh();
  });
  window.addEventListener('storage', event => {
    if (event.key === APP_ENABLED_KEY || event.key === null) refresh();
  });
  refresh();
}

async function loadConfig() {
  return new Promise(resolve => {
    chrome.storage.sync.get(DEFAULTS, values => resolve(values));
  });
}

function applyConfig(config) {
  const root = document.documentElement;
  const enabled = isAppEnabled() && config.enabled;
  for (const [key, className] of Object.entries(CLASS_MAP)) {
    root.classList.toggle(className, enabled && Boolean(config[key]));
  }

  const percent = normalizeChatWidth(config.chatWidthPercent);
  const width = enabled ? `${Math.max(Math.round(420 * percent / 100), 48)}px` : '';
  if (root.style.getPropertyValue('--ytcc-chat-width') === width) return;
  root.style.setProperty('--ytcc-chat-width', width);
  root.style.setProperty('--ytcc-chat-width-percent', enabled ? `${percent}%` : '');
  // The stylesheet scopes the sidebar width to the visible fullscreen chat.
  if (document.querySelector('ytd-watch-flexy')) {
    window.dispatchEvent(new Event('resize'));
    setTimeout(() => window.dispatchEvent(new Event('resize')), 100);
  }
}

function isAppEnabled() {
  try {
    return localStorage.getItem(APP_ENABLED_KEY) !== '0';
  } catch (_error) {
    return true;
  }
}

function normalizeChatWidth(value) {
  const number = Number.parseInt(String(value), 10);
  if (!Number.isFinite(number)) return DEFAULTS.chatWidthPercent;
  return Math.min(100, Math.max(10, Math.round(number / 10) * 10));
}

/**
 * チャットパネルの表示状態を監視し、<html> に ytcc-chat-visible クラスを
 * トグルする。これにより CSS の幅制御がチャット表示時のみ適用される。
 */
function observeChatVisibility() {
  const root = document.documentElement;

  let watch = null;
  let chat = null;

  function updateVisibility() {
    const visible = root.classList.contains('ytcc-enabled') &&
      watch?.hasAttribute('fullscreen') && chat &&
      !chat.hasAttribute('collapsed') && !chat.hasAttribute('hidden') &&
      getComputedStyle(chat).display !== 'none';
    root.classList.toggle('ytcc-chat-visible', Boolean(visible));
  }

  const attributes = new MutationObserver(updateVisibility);
  function observeTargets() {
    const nextWatch = document.querySelector('ytd-watch-flexy');
    const nextChat = nextWatch?.querySelector('#chat') ?? null;
    if (watch === nextWatch && chat === nextChat) return;
    // YouTubeのページ内遷移でプレーヤーやチャット欄が置き換わる。
    attributes.disconnect();
    watch = nextWatch;
    chat = nextChat;
    if (watch) attributes.observe(watch, {
      attributes: true,
      attributeFilter: ['fullscreen', 'is-two-columns_', 'theater']
    });
    if (chat) attributes.observe(chat, {
      attributes: true,
      attributeFilter: ['collapsed', 'hidden', 'style', 'class']
    });
    updateVisibility();
  }

  new MutationObserver(observeTargets).observe(document.body, { childList: true, subtree: true });
  observeTargets();
  return updateVisibility;
}
