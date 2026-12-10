import { client } from "@/sanity/lib/client";
import {
  bannerQuery,
  bestSellersQuery,
  productsQuery,
  searchQuery,
} from ".";

export const revalidate = 0;

const getBannersData = async () => {
  const bannersData = await client.fetch(bannerQuery, {}, { cache: "no-store" });
  return bannersData;
};

const getProductsData = async () => {
  const productsData = await client.fetch(
    productsQuery,
    {},
    { cache: "no-store" }
  );
  return productsData;
};

const getBestSellersData = async () => {
  const bestSellersData = await client.fetch(
    bestSellersQuery,
    {},
    { cache: "no-store" }
  );
  return bestSellersData;
};

const getSearchData = async (term: string) => {
  const searchData = await client.fetch(
    searchQuery,
    { term: `${term}*` },
    { cache: "no-store" }
  );
  return searchData;
};

export { getBannersData, getProductsData, getBestSellersData, getSearchData };
