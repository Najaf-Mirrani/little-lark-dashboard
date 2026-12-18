import { Avatar } from '@/components/ui/Avatar'
import { Icon } from '@/components/ui/Icon'
import { stockSummary, store } from '@/data/dashboard'
import { NavItem } from './NavItem'
import styles from './Sidebar.module.css'

/**
 * Figma "Sidebar" (5:189). Only Inventory exists; the other links are visual only
 * (out of scope, DECISIONS D15).
 */
export function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <span className={styles.logo} aria-hidden="true">
          <Icon name="smile" size={18} />
        </span>
        <div>
          <p className="text-heading-card">{store.name}</p>
          <p className={`text-caption ${styles.location}`}>{store.location}</p>
        </div>
      </div>

      <nav aria-label="Main" className={styles.nav}>
        <p id="nav-store" className={`text-overline ${styles.sectionLabel}`}>
          Store
        </p>
        <ul aria-labelledby="nav-store" className={styles.list}>
          <li>
            <NavItem icon="layout-dashboard" label="Overview" href="#overview" iconTone="primary" />
          </li>
          <li>
            <NavItem
              icon="package"
              label="Inventory"
              href="/"
              active
              count={stockSummary.lowStock}
              countLabel="low-stock products"
            />
          </li>
          <li>
            <NavItem icon="shopping-bag" label="Orders" href="#orders" />
          </li>
        </ul>

        <ul className={`${styles.list} ${styles.bottomList}`}>
          <li>
            <NavItem icon="settings" label="Settings" href="#settings" />
          </li>
        </ul>
      </nav>

      <div className={styles.account}>
        <Avatar initials={store.user.initials} />
        <div className={styles.accountName}>
          <p className="text-body-medium">{store.user.name}</p>
          <p className={`text-caption ${styles.role}`}>{store.user.role}</p>
        </div>
        <button type="button" className={styles.accountMenu} aria-label="Account options">
          <Icon name="more-horizontal" size={18} />
        </button>
      </div>
    </aside>
  )
}
