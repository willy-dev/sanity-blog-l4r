import Image from "next/image";
import { client, urlFor } from "./lib/sanity";
import { simpleBlogCard } from "./lib/interface";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Header from "./components/Header";




async function getData() { 
  const query = `
  *[_type == 'blog'] | order(_createdAt asc){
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
  }[0..199]`; 

  const data = await client.fetch(query);
  return data;
}

export const revalidate = 60; // Revalidate every 60 seconds

export default async function Home() {
  const data: simpleBlogCard[] = await getData();

  return (
    <div>
      <Header />
      <div className="grid grid-cols-1 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 mt-8 gap-6 mb-24">
        {data.map((post, idx) => (
          <Card key={idx} className="hover:border-black rounded-t-lg transition-colors pt-0">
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
                {post.tags.map((tag, tagIdx) => (
                  <span key={tagIdx} className="text-xs bg-gray-200 dark:bg-primary/35 px-2 py-1 rounded mr-2">
                    <Link href={`/tag/${tag}`} className="hover:text-primary">{tag}</Link>
                  </span>
                ))}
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
          
          
        ))}
      </div>
    </div>
  );
}
