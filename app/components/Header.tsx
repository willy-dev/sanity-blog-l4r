import React from 'react'
import Link from "next/link";
import Navmenu from './navMenu';

interface Props {
    title: string;
    tags?: boolean;
}

const Header = ({ title = '', tags = false }: Props) => {
  return (
    <div>
        <div>
        <h2 className="mt-8 text-3xl font-bold text-start">
          The Love For Real Blog
        </h2>
        <p className="mt-2 text-start text-gray-600 dark:text-gray-300">
          Explore articles on love, healing, chasing your dreams and spirituality.
        </p>
      </div>

      {tags && (
        <div className="mt-4 flex flex-col items-center space-x-2">
            <Link href={`/tag`} className='text-xl uppercase hover:text-primary'>#Topics</Link>
            <h1 className="text-lg font-bold capitalize mt-1">{title}</h1>
        </div>
      )}
      <div>
        <ul className="flex flex-row justify-start space-x-8 mt-16 mx-1.5">
          <li className="text-start text-gray-600 dark:text-gray-300 relative after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full">
            <Link href="/" className="hover:text-primary">All</Link>
          </li>
          <li className="text-start text-gray-600 dark:text-gray-300 relative after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full">
            <Link href={`/tag`} className="hover:text-primary">Topics</Link>
          </li>
          <li className="text-start text-gray-600 dark:text-gray-300 relative after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full">
            <Link href="#" className="hover:text-primary">About Us</Link>
          </li>
          <li className="text-start text-gray-600 dark:text-gray-300 relative after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full">
            <Navmenu />
          </li>
        </ul>
        <hr className="border-gray-300 dark:border-gray-700 mt-0" />
      </div>
      
    </div>
  )
}

export default Header