import React, { forwardRef } from "react";

const Media = forwardRef(({ type, onUpload }, ref) => {

  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    const urls = files.map((file) => URL.createObjectURL(file));
    onUpload((prev) => [...prev, ...urls]);
  };

  return (
    <input
      type="file"
      ref={ref}
      style={{ display: "none" }}
      accept={`${type}/*`}
      multiple
      onChange={handleUpload}
    />
  );
});

export default Media;
