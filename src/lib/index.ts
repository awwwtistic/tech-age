import { groq } from "next-sanity";

const bannerQuery = groq`*[_type == 'banner']{
   ...
}|order(_createdAt asc)`;

const productsQuery = groq`*[_type == 'product']{
    ...,
    "categories": category[]->title
 }|order(_createdAt asc)`;

const bestSellersQuery = groq`*[_type == 'product' && position == 'Bestsellers']{
   ...,
   "categories": category[]->title
  } | order(_createdAt asc)`;

const searchQuery = groq`*[_type == 'product' && (
    title match $term ||
    description match $term ||
    brand match $term ||
    category[]->title match $term
  )]{
    ...,
    "categories": category[]->title
  } | order(_createdAt asc)`;

export { bannerQuery, productsQuery, bestSellersQuery, searchQuery };
