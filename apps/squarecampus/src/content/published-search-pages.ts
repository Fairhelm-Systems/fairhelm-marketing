import { localizedPages } from "./localized-search-pages";
import { regionalPages } from "./regional-pages";
import { searchPages } from "./search-pages";

export const publishedSearchPages = [...searchPages, ...regionalPages, ...localizedPages];
