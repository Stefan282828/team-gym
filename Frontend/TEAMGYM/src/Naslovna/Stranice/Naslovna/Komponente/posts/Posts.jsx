import Post from "../post/Post";
import "./posts.css";
import React, { useState } from "react";

export default function Posts() {

  // const [posts, setPosts] = useState([]);

  // // Funkcija za dodavanje novog posta
  // const addPost = (img) => {
  //   const newPost = { img };
  //   setPosts([...posts, newPost]);
  // };

  return (
    <div className="posts">
      {/* <Post img="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" /> */}
      <Post img="https://media.tenor.com/0hoNLcggDG0AAAAC/bench-press.gif" />
      <Post img="https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80" />
      <Post img="https://images.unsplash.com/photo-1596357395217-80de13130e92?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1171&q=80"/>
      <Post img="https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1172&q=80"/>
      <Post img="https://images.unsplash.com/photo-1591311630200-ffa9120a540f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1110&q=80"/>
      <Post img="https://images.unsplash.com/photo-1562771242-a02d9090c90c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1171&q=80"/>

      {/* {posts.map((post, index) => (
        <Post key={index} img={post.img} />
      ))} */}
    </div>
  );
}
