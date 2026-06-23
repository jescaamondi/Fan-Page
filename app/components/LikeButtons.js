
"use client";
import { useState } from "react";
import styles from "./LikeButtons.module.css";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(0);

  function handleLike() {
    if (liked) {
      setLiked(false);
      setCount(count - 1);
    } else {
      setLiked(true);
      setCount(count + 1);
    }
  }

  return (
    <button
      className={`${styles.btn} ${liked ? styles.liked : ""}`}
      onClick={handleLike}
    >
      {liked ? "❤️" : "🤍"}
      <span className={styles.count}>
        {count} {count === 1 ? "like" : "likes"}
      </span>
    </button>
  );
}