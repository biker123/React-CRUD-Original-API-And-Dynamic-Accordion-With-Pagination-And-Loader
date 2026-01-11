import axios from "axios";

const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com",
});

// Get Data Get all posts //
export const getAllPosts = () =>{
    return api.get("/posts");
}

// delete post by id //
export const deleteAllPosts = (id) =>{
    return api.delete(`/posts/${id}`);
}

// post Add data //
export const addAllPosts = (postDataPara) =>{
    return api.post("/posts", postDataPara);
}

// update data //

export const updateAllPosts = (id, postPara) =>{
    return api.put(`/posts/${id}`, postPara);
}