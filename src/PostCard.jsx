import User from "./user";
import Post from "./Post";
import Comment from "./Comment";

export default function PostCard({ post, users, comments }) {
    const user = users.find(u => u.id === post.userId);

    const postComments = comments.filter(c => c.postId === post.id);

    return (
        <div style={{ border: "1px solid #ccc", margin: 20, padding: 15 }}>

            <User user={user} />

            <Post title={post.title} body={post.body} />

            <div>
                <h4>Comments</h4>
                {postComments.map(comment => (
                    <Comment key={comment.id} comment={comment} />
                ))}
            </div>

        </div>
    );
}