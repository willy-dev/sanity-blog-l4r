import React from 'react'
import { client, urlFor } from '../lib/sanity';
import { tagCategory } from '../lib/interface';
import Header from '../components/Header';
import Link from 'next/link';

async function getAllTags() {
    const query = `
    *[_type == 'tag'] | order(_createdAt asc){
      _id,
      slug,
      name,
      "postCount":  count(*[_type == "blog" && references("tags", ^._id)])
  }`; 

    const tags = await client.fetch(query);
    return tags;
}

export const revalidate = 60; // Revalidate every 60 seconds

const page = async () => {
  const tags: tagCategory[] = await getAllTags();

  return (
    <div>
        <Header name="Tags" tags />
        <div>
            {tags?.length > 0 && tags?.map((tag) => (
                <Link key={tag._id} href={`/tag/${tag.slug.current}`}>
                   <div className='mt-5 mb-2 p-2 text-lg sentencecase dark:bg-gray-950 border dark:border-gray-800 hover:text-primary hover:border-primary/50 dark:hover:border-primary/50 rounded-sm transition'>
                    #{tag.name} ({tag?.postCount})
                   </div> 
                </Link>
            ))}
        </div>
    </div>
  )
}

export default page