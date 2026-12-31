import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  HERO_DATA,
  TIMELINE_DATA,
  PINNED_SHOWCASE,
  UPDATES,
  FAQ_DATA,
  OUTRO_DATA,
} from '../data/updates.js';

const LOCAL_CONTENT_KEY = 'dbcg_site_content_v1';
const TOKEN_KEY = 'dbcg_admin_token_v1';

const DEFAULT_CONTENT = {
  hero: HERO_DATA,
  timeline: TIMELINE_DATA,
  pinned: PINNED_SHOWCASE,
  updates: UPDATES,
  faq: FAQ_DATA,
  outro: OUTRO_DATA,
};

function mergeContent(incoming) {
  if (!incoming || typeof incoming !== 'object') return DEFAULT_CONTENT;
  return {
    hero: incoming.hero || DEFAULT_CONTENT.hero,
    timeline: Array.isArray(incoming.timeline) ? incoming.timeline : DEFAULT_CONTENT.timeline,
    pinned: incoming.pinned || DEFAULT_CONTENT.pinned,
    updates: Array.isArray(incoming.updates) ? incoming.updates : DEFAULT_CONTENT.updates,
    faq: Array.isArray(incoming.faq) ? incoming.faq : DEFAULT_CONTENT.faq,
    outro: incoming.outro || DEFAULT_CONTENT.outro,
  };
}

const SiteContentContext = createContext(null);

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(() => {
    try {
      const cached = localStorage.getItem(LOCAL_CONTENT_KEY);
      if (cached) return mergeContent(JSON.parse(cached));
    } catch {
      // ignore storage errors
    }
    return DEFAULT_CONTENT;
  });

  const [token, setToken] = useState(() => {
    try {
      return sessionStorage.getItem(TOKEN_KEY) || '';
    } catch {
      return '';
    }
  });

  const [storageMode, setStorageMode] = useState('local'); // 'blob' | 'local'
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [editorTarget, setEditorTarget] = useState(null); // e.g. { type: 'hero' } | { type: 'update', id: 'update-01' }
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const isAdmin = Boolean(token);

  // Load persisted content from Vercel Blob if available
  useEffect(() => {
    let active = true;
    fetch('/api/content', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (data.storage === 'blob') setStorageMode('blob');
        if (data.content) {
          setContent(mergeContent(data.content));
        }
      })
      .catch(() => {
        // local preview without /api routes
      });
    return () => {
      active = false;
    };
  }, []);

  const flashStatus = useCallback((msg) => {
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((prev) => (prev === msg ? '' : prev));
    }, 3500);
  }, []);

  const login = useCallback(async (username, password) => {
    const res = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    }).catch(() => null);

    if (!res) {
      return {
        ok: false,
        error:
          'API /api/auth non raggiungibile in locale. Su Vercel imposta ADMIN_USER e ADMIN_PASS nelle Environment Variables.',
      };
    }

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { ok: false, error: data.error || 'Accesso negato.' };
    }

    setToken(data.token);
    if (data.storage === 'blob') setStorageMode('blob');
    try {
      sessionStorage.setItem(TOKEN_KEY, data.token);
    } catch {
      // ignore
    }
    setIsLoginOpen(false);
    flashStatus(
      data.storage === 'blob'
        ? 'Modalità modifica attiva (Vercel Blob)'
        : 'Modalità modifica attiva (locale)'
    );
    return { ok: true };
  }, [flashStatus]);

  const logout = useCallback(() => {
    setToken('');
    setEditorTarget(null);
    try {
      sessionStorage.removeItem(TOKEN_KEY);
    } catch {
      // ignore
    }
    flashStatus('Uscito dalla modalità modifica');
  }, [flashStatus]);

  const updateSection = useCallback((updater) => {
    setContent((prev) => updater(prev));
    setDirty(true);
  }, []);

  const uploadMedia = useCallback(
    async (file) => {
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error('Errore nella lettura del file.'));
        reader.readAsDataURL(file);
      });

      if (storageMode === 'blob' && token) {
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            filename: file.name,
            contentType: file.type,
            dataUrl,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.error || 'Upload su Vercel Blob non riuscito.');
        }
        return data.url;
      }

      return dataUrl;
    },
    [storageMode, token]
  );

  const saveAll = useCallback(async () => {
    setSaving(true);
    try {
      // Always cache locally
      try {
        localStorage.setItem(LOCAL_CONTENT_KEY, JSON.stringify(content));
      } catch {
        // ignore quota errors for huge videos
      }

      if (storageMode === 'blob' && token) {
        const res = await fetch('/api/content', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ content }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.error || 'Errore nel salvataggio su Vercel Blob.');
        }
        setDirty(false);
        flashStatus('Salvato online su Vercel Blob!');
        return { ok: true };
      }

      setDirty(false);
      flashStatus('Salvato in locale (collega Vercel Blob per salvare per tutti)');
      return { ok: true };
    } catch (err) {
      flashStatus(err?.message || 'Errore durante il salvataggio');
      return { ok: false, error: err?.message };
    } finally {
      setSaving(false);
    }
  }, [content, flashStatus, storageMode, token]);

  return (
    <SiteContentContext.Provider
      value={{
        content,
        isAdmin,
        storageMode,
        isLoginOpen,
        setIsLoginOpen,
        editorTarget,
        setEditorTarget,
        dirty,
        saving,
        statusMessage,
        login,
        logout,
        updateSection,
        uploadMedia,
        saveAll,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
