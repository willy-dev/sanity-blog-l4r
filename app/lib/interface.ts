export interface simpleBlogCard {
    title: string;
    smallDescription: string;
    currentSlug: string;
    titleImage: any;
    tags: string[];
    tagCategories: any;
}

export interface fullBlog {
    currentSlug: string;
    title: string;
    content: any;
    titleImage: any;
    tags: any;
    tagCategories: any;
}

export interface tagCategory {
    _id: string;
    slug: {
        current: string;
    };
    name: string;
    postCount?: number;
}