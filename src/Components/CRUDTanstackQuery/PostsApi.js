import axiosInstance from "./CrudTanstackApi";

// READ data //
export const getProducts = async (page, limit) => {
  const res = await axiosInstance.get(
    `/products?offset=${page * limit}&limit=${limit}`
  );
  return res.data;
};

// CREATE method //
export const createProduct = async (product) => {
  const res = await axiosInstance.post("/products", product);
  return res.data;
};

// UPDATE method //
export const updateProduct = async ({ id, product }) => {
  const res = await axiosInstance.put(`/products/${id}`, product);
  return res.data;
};

// DELETE Method //
export const deleteProduct = async (id) => {
  const res = await axiosInstance.delete(`/products/${id}`);
  return res.data;
};
