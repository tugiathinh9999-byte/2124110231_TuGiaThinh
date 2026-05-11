"use client";

import { useEffect, useState } from "react";
import { getPosts, getTopics } from "@/services/postService";
import Link from "next/link";

const getTopicLabel = (topic) => {
    if (!topic) return "Chủ đề";
    return topic.description || topic.topic_description || topic.name || topic.topic_name || topic.alias || "Chủ đề";
};

const findPostTopic = (post, topics) => {
    if (post.topic) return post.topic;
    const topicId = post.topic_id ?? post.topic?.topic_id ?? post.topic?.id ?? post.topic?._id;
    if (!topicId) return null;
    return topics.find(
        (topic) =>
            topic.topic_id === topicId ||
            topic.id === topicId ||
            topic._id === topicId
    );
};

export default function PostsPage() {
    const [posts, setPosts] = useState([]);
    const [topics, setTopics] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetch = async () => {
            try {
                const [postsData, topicData] = await Promise.all([
                    getPosts(),
                    getTopics({ trash: 0, status: 1 }),
                ]);

                setPosts(postsData || []);
                setTopics(topicData || []);
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, []);

    return (
        <section className="max-w-7xl mx-auto px-4 py-12">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
                <div>
                    <p className="text-sm uppercase tracking-[0.32em] text-slate-500">
                        Tin tức
                    </p>
                    <h1 className="mt-3 text-4xl font-semibold text-slate-900">
                        Bài viết & kiến thức
                    </h1>
                    <p className="mt-3 max-w-2xl text-base text-slate-600">
                        Cập nhật tin tức mới nhất, mẹo hay và hướng dẫn chi tiết cho người dùng.
                    </p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-700 shadow-sm">
                    Tổng cộng: <span className="font-semibold text-slate-900">{posts.length}</span> bài viết
                </div>
            </div>

            {loading && (
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {[...Array(6)].map((_, i) => (
                        <div
                            key={i}
                            className="animate-pulse overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
                        >
                            <div className="h-56 bg-slate-200"></div>
                            <div className="p-5 space-y-3">
                                <div className="h-4 w-3/4 rounded-full bg-slate-200"></div>
                                <div className="h-3 rounded-full bg-slate-200"></div>
                                <div className="h-3 w-5/6 rounded-full bg-slate-200"></div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {!loading && posts.length === 0 && (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center text-slate-500">
                    Không có bài viết nào.
                </div>
            )}

            {!loading && posts.length > 0 && (
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {posts.map((post) => (
                        <Link
                            key={post.post_id}
                            href={`/posts/${post.post_id}`}
                            className="group"
                        >
                            <article className="h-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                                <div className="relative overflow-hidden">
                                    <img
                                        src={
                                            process.env.NEXT_PUBLIC_IMG_URL +
                                            "/posts/" +
                                            post.image
                                        }
                                        alt={post.title}
                                        className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent p-4 text-sm text-white">
                                        {(() => {
                                            const topic = findPostTopic(post, topics);
                                            return topic ? getTopicLabel(topic) : "Chủ đề không xác định";
                                        })()}
                                    </div>
                                </div>

                                <div className="p-6 space-y-4">
                                    <h2 className="text-xl font-semibold text-slate-900 transition group-hover:text-blue-600 line-clamp-2">
                                        {post.title}
                                    </h2>

                                    <p className="text-sm leading-6 text-slate-600 line-clamp-3">
                                        {post.content}
                                    </p>

                                    <div className="flex flex-wrap items-center gap-2">
                                        {(() => {
                                            const topic = findPostTopic(post, topics);
                                            return topic ? (
                                                <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-700">
                                                    {getTopicLabel(topic)}
                                                </span>
                                            ) : null;
                                        })()}
                                        <span className="ml-auto text-sm font-medium text-blue-600 transition group-hover:underline">
                                            Xem chi tiết →
                                        </span>
                                    </div>
                                </div>
                            </article>
                        </Link>
                    ))}
                </div>
            )}
        </section>
    );
}