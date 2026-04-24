import { ItemCard } from '@/components/item-card'
import type { CatalogItem } from '@/lib/types'
import catalogData from '@/data.json'
import { TextAnimate } from '@/components/ui/text-animate'
import { Highlighter } from '@/components/ui/highlighter'

const CATEGORY_ORDER = ['Cars', 'Phones', 'Bikes', 'Computers'] as const

function groupByCategory(items: CatalogItem[]): Record<string, CatalogItem[]> {
  return items.reduce<Record<string, CatalogItem[]>>((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = []
    }
    acc[item.category].push(item)
    return acc
  }, {})
}

export default function HomePage() {
  const items = catalogData as CatalogItem[]
  const grouped = groupByCategory(items)

  const categories = [
    ...CATEGORY_ORDER.filter((c) => grouped[c]),
    ...Object.keys(grouped).filter(
      (c) => !CATEGORY_ORDER.includes(c as (typeof CATEGORY_ORDER)[number])
    )
  ]

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl">Product Catalog</h1>

      <div className="space-y-10">
        {categories.map((category) => {
          const categoryItems = grouped[category]
          return (
            <section key={category} className="space-y-4">
              <div className="flex items-center justify-center">
                <Highlighter action="underline" color="#FF9800">
                  <TextAnimate
                    animation="blurInUp"
                    by="character"
                    once
                    className="text-xl font-semibold tracking-tight sm:text-2xl"
                  >
                    {category}
                  </TextAnimate>
                </Highlighter>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {categoryItems.map((item) => {
                  const globalIndex = items.indexOf(item)
                  return <ItemCard key={globalIndex} item={item} index={globalIndex} />
                })}
              </div>
            </section>
          )
        })}
      </div>
    </main>
  )
}
