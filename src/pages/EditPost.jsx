import React from "react";
import { Container } from "../components";
import { useEffect, useState } from "react";
import PostForm from "./../components/post-form/PostForm";
import service from "../appwrite/config";
import { useNavigate, useParams } from "react-router-dom";
import { Navigate } from "react-router-dom";
function EditPost() {
  const [post, setPosts] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    if (slug) {
      service.getPost({ slug }).then((post) => {
        if (post) {
          setPosts(post);
        }
      });
    } else {
      navigate("/");
    }
  }, [slug, navigate]);
  return post ? (
    <div className="py-12">
      <Container>
        <PostForm post={post} />
      </Container>
    </div>
  ) : null;
}

export default EditPost;
