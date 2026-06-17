"use client";

import { useState } from "react";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <button style={{ background: 'green', color: 'black', padding: '10px', marginLeft:"5px", marginTop:"1rem"}}onClick={() => setLiked(!liked)}>
      {liked ? "❤️ Liked" : "🤍 Like"}
    </button>
  );
}