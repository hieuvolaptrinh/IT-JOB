import PostCard from "@/components/custom/layout/user/blog/Maincontent/postcard";
import { Heart, MessageCircle, Share2, ImageIcon } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";

function MainContent({ posts }) {
  const [likeState, setLikeState] = useState<{ [key: number]: boolean }>({});
  const [newPost, setNewPost] = useState("");
  const [allPosts, setAllPosts] = useState(posts);

  const toggleLike = (id: number) => {
    setLikeState((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handlePostSubmit = () => {
    if (!newPost.trim()) return;
    const post = {
      id: allPosts.length + 1,
      author: "Bạn",
      role: "Thành viên",
      avatar:
        "https://ui-avatars.com/api/?name=User&background=random&color=fff",
      title: "Bài viết mới",
      content: newPost,
      image: "",
      likes: 0,
      comments: 0,
      company: "",
    };
    setAllPosts([post, ...allPosts]);
    setNewPost("");
  };

  return (
    <div>
      <main className="md:col-span-2 space-y-6">
        {/* FORM ĐĂNG BÀI */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4">
          <div className="flex items-start gap-3">
            <img
              src="https://ui-avatars.com/api/?name=User&background=random&color=fff"
              alt="User avatar"
              width={40}
              height={40}
              className="rounded-full"
            />
            <textarea
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              placeholder="Chia sẻ kiến thức hoặc kinh nghiệm của bạn..."
              className="flex-1 resize-none p-2 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-700 dark:text-gray-100"
              rows={1}
            />
          </div>
          <div className="flex justify-between items-center mt-3">
            <button className="flex items-center gap-1 text-gray-500 hover:text-blue-500">
              <ImageIcon size={18} />
              Ảnh
            </button>
            <button
              onClick={handlePostSubmit}
              className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm font-medium"
            >
              Đăng bài
            </button>
          </div>
        </div>

        {/* DANH SÁCH BÀI POST */}
        {allPosts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            toggleLike={toggleLike}
            likeState={likeState}
          />
        ))}
      </main>
    </div>
  );
}

export default MainContent;
