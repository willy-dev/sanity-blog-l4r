
export default {
    name: 'blog',
    type: 'document',
    title: 'Blog',
    fields: [
        {
            name: 'title',
            type: 'string',
            title: 'Title of blog article',
        },
        {
            name: 'slug',
            type: 'slug',
            title: 'Slug of your blog article',
            options: {
                source: 'title',
                maxLength: 96,
            },
        },
        {
            name: 'titleImage',
            type: 'image',
            title: 'Title Image',
        },
        {
            name: 'smallDescription',
            type: 'text',
            title: 'Small Description of your blog article',
        },
        {
            name: 'tags',
            type: 'array',
            title: 'Tags of your blog article',
            of: [
                {
                    type: 'string'
                }
            ],
            options: {
                layout: 'tags'
            }
        },
        {
            name: 'content',
            type: 'array',
            title: 'Content',
            of: [
              {
                type: 'block',
              },
            ],
        },
        {
            name: 'tagCategories',
            title: 'Tag Categories',
            type: 'array',
            of: [
                {
                    type: 'reference',
                    to: [{type: 'tag'}],
                }
            ],
        }
    ],
}