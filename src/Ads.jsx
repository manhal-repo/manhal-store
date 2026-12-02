
import { useEffect, useState } from 'react'

const APPS = [
  {
    id: 'printer',
    name: 'Universal Printer',
    subtitle: 'اكتشف تطبيق Universal Printer',
    description: 'حمّل التطبيق واستمتع بخدمات الطباعة.',
    url: 'https://play.google.com/store/apps/details?id=com.devbelmel.universalprinter',
    icon: '🖨️',
  },
  {
    id: 'baqati',
    name: 'Baqati',
    subtitle: 'اكتشف تطبيق Baqati',
    description: 'اكتشف تطبيق باقاتي وحمّله الآن.',
    url: 'https://play.google.com/store/apps/details?id=com.devbelmel.baqati',
    icon: '📱',
  },
]

// اختيار تطبيق عشوائي
function getRandomApp() {
  return APPS[Math.floor(Math.random() * APPS.length)]
}

// وحدة الإعلان الترويجي
export function AdSlot({ onStatus, style }) {
  const [app] = useState(getRandomApp)

  useEffect(() => {
    onStatus?.('filled')
  }, [])

  return (
    <a
      href={app.url}
      target="_blank"
      rel="noopener noreferrer"
      className="promo-ad"
      style={style}
    >
      <span className="promo-icon">{app.icon}</span>
      <div className="promo-content">
        <strong>{app.name}</strong>
        <span>{app.description}</span>
        <span className="promo-link">عرض في Google Play ↗</span>
      </div>
    </a>
  )
}

// الإعلان الثابت
export function Banner() {
  return (
    <div className="banner">
      <AdSlot style={{ minHeight: 70 }} />
    </div>
  )
}

// الإعلان المنبثق
export function Interstitial({ title, onDone, onCancel }) {
  const [left, setLeft] = useState(5)
  const [app] = useState(getRandomApp)

  useEffect(() => {
    if (left <= 0) return

    const timer = setTimeout(() => {
      setLeft(n => n - 1)
    }, 1000)

    return () => clearTimeout(timer)
  }, [left])

  return (
    <div className="overlay">
      <div className="modal">
        <h3>{title}</h3>

        <div className="promo-popup">
          <span className="promo-icon">{app.icon}</span>

          <h3>{app.name}</h3>
          <p>{app.description}</p>

          <a
            className="btn"
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            عرض التطبيق في Google Play
          </a>
        </div>

        {left > 0 && (
          <p className="muted">
            يمكنك المتابعة بعد {left} ثانية
          </p>
        )}

        <div className="actions">
          {left === 0 && (
            <button className="btn" onClick={onDone}>
              متابعة
            </button>
          )}

          {onCancel && (
            <button className="btn ghost" onClick={onCancel}>
              إلغاء
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
