import type { ReactNode } from 'react'
import { AppBar } from './AppBar'
import { Sidebar } from './Sidebar'
import styles from './DashboardLayout.module.css'

/**
 * App shell. Desktop (Figma 01, 6:3): 12px inset around a sticky sidebar and the main
 * column. Below 1280px (Figma 03, 14:921): a sticky app bar over one column of content.
 */
export function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <div className={styles.appBar}>
        <AppBar />
      </div>
      <div className={styles.sidebar}>
        <Sidebar />
      </div>
      <main className={styles.main}>{children}</main>
    </div>
  )
}
