import React from 'react'
import { ChevronDown } from 'lucide-react'
import Link from "next/link";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  HeartIcon,
  ChurchIcon,
  ShieldPlusIcon,
  UsersIcon,
  ActivityIcon,
  ScrollTextIcon,
} from "lucide-react"

const Navmenu = () => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <span className="flex items-center cursor-pointer transition text-start text-gray-600 dark:text-gray-300 hover:text-primary relative after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full">
            Categories
          <ChevronDown className="h-[1.2rem] w-[1.2rem] scale-90 rotate-0 transition-all dark:text-gray-300 hover:-rotate-180" />
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuItem>
          <HeartIcon className="text-gray-600 dark:text-gray-300 hover:text-primary" />  
          <Link className="hover:text-primary" href={`/tag/love`}>Love</Link>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <UsersIcon className="text-gray-600 dark:text-gray-300 hover:text-primary" />
          <Link className="hover:text-primary" href={`/tag/family`}>Family</Link>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <ShieldPlusIcon className="text-gray-600 dark:text-gray-300 hover:text-primary" />
          <Link className="hover:text-primary" href={`/tag/health`}>Health</Link>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <ChurchIcon className="text-gray-600 dark:text-gray-300 hover:text-primary" />
          <Link className="hover:text-primary" href={`/tag/faith`}>Faith</Link>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <ActivityIcon className="text-gray-600 dark:text-gray-300 hover:text-primary" />
          <Link className="hover:text-primary" href={`/tag/life`}>Life</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <ScrollTextIcon className="text-gray-600 dark:text-gray-300 hover:text-primary" />
          <Link className="hover:text-primary" href={`/tag/quotes`}>Quotes</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default Navmenu