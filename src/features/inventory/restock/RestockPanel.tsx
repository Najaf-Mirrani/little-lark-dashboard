import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
  type SyntheticEvent,
} from 'react'
import { Button } from '@/components/ui/Button'
import { IconButton } from '@/components/ui/IconButton'
import { InputField } from '@/components/ui/InputField'
import { ProductThumbnail } from '@/features/inventory/products/ProductThumbnail'
import { Select } from '@/components/ui/Select'
import { StatTile } from '@/components/ui/StatTile'
import type { Product } from '@/data/products'
import { DEFAULT_SUPPLIER_ID, suppliers } from '@/data/suppliers'
import styles from './RestockPanel.module.css'

const WEEKS_IN_PERIOD = 4

const supplierOptions = suppliers.map((supplier) => ({
  value: supplier.id,
  label: supplier.delivery ? `${supplier.name} · ${supplier.delivery}` : supplier.name,
}))

interface RestockPanelProps {
  /** The product to restock. Kept while the panel slides out, so set `open` to close. */
  product?: Product
  open: boolean
  onClose: () => void
}

/**
 * Figma "Side panel · Restock product" (7:165): a modal native <dialog> (DECISIONS L3) that
 * slides in from the right. The browser makes the page inert, keeps focus inside, closes on
 * Esc and returns focus to the row that opened it. A scrim click closes it too, and so does
 * Place reorder (no real ordering).
 */
export function RestockPanel({ product, open, onClose }: RestockPanelProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      // Start in the quantity field (focused in Figma), its value selected to retype. Not on
      // touch screens, where that would pop the keyboard over the panel straight away.
      if (window.matchMedia('(pointer: fine)').matches) {
        dialog.querySelector<HTMLInputElement>('input')?.select()
      }
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  // The page can't scroll while the panel is open (see the CSS). If it had a scrollbar, keep
  // that space reserved, so the page doesn't widen and shift under the panel.
  useEffect(() => {
    const page = document.documentElement
    if (!open || page.scrollHeight <= page.clientHeight) return
    page.style.scrollbarGutter = 'stable'
    return () => {
      page.style.scrollbarGutter = ''
    }
  }, [open])

  /**
   * The browser sends `close` a moment after the dialog closes. If another row has reopened the
   * panel by then, the event is out of date.
   */
  function handleClose(event: SyntheticEvent<HTMLDialogElement>) {
    if (!event.currentTarget.open) onClose()
  }

  /** A click on the dialog element itself (not its content) is a click on the scrim. */
  function closeOnScrimClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.panel}
      aria-labelledby="panel-title"
      aria-describedby="panel-desc"
      onClose={handleClose}
      onClick={closeOnScrimClick}
    >
      {/* Keyed so the form starts fresh for each product. */}
      {product && <RestockForm key={product.sku} product={product} onDone={onClose} />}
    </dialog>
  )
}

interface RestockFormProps {
  product: Product
  onDone: () => void
}

function RestockForm({ product, onDone }: RestockFormProps) {
  const [quantity, setQuantity] = useState(String(product.suggestedOrder))
  const [supplierId, setSupplierId] = useState(DEFAULT_SUPPLIER_ID)
  const [showError, setShowError] = useState(false)

  // Whole number of at least 1 (DECISIONS D10).
  const valid = /^\d+$/.test(quantity.trim()) && Number(quantity) >= 1
  const error = showError && !valid ? 'Enter a quantity of at least 1.' : undefined

  function placeReorder(event: FormEvent) {
    event.preventDefault()
    if (!valid) {
      setShowError(true)
      return
    }
    onDone()
  }

  return (
    <form className={styles.form} onSubmit={placeReorder} noValidate>
      <header className={styles.header}>
        <ProductThumbnail
          name={product.name}
          category={product.category}
          tone={product.thumbnailTone}
          size="lg"
        />
        <div className={styles.headerText}>
          <p className={`text-caption ${styles.meta}`}>
            SKU {product.sku} · {product.category} · {product.ageRange}
          </p>
          <h2 id="panel-title" className="text-heading-panel">
            {product.name}
          </h2>
          <p id="panel-desc" className={`text-small ${styles.description}`}>
            Order more stock from the supplier.
          </p>
        </div>
        <IconButton icon="x" label="Close" className={styles.close} onClick={onDone} />
      </header>

      <div className={styles.body}>
        <div className={styles.tiles}>
          <StatTile label="In stock" value={product.stock} />
          <StatTile
            label="Sold, last 4 weeks"
            value={product.soldLast4Weeks}
            caption={`About ${Math.round(product.soldLast4Weeks / WEEKS_IN_PERIOD)} a week`}
          />
        </div>
        <InputField
          label="Quantity to order"
          suffix="units"
          helper={`Suggested: ${product.suggestedOrder} units.`}
          error={error}
          inputMode="numeric"
          autoComplete="off"
          value={quantity}
          onChange={(event) => setQuantity(event.target.value)}
        />
        <Select
          label="Supplier"
          icon="truck"
          options={supplierOptions}
          value={supplierId}
          onChange={setSupplierId}
        />
      </div>

      <footer className={styles.footer}>
        <Button variant="secondary" onClick={onDone}>
          Cancel
        </Button>
        <Button variant="primary" type="submit">
          Place reorder
        </Button>
      </footer>
    </form>
  )
}
