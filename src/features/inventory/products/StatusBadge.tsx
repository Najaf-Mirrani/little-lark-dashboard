import { getStockStatus, STOCK_STATUS_LABEL, type StockStatus } from '@/lib/stockStatus'
import { Badge, type BadgeTone, type MeterLevel } from '@/components/ui/Badge'

const TONE: Record<StockStatus, BadgeTone> = {
  'in-stock': 'success',
  'low-stock': 'warning',
  'out-of-stock': 'danger',
}

const METER: Record<StockStatus, MeterLevel> = {
  'in-stock': 3,
  'low-stock': 1,
  'out-of-stock': 0,
}

interface StatusBadgeProps {
  stock: number
  className?: string
}

/** Stock status badge: derives In stock / Low stock / Out of stock from the stock count. */
export function StatusBadge({ stock, className }: StatusBadgeProps) {
  const status = getStockStatus(stock)
  return (
    <Badge tone={TONE[status]} meter={METER[status]} className={className}>
      {STOCK_STATUS_LABEL[status]}
    </Badge>
  )
}
