import React from "react";
import service from "../appwrite/config";
import { PostCard } from "../components";
import Container from "./../components/container/Container";
import { useState, useEffect } from "react";
function AllPosts() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    service.getPosts([]).then((posts) => {
      setPosts(posts.documents);
    });
  }, []);

  return (
    <div className="w-full py-12">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {posts.map((post) => (
            <div key={post.$id}>
              <PostCard {...post} />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default AllPosts;
