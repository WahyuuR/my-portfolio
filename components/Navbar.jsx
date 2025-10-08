import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from "@/components/ui/navigation-menu"

export default function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 border-b border-gray-800 bg-gray-900/80 backdrop-blur">
            <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                <h1 className="text-xl font-bold text-white">Wahyu<span className="text-blue-400">Dev</span></h1>
                <NavigationMenu>
                    <NavigationMenuList className="flex gap-6">
                        {["Home", "About", "Projects", "Contact"].map((item) => (
                            <NavigationMenuItem key={item}>
                                <NavigationMenuLink href={`#${item.toLowerCase()}`} className="text-gray-300 hover:text-white transition">
                                    {item}
                                </NavigationMenuLink>
                            </NavigationMenuItem>
                        ))}
                    </NavigationMenuList>
                </NavigationMenu>
            </div>
        </nav>
    )
}
