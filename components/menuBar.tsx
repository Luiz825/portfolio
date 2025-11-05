import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar"
import Link from "next/link"


export default function MenuBar(){
return(
    <>
    <nav className="flex sticky top-0 items-start justify-center dark:bg-black pt-4 pb-4">
<Menubar className="rounded-xl shadow-lg px-8 py-4 flex gap-x-8">
  <MenubarMenu >
    <Link href="/">
    <MenubarTrigger >Home</MenubarTrigger>
    </Link>
    </MenubarMenu>
    <MenubarMenu>
    <Link href="/about">
    <MenubarTrigger>About</MenubarTrigger>
    </Link>
  </MenubarMenu>
    <MenubarMenu>
    <Link href="/contact">
    <MenubarTrigger>Contact</MenubarTrigger>
    </Link>

    </MenubarMenu>
</Menubar>
</nav>
</>
)
}