import * as React from 'react'
import { list, uploadData, getUrl, remove } from 'aws-amplify/storage'
import { Badge, Button, Card, Input } from '../ui'

const PREFIX = 'blog-assets/'

/**
 * The shared asset library. Contributors upload and reuse; only editors can
 * delete, matching the storage rules — a contributor archives instead.
 */
export default function AssetLibrary({ client, canDelete, onInsert }) {
  const [assets, setAssets] = React.useState([])
  const [urls, setUrls] = React.useState({})
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState(null)
  const [pendingAlt, setPendingAlt] = React.useState('')
  const fileRef = React.useRef(null)

  const load = React.useCallback(async () => {
    setError(null)
    try {
      const { data } = await client.models.Asset.list()
      const live = (data || []).filter((a) => !a.archived)
      setAssets(live)
      const next = {}
      await Promise.all(
        live.map(async (a) => {
          try {
            const { url } = await getUrl({ path: a.s3Key })
            next[a.id] = url.toString()
          } catch {
            /* a missing object should not break the whole grid */
          }
        })
      )
      setUrls(next)
    } catch (err) {
      setError(err.message || String(err))
    }
  }, [client])

  React.useEffect(() => {
    load()
  }, [load])

  async function onUpload(event) {
    const file = event.target.files?.[0]
    if (!file) return
    if (!pendingAlt.trim()) {
      setError('Décrivez l’image (texte alternatif) avant de l’envoyer.')
      event.target.value = ''
      return
    }
    setBusy(true)
    setError(null)
    try {
      const key = `${PREFIX}${Date.now()}-${file.name.replace(/[^\w.-]/g, '_')}`
      await uploadData({ path: key, data: file, options: { contentType: file.type } }).result

      const { errors } = await client.models.Asset.create({
        s3Key: key,
        filename: key.split('/').pop(),
        contentType: file.type,
        sizeBytes: file.size,
        alt: pendingAlt.trim(),
        uploadedBySub: 'self',
        uploadedAt: new Date().toISOString(),
        archived: false,
      })
      if (errors?.length) throw new Error(errors[0].message)

      setPendingAlt('')
      if (fileRef.current) fileRef.current.value = ''
      await load()
    } catch (err) {
      setError(err.message || String(err))
    } finally {
      setBusy(false)
    }
  }

  async function onRemove(asset) {
    setBusy(true)
    try {
      if (canDelete) {
        await remove({ path: asset.s3Key })
        await client.models.Asset.delete({ id: asset.id })
      } else {
        // Contributors cannot delete from S3 — archive hides it from the picker
        // and a blog-admin reaps the object later.
        await client.models.Asset.update({ id: asset.id, archived: true })
      }
      await load()
    } catch (err) {
      setError(err.message || String(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div>
      <Card padding="24px" style={{ marginBottom: 24 }}>
        <h2 className="h3-display">Ajouter une image</h2>
        <p className="note" style={{ margin: '8px 0 16px' }}>
          Le texte alternatif est obligatoire : il est lu par les lecteurs
          d’écran et affiché si l’image ne charge pas.
        </p>
        <Input
          label="Texte alternatif"
          value={pendingAlt}
          onChange={(e) => setPendingAlt(e.target.value)}
          placeholder="Caroline en posture de l’arbre, dans la salle d’Auderghem"
        />
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={onUpload}
          disabled={busy}
          style={{ marginTop: 16 }}
        />
      </Card>

      {error ? (
        <p className="note" style={{ color: 'var(--status-danger)' }}>{error}</p>
      ) : null}

      <div className="grid-cards-sm">
        {assets.map((asset) => (
          <Card key={asset.id} padding="0">
            {urls[asset.id] ? (
              <img
                src={urls[asset.id]}
                alt={asset.alt}
                style={{ width: '100%', height: 140, objectFit: 'cover' }}
              />
            ) : (
              <div className="video-thumb" style={{ background: 'var(--sand-200)' }} />
            )}
            <div style={{ padding: '14px 16px 18px' }}>
              <p className="note" style={{ margin: 0, wordBreak: 'break-all' }}>
                {asset.filename}
              </p>
              <p style={{ margin: '6px 0 12px', fontSize: 'var(--fs-caption)' }}>
                {asset.alt}
              </p>
              <div className="actions">
                {onInsert ? (
                  <Button size="sm" onClick={() => onInsert(asset)}>
                    Insérer
                  </Button>
                ) : null}
                <Button variant="ghost" size="sm" onClick={() => onRemove(asset)}>
                  {canDelete ? 'Supprimer' : 'Archiver'}
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {assets.length === 0 ? (
        <p className="prose">Aucune image dans la bibliothèque pour le moment.</p>
      ) : null}
    </div>
  )
}
