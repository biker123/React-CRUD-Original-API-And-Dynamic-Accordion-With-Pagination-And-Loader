import { useEffect, useState } from "react";
import { deleteAllPosts, getAllPosts } from "../../API/PostApi";
import { PostApiForm } from "./PostApiForm";

export const Posts = () => {
  const [postsStoreData, setPostsStoreData] = useState([]);
  const [updatePostData, setUpdatePostData] = useState({});
  // get all posts data function //
  const getPostsData = async () => {
    const response = await getAllPosts();
    // console.log("Res Posts Data", response.data);
    setPostsStoreData(response.data);
  };
  useEffect(() => {
    getPostsData();
  }, []);
  // delete post data function //
  const handleDeletePosts = async (id) => {
    try {
      const response = await deleteAllPosts(id);
      if (response.status === 200) {
        const newUpdatePostsData = postsStoreData.filter((paraCurrentPost) => {
          return paraCurrentPost.id !== id;
        });
        setPostsStoreData(newUpdatePostsData);
      } else {
        console.log("Unable to delete the post", response.status);
      }
    } catch (error) {
      console.log("This is an error", error);
    }
  };
  // edit post data function //
  const handleEditUpdatePost = (curPosts) => {
    setUpdatePostData(curPosts);
  };
  if (!postsStoreData.length) {
    return (
      <div className="skeleton-main">
        <div className="skeleton-head">
          <div className="skeleton-line lg"></div>
          <div className="skeleton-line sm"></div>
        </div>

        <div className="skeleton-grid">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="skeleton-card">
              <div className="sk sk-chip"></div>
              <div className="sk sk-title"></div>
              <div className="sk sk-text"></div>
              <div className="sk sk-text w80"></div>
              <div className="sk-row">
                <div className="sk sk-btn"></div>
                <div className="sk sk-btn"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <PostApiForm
        dataPosts={postsStoreData}
        setDataPosts={setPostsStoreData}
        updatePostData={updatePostData}
        setUpdatePostData={setUpdatePostData}
      />
      {/* posts view */}
      <div className="posts-show-curd-normal">
        <ul>
          {postsStoreData.map((curPosts) => {
            const { id, title, body } = curPosts;
            return (
              <li
                key={id}
                style={{
                  border: "1px solid black",
                  margin: "10px",
                  padding: "10px",
                }}
              >
                <p>{id}</p>
                <p>{title}</p>
                <p>{body}</p>
                <button
                  type="button"
                  className="edit-btn"
                  onClick={() => handleEditUpdatePost(curPosts)}
                >
                  Edit
                </button>
                <button
                  className="delete-btn"
                  type="button"
                  onClick={() => handleDeletePosts(id)}
                >
                  Delete
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
};
