import * as React from 'react'
import ReactMarkdown from 'react-markdown'
import {
  signIn,
  confirmSignIn,
  signOut,
  getCurrentUser,
  fetchAuthSession,
} from 'aws-amplify/auth'
import { generateClient } from 'aws-amplify/data'
import Seo from '../components/Seo'
import AssetLibrary from '../components/admin/AssetLibrary'
import { Badge, Button, Card, Input, SectionHeading, Textarea } from '../components/ui'
import { isConfigured } from '../lib/amplify'
import '../styles/global.css'

const EDITOR_GROUPS = ['site-admin', 'blog-admin']

const EMPTY = {
  title: '',
  slug: '',
  date: new Date().toISOString().slice(0, 10),
  dateLabel: '',
  readTime: '3 min',
  excerpt: '',
  bodyMarkdown: '',
}

function slugify(value) {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/* ---------------- sign in ---------------- */

function SignIn({ onSignedIn }) {
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [newPassword, setNewPassword] = React.useState('')
  const [needsNew, setNeedsNew] = React.useState(false)
  const [error, setError] = React.useState(null)
  const [busy, setBusy] = React.useState(false)

  async function submit(event) {
    event.preventDefault()
    setBusy(true)
    setError(null)
    try {
      if (needsNew) {
        await confirmSignIn({ challengeResponse: newPassword })
      } else {
        const res = await signIn({ username: email, password })
        // Staff accounts are created by a site-admin with a temporary password,
        // so this challenge is the normal first-login path, not an edge case.
        if (
          res.nextStep?.signInStep ===
          'CONFIRM_SIGN_IN_WITH_NEW_PASSWORD_REQUIRED'
        ) {
          setNeedsNew(true)
          setBusy(false)
          return
        }
      }
      await onSignedIn()
    } catch (err) {
      setError(err.message || String(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="container page" style={{ maxWidth: 460 }}>
      <SectionHeading
        level={1}
        className="section-heading--size-h2"
        eyebrow="Ātman Yoga"
        title="Espace de rédaction"
      />
      <form className="book-form" onSubmit={submit}>
        {needsNew ? (
          <>
            <p className="prose" style={{ margin: 0 }}>
              Choisissez un nouveau mot de passe pour votre compte.
            </p>
            <Input
              label="Nouveau mot de passe"
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </>
        ) : (
          <>
            <Input
              label="Email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              label="Mot de passe"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </>
        )}
        {error ? (
          <p className="note" style={{ color: 'var(--status-danger)', margin: 0 }}>
            {error}
          </p>
        ) : null}
        <Button type="submit" fullWidth disabled={busy}>
          {busy ? '…' : needsNew ? 'Enregistrer' : 'Se connecter'}
        </Button>
      </form>
    </div>
  )
}

/* ---------------- editor ---------------- */

function PostEditor({ client, post, onDone, canPublish }) {
  const [form, setForm] = React.useState(post || EMPTY)
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState(null)
  const [statusMessage, setStatusMessage] = React.useState(null)
  const [showAssets, setShowAssets] = React.useState(false)
  const bodyRef = React.useRef(null)

  const set = (key) => (event) =>
    setForm((prev) => ({ ...prev, [key]: event.target.value }))

  async function save(status, { close = true } = {}) {
    setBusy(true)
    setError(null)
    try {
      const payload = {
        ...form,
        slug: form.slug || slugify(form.title),
        status: status || form.status || 'DRAFT',
      }
      delete payload.createdAt
      delete payload.updatedAt
      const op = form.id
        ? client.models.Post.update({ ...payload, id: form.id })
        : client.models.Post.create({ ...payload, authorSub: 'self' })
      const { data, errors } = await op
      if (errors?.length) throw new Error(errors[0].message)
      if (close) onDone(data)
      else setForm(data)
      return data
    } catch (err) {
      setError(err.message || String(err))
      return null
    } finally {
      setBusy(false)
    }
  }

  /**
   * Saves first, then hands off to the Lambda. The Lambda re-reads the post
   * from DynamoDB, so an unsaved edit would otherwise publish the previous
   * version silently.
   */
  async function publish() {
    const saved = await save('DRAFT', { close: false })
    if (!saved) return
    setBusy(true)
    setError(null)
    try {
      const { data, errors } = await client.mutations.publishPost({ id: saved.id })
      if (errors?.length) throw new Error(errors[0].message)
      if (!data?.ok) throw new Error(data?.message || 'La publication a échoué.')
      setStatusMessage(data.message)
      onDone(saved)
    } catch (err) {
      setError(err.message || String(err))
    } finally {
      setBusy(false)
    }
  }

  // Images are referenced as asset:<id> and rewritten to a repo-relative path
  // by the publish Lambda, so the draft never depends on a signed URL.
  function insertAsset(asset) {
    const ref = `![${asset.alt}](asset:${asset.id})`
    setForm((prev) => ({
      ...prev,
      bodyMarkdown: `${prev.bodyMarkdown || ''}\n\n${ref}\n`,
    }))
    setShowAssets(false)
    bodyRef.current?.focus()
  }

  return (
    <div>
      <div className="flex-baseline" style={{ marginBottom: 24 }}>
        <h1 className="h2-display">{form.id ? 'Modifier' : 'Nouvel article'}</h1>
        <Button variant="ghost" size="sm" onClick={() => onDone(null)}>
          Retour
        </Button>
      </div>

      <div className="split split-1080">
        <div style={{ display: 'grid', gap: 20 }}>
          <Input label="Titre" value={form.title} onChange={set('title')} />
          <Input
            label="Slug (URL)"
            value={form.slug}
            onChange={set('slug')}
            placeholder={slugify(form.title || '')}
            hint="Minuscules, sans accents, séparés par des tirets."
          />
          <Input label="Date" type="date" value={form.date} onChange={set('date')} />
          <Input
            label="Date affichée"
            value={form.dateLabel}
            onChange={set('dateLabel')}
            placeholder="Mars 2026"
          />
          <Input label="Temps de lecture" value={form.readTime} onChange={set('readTime')} />
          <Textarea label="Chapeau" rows={3} value={form.excerpt} onChange={set('excerpt')} />
          <Textarea
            ref={bodyRef}
            label="Article (Markdown)"
            rows={18}
            value={form.bodyMarkdown}
            onChange={set('bodyMarkdown')}
          />

          <div className="actions">
            <Button variant="secondary" size="sm" onClick={() => setShowAssets((v) => !v)}>
              {showAssets ? 'Masquer la bibliothèque' : 'Insérer une image'}
            </Button>
          </div>

          {showAssets ? (
            <AssetLibrary client={client} canDelete={canPublish} onInsert={insertAsset} />
          ) : null}

          {error ? (
            <p className="note" style={{ color: 'var(--status-danger)' }}>{error}</p>
          ) : null}
          {statusMessage ? (
            <p className="note" style={{ color: 'var(--status-success)' }}>{statusMessage}</p>
          ) : null}

          <div className="actions">
            <Button variant="secondary" disabled={busy} onClick={() => save('DRAFT')}>
              Enregistrer le brouillon
            </Button>
            <Button disabled={busy || !form.id} onClick={publish}>
              Publier
            </Button>
          </div>
          {!form.id ? (
            <p className="note" style={{ margin: 0 }}>
              Enregistrez le brouillon une première fois avant de pouvoir publier.
            </p>
          ) : null}
        </div>

        <aside className="panel">
          <span className="eyebrow">Aperçu</span>
          <h2 className="display-2" style={{ marginTop: 12, fontSize: 'var(--fs-h2)' }}>
            {form.title || 'Titre de l’article'}
          </h2>
          <span className="post-article__rule" />
          {/* Rendered inside .post-body so the preview matches the real
              template's typography exactly. */}
          <div className="post-body" style={{ marginTop: 24 }}>
            <ReactMarkdown>{form.bodyMarkdown || '_Rien à afficher._'}</ReactMarkdown>
          </div>
        </aside>
      </div>
    </div>
  )
}

/* ---------------- shell ---------------- */

function Dashboard({ groups, onSignOut }) {
  const client = React.useMemo(() => generateClient(), [])
  const [view, setView] = React.useState('posts')
  const [posts, setPosts] = React.useState([])
  const [editing, setEditing] = React.useState(null)
  const [error, setError] = React.useState(null)

  const canPublish = groups.some((g) => EDITOR_GROUPS.includes(g))

  const load = React.useCallback(async () => {
    try {
      const { data } = await client.models.Post.list()
      setPosts(data || [])
    } catch (err) {
      setError(err.message || String(err))
    }
  }, [client])

  React.useEffect(() => {
    load()
  }, [load])

  if (editing !== null) {
    return (
      <div className="container page">
        <PostEditor
          client={client}
          post={editing}
          canPublish={canPublish}
          onDone={(saved) => {
            setEditing(null)
            if (saved) load()
          }}
        />
      </div>
    )
  }

  return (
    <div className="container page">
      <div className="flex-baseline" style={{ marginBottom: 32 }}>
        <SectionHeading
          level={1}
          className="section-heading--size-h2"
          eyebrow="Ātman Yoga"
          title="Espace de rédaction"
          style={{ marginBottom: 0 }}
        />
        <span style={{ marginLeft: 'auto' }} className="actions">
          <Button
            variant={view === 'posts' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setView('posts')}
          >
            Articles
          </Button>
          <Button
            variant={view === 'assets' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setView('assets')}
          >
            Images
          </Button>
          <Button variant="ghost" size="sm" onClick={onSignOut}>
            Se déconnecter
          </Button>
        </span>
      </div>

      {error ? (
        <p className="note" style={{ color: 'var(--status-danger)' }}>{error}</p>
      ) : null}

      {view === 'assets' ? (
        <AssetLibrary client={client} canDelete={canPublish} />
      ) : (
        <>
          <div className="actions" style={{ marginBottom: 24 }}>
            <Button onClick={() => setEditing(EMPTY)}>Nouvel article</Button>
          </div>
          <div style={{ display: 'grid', gap: 12 }}>
            {posts.map((post) => (
              <Card key={post.id} padding="20px" onClick={() => setEditing(post)}>
                <div className="flex-baseline">
                  <span style={{ fontSize: 'var(--fs-h4)', color: 'var(--olive-900)' }}>
                    {post.title || '(sans titre)'}
                  </span>
                  <Badge tone={post.status === 'PUBLISHED' ? 'success' : 'neutral'}>
                    {post.status}
                  </Badge>
                  <span className="note" style={{ marginLeft: 'auto' }}>
                    {post.dateLabel}
                  </span>
                </div>
              </Card>
            ))}
            {posts.length === 0 ? (
              <p className="prose">Aucun article pour le moment.</p>
            ) : null}
          </div>
        </>
      )}
    </div>
  )
}

export default function AdminPage() {
  const [state, setState] = React.useState('loading')
  const [groups, setGroups] = React.useState([])

  const check = React.useCallback(async () => {
    if (!isConfigured()) {
      setState('unconfigured')
      return
    }
    try {
      await getCurrentUser()
      const session = await fetchAuthSession()
      const claims = session.tokens?.accessToken?.payload || {}
      setGroups(claims['cognito:groups'] || [])
      setState('in')
    } catch {
      setState('out')
    }
  }, [])

  React.useEffect(() => {
    check()
  }, [check])

  if (state === 'loading') return null

  if (state === 'unconfigured') {
    return (
      <div className="container page">
        <SectionHeading
          level={1}
          className="section-heading--size-h2"
          title="Backend non configuré"
          lead="amplify_outputs.json est absent de cette build. Déployez le backend puis reconstruisez le site."
        />
      </div>
    )
  }

  if (state === 'out') return <SignIn onSignedIn={check} />

  return (
    <Dashboard
      groups={groups}
      onSignOut={async () => {
        await signOut()
        setState('out')
      }}
    />
  )
}

export const Head = () => (
  <Seo title="Espace de rédaction" pathname="/admin/">
    <meta name="robots" content="noindex, nofollow" />
  </Seo>
)
