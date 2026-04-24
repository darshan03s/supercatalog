import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import type { CatalogItem } from '@/lib/types'
import catalogData from '@/data.json'
import BackButton from '@/components/back-button'

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function ItemDetailPage({ params }: PageProps) {
  const { id } = await params
  const items = catalogData as CatalogItem[]
  const index = parseInt(id, 10)

  if (isNaN(index) || index < 0 || index >= items.length) {
    notFound()
  }

  const item = items[index]

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Back navigation */}
      <BackButton />

      <div className="flex flex-col gap-8">
        {/* Image section */}
        <div className="w-full flex justify-center bg-muted rounded-md p-4">
          <Image
            src={item.image}
            alt={item.itemname}
            width={800}
            height={600}
            className="h-auto w-auto max-h-125 object-contain"
            sizes="(min-width: 344px) 1600px, (max-width: 768px) 1800px, 800px"
          />
        </div>

        {/* Details section */}
        <div className="flex flex-col gap-6">
          <div>
            <Badge variant="default" className="mb-3">
              {item.category}
            </Badge>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
              {item.itemname}
            </h1>
          </div>

          {/* Properties */}
          <Card>
            <CardContent className="divide-y">
              {item.itemprops.map((prop) => (
                <div
                  key={prop.label}
                  className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                >
                  <span className="text-sm font-medium text-muted-foreground">{prop.label}</span>
                  <span className="text-sm font-semibold">{prop.value}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  )
}

export async function generateStaticParams() {
  const items = catalogData as CatalogItem[]
  return items.map((_, index) => ({ id: String(index) }))
}
