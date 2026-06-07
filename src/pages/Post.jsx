import React, { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import service from "../appwrite/config";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";
import { useState } from "react";
function Post() {
  const [post, setPost] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.userData);

  const isAuthor = post && userData ? post.userId === userData.$id : false;

  useEffect(() => {
    if (slug) {
      service.getPost({ slug }).then((post) => {
        if (post) setPost(post);
        else navigate("/");
      });
    } else navigate("/");
  }, [slug, navigate]);

  const deletePost = () => {
    service.deletePost(post.$id).then((status) => {
      if (status) {
        service.deleteFile(post.featuredImage);
        navigate("/");
      }
    });
  };
  console.log("Featured Image ID:", post?.featuredImage);

  console.log("Post User ID:", post?.userId);
  console.log("Logged-in User ID:", userData?.$id);
  console.log("Full Post Object:", post);
  console.log("Full UserData Object:", userData);
  return post ? (
    <div className="py-12">
      <Container>
        <div className="w-full flex justify-center mb-8 relative rounded-2xl overflow-hidden border border-white/20">
          <img
            src={service.getFileView(post.featuredImage)}
            alt={post.title}
            className="w-full h-96 object-cover"
          />

          {isAuthor && (
            <div className="absolute right-6 top-6 flex gap-3">
              <Link to={`/edit-post/${post.$id}`}>
                <Button
                  bgColor="bg-green-500/30 dark:bg-green-500/20 hover:bg-green-500/50 dark:hover:bg-green-500/40 border-green-500/30"
                  textColor="text-green-400"
                >
                  Edit
                </Button>
              </Link>
              <Button
                bgColor="bg-red-500/30 dark:bg-red-500/20 hover:bg-red-500/50 dark:hover:bg-red-500/40 border-red-500/30"
                textColor="text-red-400"
                onClick={deletePost}
              >
                Delete
              </Button>
            </div>
          )}
        </div>
        <div className="w-full mb-8">
          <h1 className="text-4xl font-bold text-white">{post.title}</h1>
        </div>
        <div className="browser-css text-white">{parse(post.content)}</div>
      </Container>
    </div>
  ) : null;
}

export default Post;
