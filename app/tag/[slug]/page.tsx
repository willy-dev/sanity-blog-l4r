import Header from '@/app/components/Header'
import React from 'react'
import { client, urlFor } from "../../lib/sanity";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import Image from 'next/image';
import { simpleBlogCard, tagCategory } from '@/app/lib/interface';


async function getPostsByTag(tag: string) {
    const query = `
    *[_type == "blog" &&
         references(*[_type == "tag" && slug.current == "${tag}"]._id)
     ]{
        title,
        smallDescription,
        "currentSlug": slug.current,
        titleImage,
        tags,
        tagCategories[]-> {
        _id,
        slug,
        name
      }
    }`;

    const posts = await client.fetch(query);
    return posts;
}

async function getPostsForTag(tag: string) {
    const query = `
    *[_type == "blog" &&
         references(*[_type == "tag" && slug.current == "${tag}"]._id)
     ]{
        title,
        smallDescription,
        "currentSlug": slug.current,
        titleImage,
        tags,
        tagCategories[]-> {
        _id,
        slug,
        name
      }
    }`;

    const tagName = await client.fetch(query);
    return tagName;
}

export const revalidate = 60; // Revalidate every 60 seconds

const page = async ({params}: {params: Promise<{slug: string}>}) => {
    const posts: Array<simpleBlogCard> = await getPostsByTag((await params).slug);
    const tagName: Array<tagCategory> = await getPostsForTag((await params).slug);
    
  return (
    <div>
        <Header title={`${(await params).slug}`} tags />
        <div className='grid grid-cols-1 md:grid-cols-3 sm:grid-cols-2 mt-8 gap-6 mb-24'>
            {posts?.length > 0 && tagName?.length > 0 ? (
                 posts?.map((post) =>
                     tagName?.find(tag => tag?._id === post?.tagCategories?._id) && (
                        
                        <Card key={post?.tagCategories?._id} className="hover:border-black rounded-t-lg transition-colors pt-0">
                            <Image
                                src={urlFor(post.titleImage).url()}
                                alt="image"
                                width={500}
                                height={500}
                                className="rounded-t-lg h-50 object-cover"
                                />
                                <CardContent className="mt-5">
                                <h3 className="text-lg line-clamp-2 font-bold">{post.title}</h3>
                                <p className="text-sm line-clamp-2 mt-2 text-gray-600 dark:text-gray-300">{post.smallDescription}</p>
                                <div className="mt-2">
                                    {post?.tagCategories.map((tags) => (
                                    <span key={tags?._id} className="text-xs bg-gray-200 dark:bg-primary/35 px-2 py-1 rounded mr-2">
                                        <Link href={`/tag/${tags.slug.current}`} className="hover:text-primary">{tags?.name}</Link>
                                    </span>
                                    ))
                                    }
                                </div>                                
                                {/*<div>
                                    {post?.tagCategories?.map((category) => (
                                    <span key={category?._id} className="text-xs bg-gray-200 dark:bg-primary/35 px-2 py-1 rounded mr-2">
                                        {category?.name}
                                    </span>
                                    ))}
                                </div>*/}
                                </CardContent>
                                <div className="flex justify-center">
                                <Button asChild className="w-[90%] mt-3">
                                    <Link href={`/blog/${post.currentSlug}`}>Read More</Link>
                                </Button>
                                </div>
                        </Card>
            ))
        
            ) : (
                <div className='col-span-3'>
                    <p className='mt-10 text-center text-gray-600 dark:text-gray-300'>No posts found for this tag.</p>
                </div>
            )}
                
        </div>
    </div>
  )
}

export default page