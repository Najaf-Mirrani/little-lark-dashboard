import { Icon } from '@/components/ui/Icon'
import { IconButton } from '@/components/ui/IconButton'
import { store } from '@/data/dashboard'
import styles from './AppBar.module.css'

/**
 * Figma "App bar (sticky)" (14:922), shown below 1280px instead of the sidebar. The menu
 * button is visual only (DECISIONS D15) but still has a name and its states.
 */
export function AppBar() {
  return (
    <header className={styles.appBar}>
      <IconButton icon="menu" label="Open menu" aria-haspopup="true" />
      <span className={styles.logo} aria-hidden="true">
        <Icon name="smile" size={16} />
      </span>
      <p className="text-heading-card">{store.name}</p>
    </header>
  )
}
