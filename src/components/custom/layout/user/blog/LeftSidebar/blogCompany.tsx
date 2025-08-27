import React from "react";

function BlogCompany({ companyPosts }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 flex flex-col h-1/2">
      <h2 className="text-lg font-bold mb-3">
        💡 Chia sẻ kinh nghiệm & kiến thức từ công ty
      </h2>
      <ul className="space-y-4 overflow-y-auto pr-2 flex-1">
        {companyPosts.map((post) => (
          <li
            key={post.id}
            className="flex items-start space-x-3 border-b border-gray-200 dark:border-gray-700 pb-3"
          >
            {/* Logo công ty */}
            <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-gray-600 overflow-hidden flex-shrink-0">
              <img
                src={post.companyLogo}
                alt={post.company}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Nội dung */}
            <div className="flex-1">
              <p className="text-sm text-gray-800 dark:text-gray-200">
                <span className="font-semibold">{post.company}</span>{" "}
                <span className="text-gray-600 dark:text-gray-400">
                  {post.title}
                </span>
              </p>
              <p className="text-xs text-gray-500">
                {post.author} • {post.date}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BlogCompany;
