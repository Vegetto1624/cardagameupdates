import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSiteContent } from '../context/SiteContentContext.jsx';

export function EditButton({ target, label = 'Modifica' }) {
  const { isAdmin, setEditorTarget } = useSiteContent();
  if (!isAdmin) return null;

  return (
    <button
      type="button"
      className="admin-edit-btn"
      onClick={() => setEditorTarget(target)}
    >
      {label}
    </button>
  );
}

function FileUploadField({ label, accept, currentValue, onUploaded, uploadMedia }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const url = await uploadMedia(file);
      onUploaded(url, file.type);
    } catch (err) {
      setError(err?.message || 'Errore upload');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="editor-field">
      <label className="editor-label">{label}</label>
      <div className="editor-upload-row">
        <label className="editor-upload-btn">
          {uploading ? 'Caricamento…' : 'Carica dal dispositivo'}
          <input
            type="file"
            accept={accept}
            onChange={handleFile}
            disabled={uploading}
            hidden
          />
        </label>
        {currentValue && (
          <span className="editor-file-ok">File presente</span>
        )}
      </div>
      {error && <p className="editor-error">{error}</p>}
    </div>
  );
}

function LoginModal() {
  const { isLoginOpen, setIsLoginOpen, login } = useSiteContent();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isLoginOpen) {
      setError('');
      setPassword('');
    }
  }, [isLoginOpen]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    const result = await login(username, password);
    setSubmitting(false);
    if (!result.ok) setError(result.error);
  };

  return (
    <AnimatePresence>
      {isLoginOpen && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsLoginOpen(false)}
        >
          <motion.form
            className="glass-card admin-modal"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            onSubmit={onSubmit}
          >
            <h3 className="editor-title gradient-text">Accesso Editor</h3>

            <div className="editor-field">
              <label className="editor-label" htmlFor="admin-user">
                Nickname
              </label>
              <input
                id="admin-user"
                type="text"
                className="editor-input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                required
              />
            </div>

            <div className="editor-field">
              <label className="editor-label" htmlFor="admin-pass">
                Password
              </label>
              <input
                id="admin-pass"
                type="password"
                className="editor-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            {error && <p className="editor-error">{error}</p>}

            <div className="editor-actions">
              <button
                type="button"
                className="admin-btn admin-btn--ghost"
                onClick={() => setIsLoginOpen(false)}
              >
                Annulla
              </button>
              <button type="submit" className="admin-btn admin-btn--primary" disabled={submitting}>
                {submitting ? 'Verifica…' : 'Entra'}
              </button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function EditorModal() {
  const { content, editorTarget, setEditorTarget, updateSection, uploadMedia } = useSiteContent();
  const [draft, setDraft] = useState(null);

  useEffect(() => {
    if (!editorTarget) {
      setDraft(null);
      return;
    }

    if (editorTarget.type === 'hero') setDraft(structuredClone(content.hero));
    else if (editorTarget.type === 'timeline') setDraft(structuredClone(content.timeline));
    else if (editorTarget.type === 'pinned') setDraft(structuredClone(content.pinned));
    else if (editorTarget.type === 'faq') setDraft(structuredClone(content.faq));
    else if (editorTarget.type === 'outro') setDraft(structuredClone(content.outro));
    else if (editorTarget.type === 'update') {
      const found = content.updates.find((u) => u.id === editorTarget.id);
      setDraft(found ? structuredClone(found) : null);
    }
  }, [content, editorTarget]);

  const applyDraft = () => {
    if (!draft || !editorTarget) return;

    if (editorTarget.type === 'hero') {
      updateSection((prev) => ({ ...prev, hero: draft }));
    } else if (editorTarget.type === 'timeline') {
      updateSection((prev) => ({ ...prev, timeline: draft }));
    } else if (editorTarget.type === 'pinned') {
      updateSection((prev) => ({ ...prev, pinned: draft }));
    } else if (editorTarget.type === 'faq') {
      updateSection((prev) => ({ ...prev, faq: draft }));
    } else if (editorTarget.type === 'outro') {
      updateSection((prev) => ({ ...prev, outro: draft }));
    } else if (editorTarget.type === 'update') {
      updateSection((prev) => ({
        ...prev,
        updates: prev.updates.map((u) => (u.id === editorTarget.id ? draft : u)),
      }));
    }

    setEditorTarget(null);
  };

  return (
    <AnimatePresence>
      {editorTarget && draft && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setEditorTarget(null)}
        >
          <motion.div
            className="glass-card admin-modal admin-modal--wide"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="editor-title gradient-text">Modifica sezione</h3>

            <div className="editor-scroll">
              {editorTarget.type === 'hero' && (
                <>
                  <FileUploadField
                    label="Logo"
                    accept="image/*"
                    currentValue={draft.logo}
                    uploadMedia={uploadMedia}
                    onUploaded={(url) => setDraft({ ...draft, logo: url })}
                  />
                  <div className="editor-field">
                    <label className="editor-label">Sottotitolo</label>
                    <textarea
                      className="editor-textarea"
                      rows={3}
                      value={draft.subtitle}
                      onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
                    />
                  </div>
                </>
              )}

              {editorTarget.type === 'timeline' && (
                <div className="editor-list">
                  {draft.map((item, idx) => (
                    <div key={item.year} className="editor-subcard">
                      <div className="editor-row-between">
                        <strong className="editor-subcard-title">{item.year}</strong>
                      </div>
                      <div className="editor-field">
                        <label className="editor-label">Didascalia</label>
                        <input
                          type="text"
                          className="editor-input"
                          value={item.caption}
                          onChange={(e) => {
                            const next = [...draft];
                            next[idx] = { ...next[idx], caption: e.target.value };
                            setDraft(next);
                          }}
                        />
                      </div>
                      <FileUploadField
                        label="Immagine"
                        accept="image/*"
                        currentValue={item.src}
                        uploadMedia={uploadMedia}
                        onUploaded={(url) => {
                          const next = [...draft];
                          next[idx] = { ...next[idx], src: url };
                          setDraft(next);
                        }}
                      />
                    </div>
                  ))}
                </div>
              )}

              {editorTarget.type === 'pinned' && (
                <>
                  <FileUploadField
                    label="Immagine / Video / GIF"
                    accept="image/*,video/*"
                    currentValue={draft.media?.src}
                    uploadMedia={uploadMedia}
                    onUploaded={(url, mime) =>
                      setDraft({
                        ...draft,
                        media: {
                          ...draft.media,
                          src: url,
                          type: mime.startsWith('video/')
                            ? 'video'
                            : mime === 'image/gif'
                              ? 'gif'
                              : 'image',
                        },
                      })
                    }
                  />
                  {draft.captions.map((cap, idx) => (
                    <div key={idx} className="editor-subcard">
                      <div className="editor-field">
                        <label className="editor-label">Titolo {idx + 1}</label>
                        <input
                          type="text"
                          className="editor-input"
                          value={cap.title}
                          onChange={(e) => {
                            const next = [...draft.captions];
                            next[idx] = { ...next[idx], title: e.target.value };
                            setDraft({ ...draft, captions: next });
                          }}
                        />
                      </div>
                      <div className="editor-field">
                        <label className="editor-label">Testo {idx + 1}</label>
                        <textarea
                          className="editor-textarea"
                          rows={2}
                          value={cap.body}
                          onChange={(e) => {
                            const next = [...draft.captions];
                            next[idx] = { ...next[idx], body: e.target.value };
                            setDraft({ ...draft, captions: next });
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </>
              )}

              {editorTarget.type === 'update' && (
                <>
                  <div className="editor-field">
                    <label className="editor-label">Titolo</label>
                    <input
                      type="text"
                      className="editor-input"
                      value={draft.title}
                      onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                    />
                  </div>
                  <div className="editor-field">
                    <label className="editor-label">Descrizione</label>
                    <textarea
                      className="editor-textarea"
                      rows={3}
                      value={draft.description}
                      onChange={(e) => setDraft({ ...draft, description: e.target.value })}
                    />
                  </div>

                  {draft.media && (
                    <FileUploadField
                      label="Media (immagine, GIF o video)"
                      accept="image/*,video/*"
                      currentValue={draft.media.src}
                      uploadMedia={uploadMedia}
                      onUploaded={(url, mime) =>
                        setDraft({
                          ...draft,
                          media: {
                            ...draft.media,
                            src: url,
                            type: mime.startsWith('video/')
                              ? 'video'
                              : mime === 'image/gif'
                                ? 'gif'
                                : 'image',
                          },
                        })
                      }
                    />
                  )}

                  {Array.isArray(draft.slides) &&
                    draft.slides.map((slide, idx) => (
                      <div key={slide.id} className="editor-subcard">
                        <strong className="editor-subcard-title">Video / Clip {idx + 1}</strong>
                        <div className="editor-field">
                          <label className="editor-label">Didascalia</label>
                          <input
                            type="text"
                            className="editor-input"
                            value={slide.caption}
                            onChange={(e) => {
                              const next = [...draft.slides];
                              next[idx] = { ...next[idx], caption: e.target.value };
                              setDraft({ ...draft, slides: next });
                            }}
                          />
                        </div>
                        <FileUploadField
                          label="File video / GIF / immagine"
                          accept="video/*,image/*"
                          currentValue={slide.media?.src}
                          uploadMedia={uploadMedia}
                          onUploaded={(url, mime) => {
                            const next = [...draft.slides];
                            next[idx] = {
                              ...next[idx],
                              media: {
                                ...next[idx].media,
                                src: url,
                                type: mime.startsWith('video/')
                                  ? 'video'
                                  : mime === 'image/gif'
                                    ? 'gif'
                                    : 'image',
                              },
                            };
                            setDraft({ ...draft, slides: next });
                          }}
                        />
                      </div>
                    ))}

                  {Array.isArray(draft.items) &&
                    draft.items.map((item, idx) => (
                      <div key={idx} className="editor-subcard">
                        <div className="editor-field">
                          <label className="editor-label">Titolo card {idx + 1}</label>
                          <input
                            type="text"
                            className="editor-input"
                            value={item.title}
                            onChange={(e) => {
                              const next = [...draft.items];
                              next[idx] = { ...next[idx], title: e.target.value };
                              setDraft({ ...draft, items: next });
                            }}
                          />
                        </div>
                        <div className="editor-field">
                          <label className="editor-label">Testo card {idx + 1}</label>
                          <textarea
                            className="editor-textarea"
                            rows={2}
                            value={item.text}
                            onChange={(e) => {
                              const next = [...draft.items];
                              next[idx] = { ...next[idx], text: e.target.value };
                              setDraft({ ...draft, items: next });
                            }}
                          />
                        </div>
                        <FileUploadField
                          label="Immagine / GIF / Video"
                          accept="image/*,video/*"
                          currentValue={item.media?.src}
                          uploadMedia={uploadMedia}
                          onUploaded={(url, mime) => {
                            const next = [...draft.items];
                            next[idx] = {
                              ...next[idx],
                              media: {
                                ...next[idx].media,
                                src: url,
                                type: mime.startsWith('video/')
                                  ? 'video'
                                  : mime === 'image/gif'
                                    ? 'gif'
                                    : 'image',
                              },
                            };
                            setDraft({ ...draft, items: next });
                          }}
                        />
                      </div>
                    ))}
                </>
              )}

              {editorTarget.type === 'faq' && (
                <div className="editor-list">
                  {draft.map((item, idx) => (
                    <div key={idx} className="editor-subcard">
                      <div className="editor-row-between">
                        <strong className="editor-subcard-title">FAQ {idx + 1}</strong>
                        <button
                          type="button"
                          className="admin-btn admin-btn--danger"
                          onClick={() => setDraft(draft.filter((_, i) => i !== idx))}
                        >
                          Rimuovi
                        </button>
                      </div>
                      <div className="editor-field">
                        <label className="editor-label">Domanda</label>
                        <input
                          type="text"
                          className="editor-input"
                          value={item.question}
                          onChange={(e) => {
                            const next = [...draft];
                            next[idx] = { ...next[idx], question: e.target.value };
                            setDraft(next);
                          }}
                        />
                      </div>
                      <div className="editor-field">
                        <label className="editor-label">Risposta</label>
                        <textarea
                          className="editor-textarea"
                          rows={3}
                          value={item.answer}
                          onChange={(e) => {
                            const next = [...draft];
                            next[idx] = { ...next[idx], answer: e.target.value };
                            setDraft(next);
                          }}
                        />
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    className="admin-btn admin-btn--ghost"
                    onClick={() => setDraft([...draft, { question: 'Nuova domanda', answer: '' }])}
                  >
                    + Aggiungi FAQ
                  </button>
                </div>
              )}

              {editorTarget.type === 'outro' && (
                <>
                  <div className="editor-field">
                    <label className="editor-label">Titolo</label>
                    <input
                      type="text"
                      className="editor-input"
                      value={draft.title}
                      onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                    />
                  </div>
                  <div className="editor-field">
                    <label className="editor-label">Testo</label>
                    <textarea
                      className="editor-textarea"
                      rows={3}
                      value={draft.text}
                      onChange={(e) => setDraft({ ...draft, text: e.target.value })}
                    />
                  </div>
                  <div className="editor-field">
                    <label className="editor-label">Riga finale</label>
                    <input
                      type="text"
                      className="editor-input"
                      value={draft.meta}
                      onChange={(e) => setDraft({ ...draft, meta: e.target.value })}
                    />
                  </div>
                </>
              )}
            </div>

            <div className="editor-actions">
              <button
                type="button"
                className="admin-btn admin-btn--ghost"
                onClick={() => setEditorTarget(null)}
              >
                Annulla
              </button>
              <button type="button" className="admin-btn admin-btn--primary" onClick={applyDraft}>
                Applica alla pagina
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function AdminControls() {
  const { isAdmin, setIsLoginOpen, logout, dirty, saving, saveAll, storageMode, statusMessage } =
    useSiteContent();

  return (
    <>
      {/* Pulsante invisibile nell'angolo in alto a destra */}
      {!isAdmin && (
        <button
          type="button"
          className="secret-trigger"
          aria-label="Admin"
          tabIndex={-1}
          onClick={() => setIsLoginOpen(true)}
        />
      )}

      {/* Barra admin visibile solo dopo il login */}
      <AnimatePresence>
        {isAdmin && (
          <motion.div
            className="admin-bar glass-card"
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.25 }}
          >
            <span className="admin-bar__status">
              {statusMessage ||
                (dirty
                  ? 'Modifiche non salvate'
                  : storageMode === 'blob'
                    ? 'Online · Vercel Blob'
                    : 'Locale · Collega Blob')}
            </span>
            <div className="admin-bar__actions">
              <button
                type="button"
                className="admin-btn admin-btn--primary"
                onClick={saveAll}
                disabled={saving}
              >
                {saving ? 'Salvataggio…' : 'Salva'}
              </button>
              <button type="button" className="admin-btn admin-btn--ghost" onClick={logout}>
                Esci
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <LoginModal />
      <EditorModal />
    </>
  );
}
