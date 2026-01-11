import { useEffect, useState } from "react";
import { addAllPosts, updateAllPosts } from "../../API/PostApi";
export const PostApiForm = ({
  dataPosts,
  setDataPosts,
  updatePostData,
  setUpdatePostData,
}) => {
  const [inputValueAddData, setInputValueAddData] = useState({
    title: "",
    body: "",
  });
  // update edit button //
  const editUpdateBtn = Object.keys(updatePostData).length === 0;

  const handleInputPostValue = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setInputValueAddData((previousValue) => {
      return {
        ...previousValue,
        [name]: value,
      };
    });
  };
  // add post data function //
  const addAllPostsFormdata = async () => {
    const response = await addAllPosts(inputValueAddData);
    console.log("Add Data Res", response);
    if (response.status === 201) {
      // update the posts data //
      const newPostAddedData = [...dataPosts, response.data];
      setDataPosts(newPostAddedData);
      // clear the form when add data //
      setInputValueAddData({
        title: "",
        body: "",
      });
      alert("Data Added Sucessfully");
    }
  };


  // update post data function get data from input value //
  useEffect(() => {
    {updatePostData &&
        setInputValueAddData({
          title: updatePostData.title || "",
          body: updatePostData.body || "",
        });
    }
  }, [updatePostData]);


  // edit korle update function //
  const editUpdateAllPostsData = async () => {
    try {
      const response = await updateAllPosts(
        updatePostData.id,
        inputValueAddData
      );
      console.log("Update Data Res", response.data);

      if (response.status === 200) {
        // Update the posts array
        setDataPosts((prev) =>
          prev.map((itemInside) =>
            itemInside.id === updatePostData.id ? response.data : itemInside
          )
        );

        // clear the form after update //
        setInputValueAddData({ title: "", body: "" });

        // exit edit mode //
        setUpdatePostData({});
      }
    } catch (error) {
      console.log(error);
    }
  };


  // form submit function add editupdate //
  const handleFormPostSubmit = (event) => {
    event.preventDefault();
    const actionFormEditValues = event.nativeEvent.submitter.value;
    if (actionFormEditValues === "Add Data") {
      addAllPostsFormdata();
    } else if (actionFormEditValues === "Update Data") {
      editUpdateAllPostsData();
    } else {
      alert("Data Not Added And Updated");
    }
  };
  return (
    <div className="curd-app-axios-normal-main">
      <h2>Post API Form please Add or edit Data</h2>
      <form onSubmit={handleFormPostSubmit}>
        <div className="form-group">
          <input
            type="text"
            name="title"
            placeholder="add title"
            id="title"
            value={inputValueAddData.title}
            onChange={handleInputPostValue}
            required
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            name="body"
            placeholder="add body"
            id="body"
            value={inputValueAddData.body}
            onChange={handleInputPostValue}
            required
          />
        </div>
        <button
          type="submit" className="add-update-btn"
          value={editUpdateBtn ? "Add Data" : "Update Data"}
        >
          {editUpdateBtn ? "Add Data" : "Update Data"}
        </button>
      </form>
    </div>
  );
};
