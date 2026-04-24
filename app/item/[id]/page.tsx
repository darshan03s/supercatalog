import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import type { CatalogItem } from '@/lib/types'
import catalogData from '@/data.json'
import { ArrowLeft } from 'lucide-react'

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
      <Link href="/">
        <Button variant="ghost" className="mb-6 gap-2 px-2">
          <ArrowLeft className="size-4" />
          Back to Catalog
        </Button>
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Image section */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl ring-1 ring-foreground/10">
          <Image
            src={item.image}
            alt={item.itemname}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Details section */}
        <div className="flex flex-col gap-6">
          <div>
            <Badge variant="secondary" className="mb-3">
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
