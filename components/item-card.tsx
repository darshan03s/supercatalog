import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { CatalogItem } from '@/lib/types'

interface ItemCardProps {
  item: CatalogItem
  index: number
}

export function ItemCard({ item, index }: ItemCardProps) {
  return (
    <Link href={`/item/${index}`}>
      <Card className="h-full transition-shadow hover:shadow-lg p-0">
        <div className="relative aspect-16/10 w-full overflow-hidden rounded-t-xl">
          <Image
            src={item.image}
            alt={item.itemname}
            fill
            priority
            className="object-cover transition-transform duration-300 hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
        <CardHeader>
          <CardTitle className="line-clamp-1">{item.itemname}</CardTitle>
        </CardHeader>
        <CardContent className="py-4">
          <div className="flex flex-wrap gap-1.5">
            {item.itemprops.slice(0, 3).map((prop) => (
              <Badge key={prop.label} variant="secondary" className="text-xs">
                {prop.label}: {prop.value}
              </Badge>
            ))}
            {item.itemprops.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{item.itemprops.length - 3} more
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
