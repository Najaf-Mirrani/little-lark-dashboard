import type { ReactNode } from 'react'
import { Sidebar } from './Sidebar'
import styles from './DashboardLayout.module.css'

/**
 * App shell (Figma 01, 6:3): 12px inset around a sticky sidebar and the main column.
 * Below 1280px the sidebar is hidden; the mobile app bar arrives in PLAN step 9.
 */
export function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <div className={styles.sidebar}>
        <Sidebar />
      </div>
      <main className={styles.main}>{children}</main>
    </div>
  )
}
