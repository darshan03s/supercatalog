import Link from 'next/link'

const Header = () => {
  return (
    <header className="h-12 bg-background/60 backdrop-blur-md border-b flex items-center justify-between px-4 sticky top-0 left-0 z-10">
      <Link href={'/'} className="font-bold text-xl">
        SuperCatalog
      </Link>
    </header>
  )
}

export default Header
