import { useState } from "react";

export default function OCRUploader() {
  const [file, setFile] = useState(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Select a file first");
      return;
    }

    const formData = new FormData();
    formData.append("image", file);

    try {
      setLoading(true);

      const res = await fetch("http://localhost:3000/extract-text", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setText(data.text);
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload}>
        {loading ? "Processing..." : "Upload"}
      </button>
      <textarea value={text} readOnly />
    </div>
  );
}