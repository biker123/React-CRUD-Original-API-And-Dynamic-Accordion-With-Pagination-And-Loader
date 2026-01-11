import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "./PostsApi";

import "./CrudTanstack.css";

const LIMIT = 5;

const Products = () => {
  const queryClient = useQueryClient();

  // pagination state //
  const [page, setPage] = useState(0);

  // form state first time no data so null //
  const [formData, setFormData] = useState({
    title: "",
    price: "",
  });

  // edit korle update state and create korle add state //
  const [editId, setEditId] = useState(null);

  // ================= READ =================
  const { data, isLoading } = useQuery({
    queryKey: ["products", page], // pagination must page //
    queryFn: () => getProducts(page, LIMIT),
    keepPreviousData: true, // pagination magic //
  });

  // ================= CREATE =================
  const createMutation = useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries(["products"]);
    },
  });

  // ================= UPDATE =================
  const updateMutation = useMutation({
    mutationFn: updateProduct,
    onSuccess: () => {
      queryClient.invalidateQueries(["products"]);
      setEditId(null);
    },
  });

  // ================= DELETE =================
  const deleteMutation = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries(["products"]);
    },
  });

  // ================= FORM SUBMIT =================
  const handleSubmit = (e) => {
    e.preventDefault();

    // api have payload check this api //
    const payload = {
      title: formData.title,
      price: Number(formData.price),
      description: "Demo Product",
      categoryId: 1,
      images: ["https://placeimg.com/640/480/any"],
    };

    if (editId) {
      updateMutation.mutate({ id: editId, product: payload });
    } else {
      createMutation.mutate(payload);
    }

    setFormData({ title: "", price: "" });
  };

  if (isLoading) {
    return (
      <div className="loader-wrap">
        <div className="loader-spinner"></div>
        <p className="loading-cmn-text">Loading Posts...</p>
      </div>
    );
  }

  return (
    <div className="crud-original-tanstack-main-sec">
      <h2>Products List</h2>

      {/* ===== FORM ===== */}
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
        <input
          placeholder="Price"
          type="number"
          value={formData.price}
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
        />
        <button type="submit">{editId ? "Update" : "Create"}</button>
      </form>

      {/* ===== LIST ===== */}
      <div className="posts-list-crud-original">
        {data?.map((item) => (
          <div key={item.id} style={{ marginBottom: "10px" }}>
            <strong>{item.title} -</strong>
            <div className="price-div-list">₹{item.price}</div>
            <div className="btn-div-cls">
              <button
                onClick={() => {
                  setEditId(item.id);
                  setFormData({
                    title: item.title,
                    price: item.price,
                  });
                }}
              >
                Edit
              </button>
              <button onClick={() => deleteMutation.mutate(item.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ===== PAGINATION ===== */}
      <div className="pagination-bar-crud">
        <button disabled={page === 0} onClick={() => setPage(page - 1)}>
          Prev
        </button>

        <span> Page: {page + 1} </span>

        <button onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  );
};

export default Products;
