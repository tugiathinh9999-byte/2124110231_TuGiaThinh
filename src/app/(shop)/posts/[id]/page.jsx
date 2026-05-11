"use client";

import { useEffect, useState } from "react";
import { getPostById, getTopics } from "@/services/postService";
import { useParams } from "next/navigation";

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

export default function PostDetail() {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [topics, setTopics] = useState([]);

    useEffect(() => {
        const fetch = async () => {
            const [postData, topicsData] = await Promise.all([
                getPostById(id),
                getTopics({ trash: 0, status: 1 }),
            ]);
            setPost(postData);
            setTopics(topicsData || []);
        };
        fetch();
    }, [id]);

    if (!post)
        return (
            <div className="min-h-[60vh] flex items-center justify-center px-4 text-center text-slate-500">
                Đang tải bài viết...
            </div>
        );

    return (
        <section className="max-w-5xl mx-auto px-4 py-12">
            <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="grid gap-10 lg:grid-cols-[0.9fr_0.7fr]">
                    <div className="space-y-8">
                        <div className="overflow-hidden rounded-3xl bg-slate-100 shadow-sm">
                            <img
                                src={
                                    process.env.NEXT_PUBLIC_IMG_URL +
                                    "/posts/" +
                                    post.image
                                }
                                alt={post.title}
                                className="h-80 w-full object-cover transition duration-500 hover:scale-105"
                            />
                        </div>

                        <div className="space-y-4">
                            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
                                <span>{new Date(post.created_at).toLocaleDateString()}</span>
                                <span className="h-1 w-1 rounded-full bg-slate-300"></span>
                                {(() => {
                                    const topic = findPostTopic(post, topics);
                                    return topic ? (
                                        <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                                            {getTopicLabel(topic)}
                                        </span>
                                    ) : null;
                                })()}
                            </div>

                            <h1 className="text-4xl font-semibold tracking-tight text-slate-900">
                                {post.title}
                            </h1>
                        </div>

                        <div className="prose prose-slate max-w-none text-slate-700">
                            <p className="whitespace-pre-line">{post.content}</p>
                        </div>
                    </div>

                    <aside className="space-y-6 rounded-3xl border border-slate-200 bg-slate-50 p-6">
                        <div className="rounded-3xl bg-white p-5 shadow-sm">
                            <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
                                Thông tin bài viết
                            </p>
                            <div className="mt-6 space-y-4 text-sm text-slate-700">
                                <div>
                                    <p className="text-slate-500">Tiêu đề</p>
                                    <p className="font-semibold text-slate-900">{post.title}</p>
                                </div>
                                <div>
                                    <p className="text-slate-500">Ngày đăng</p>
                                    <p className="font-semibold text-slate-900">{new Date(post.created_at).toLocaleDateString()}</p>
                                </div>
                                {(() => {
                                    const topic = findPostTopic(post, topics);
                                    return topic ? (
                                        <div>
                                            <p className="text-slate-500">Chủ đề</p>
                                            <p className="font-semibold text-slate-900">{getTopicLabel(topic)}</p>
                                        </div>
                                    ) : null;
                                })()}
                            </div>
                        </div>

                        <div className="rounded-3xl bg-white p-5 shadow-sm">
                            <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
                                Mục tiêu đọc
                            </p>
                            <p className="mt-4 text-sm leading-7 text-slate-600">
                                Đọc bài viết để cập nhật tin tức mới, hiểu sâu hơn về chủ đề và tìm cảm hứng cho dự án tiếp theo của bạn.
                            </p>
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    );
}