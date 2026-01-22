import { createClient } from "next-sanity";
import {createImageUrlBuilder} from '@sanity/image-url'

export const client = createClient({
  projectId: "mwe8scln",
  dataset: "sanity",
  apiVersion: "2025-12-28",
  useCdn: false,
});

const builder = createImageUrlBuilder(client);

export function urlFor(source: any) {
  return builder.image(source);
}