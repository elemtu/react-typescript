import { useMemo } from 'react'
import type { NavItemType } from '../types/headerTypes'

export default function useNavItems(categories: string[] = []): NavItemType[] {
  return useMemo(() => {
    if (!categories || categories.length === 0) return []
    return categories.map((cat, idx) => ({
      id: idx,
      label: cat,
      path: `/category/${encodeURIComponent(cat)}`,
    }))
  }, [JSON.stringify(categories)])
}
