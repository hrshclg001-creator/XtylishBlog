import React from "react";
import service from "../appwrite/config";
import { Link } from "react-router-dom";

function PostCard({ $id, title, featuredImage }) {
  //// Yahan $id actual me aapka slug hi hai
  return (
    <Link to={`/post/${$id}`}>
      {/* Agar slug "react-guide" hai, toh URL banega: /post/react-guide */}
      <div className="w-full bg-white/10 dark:bg-black/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl">
        <div className="w-full justify-center mb-4">
          <img
            src={service.getFileView(featuredImage)}
            alt={title} // may be error here
            className="rounded-2xl"
          />
        </div>
        <h2 className="text-xl font-bold text-white">{title}</h2>
      </div>
    </Link>
  );
}

export default PostCard;
