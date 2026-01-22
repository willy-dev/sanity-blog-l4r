import { PortableText } from "next-sanity";
import { fullBlog } from "../../lib/interface";
import { client, urlFor } from "../../lib/sanity";
import Image from "next/image";
import Link from "next/link";

async function getData(slug: string) {
    const query = `
    *[_type == 'blog' && slug.current == '${slug}'] {
        "currentSlug": slug.current,
        title,
        content,
        titleImage,
        tagCategories[]-> {
            _id,
            slug,
            name
        }
    }[0]`;

    const data = await client.fetch(query);
    return data;
}

export const revalidate = 60; // Revalidate every 60 seconds

export default async function BlogArticle({params}: {params: Promise<{slug: string}>}) {

    const data: fullBlog = await getData((await params).slug);
    
    return (
       <div className="mt-8 flex flex-col items-center">
        <h1>
            <span className="block text-base text-center text-primary font-semibold tracking-wide uppercase">
                Irene Michuki - Blog
            </span>
            <span className="mt-4 block text-3xl text-center leading-8 font-bold tracking-tight sm:text-4xl">
                {data.title}
            </span>
        </h1>
        <div className="mt-10">
            {data?.tagCategories?.map((category) => (
                <span key={category?._id} className="text-xs bg-gray-200 dark:bg-primary/35 px-2 py-1 rounded mr-2">
                    <Link key={category?._id} href={`/tag/${category?.slug.current}`}>
                        <span>{category?.name}</span>
                    </Link> 
                </span>
            ))}
            </div>
        <Image src={urlFor(data.titleImage).url()} alt="titleImage" width={640} height={640} priority className="rounded-lg mt-8 border" />
        <div className="mt-14 mb-24 max-w-2xl m-auto text-justify prose prose-blue prose-headings:my-5 prose-headings:text-2xl prose-p:leading-relaxed prose-li:list-disc prose-li:leading-7 prose-li:ml-4 prose-lg dark:prose-invert prose-li:marker:text-primary">
            <PortableText value={data.content} />
        </div>
       </div> 
    );
}