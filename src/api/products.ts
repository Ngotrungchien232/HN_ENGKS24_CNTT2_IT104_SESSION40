import { httpDelete, httpGet, httpPost, httpPut } from "./http";

export type ProductStatus = "active" | "inactive";

export type Product = {
  id: string;
  code: string;
  name: string;
  category: string;
  price: number;
  image: string;
  status: ProductStatus;
};

const PATH = "/products";

export const productApi = {
  list: () => httpGet<Product[]>(PATH),
  create: (data: Omit<Product, "id">) =>
    httpPost<Product, Omit<Product, "id">>(PATH, data),
  update: (id: string, data: Omit<Product, "id">) =>
    httpPut<Product, Omit<Product, "id">>(`${PATH}/${id}`, data),
  remove: (id: string) => httpDelete(`${PATH}/${id}`),
};
