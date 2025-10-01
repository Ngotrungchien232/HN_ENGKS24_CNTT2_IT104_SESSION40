import { httpDelete, httpGet, httpPost, httpPut } from "./http";

export type CategoryStatus = "active" | "inactive";

export type Category = {
  id: string;
  name: string;
  description: string;
  status: CategoryStatus;
};

const PATH = "/categories";

export const categoryApi = {
  list: () => httpGet<Category[]>(PATH),
  create: (data: Omit<Category, "id">) =>
    httpPost<Category, Omit<Category, "id">>(PATH, data),
  update: (id: string, data: Omit<Category, "id">) =>
    httpPut<Category, Omit<Category, "id">>(`${PATH}/${id}`, data),
  remove: (id: string) => httpDelete(`${PATH}/${id}`),
};
