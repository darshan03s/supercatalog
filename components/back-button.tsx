'use client'

import { useRouter } from 'next/navigation'
import { Button } from './ui/button'
import { ArrowLeft } from 'lucide-react'

const BackButton = () => {
  const router = useRouter()

  return (
    <Button variant="ghost" className="mb-6 gap-2 px-2" onClick={() => router.back()}>
      <ArrowLeft />
      Back to Catalog
    </Button>
  )
}

export default BackButton
