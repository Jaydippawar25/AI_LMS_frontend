import { useState } from "react";
import { uploadProfilePicture } from "../services/userService";

export default function UploadAvatar({ onUpload }) {
  const [loading, setLoading] = useState(false);

  const upload = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setLoading(true);

    try {
      const user = await uploadProfilePicture(file);

      onUpload(user);

      alert("Profile picture updated!");
    } catch (err) {
      alert("Upload failed");
    }

    setLoading(false);
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={upload} />

      {loading && <p>Uploading...</p>}
    </div>
  );
}
