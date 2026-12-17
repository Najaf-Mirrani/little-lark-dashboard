import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { InventoryPage } from '@/features/inventory/InventoryPage'

export function App() {
  return (
    <DashboardLayout>
      <InventoryPage />
    </DashboardLayout>
  )
}
