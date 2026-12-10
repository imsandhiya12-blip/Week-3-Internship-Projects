
import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState("");
  const [uploadedImage, setUploadedImage] = useState("");

  const handleChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setMessage("");
      setUploadedImage("");
    }
  };

  const handleUpload = async () => {
    if (!image) {
      setMessage("Please select an image first!");
      return;
    }

    const formData = new FormData();
    formData.append("image", image);

    try {
      const response = await axios.post(
        "http://localhost:5005/api/upload",
        formData
      );

      setMessage(response.data.message);
      setUploadedImage(response.data.imageUrl);
    } catch (error) {
      setMessage("Image upload failed. Please try again.");
    }
  };

  return (
    <div className="container">
      <h1>Image Upload Feature</h1>
      <p>Select an image and upload it to the server.</p>

      <input type="file" accept="image/*" onChange={handleChange} />

      {preview && (
        <div>
          <h3>Image Preview</h3>
          <img src={preview} alt="Preview" className="image" />
        </div>
      )}

      <button onClick={handleUpload}>Upload Image</button>

      <p>{message}</p>

      {uploadedImage && (
        <div>
          <h3>Uploaded Image</h3>
          <img src={uploadedImage} alt="Uploaded" className="image" />
        </div>
      )}
    </div>
  );
}

export default App;
