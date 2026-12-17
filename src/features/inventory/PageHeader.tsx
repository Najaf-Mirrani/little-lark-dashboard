import { store } from '@/data/dashboard'
import styles from './PageHeader.module.css'

/** Figma "Page header" (6:183): h1 + subtitle, gap 2. */
export function PageHeader() {
  return (
    <header className={styles.header}>
      <h1 className="text-heading-page">Inventory</h1>
      <p className={`text-small ${styles.subtitle}`}>
        {store.productCount} products · <span className={styles.desktopOnly}>Last synced</span>
        <span className={styles.mobileOnly}>Synced</span> today at {store.lastSynced}
      </p>
    </header>
  )
}
