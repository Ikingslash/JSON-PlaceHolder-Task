import React from "react";

export default function Comment({ comment }) {
    return (
        <div style={{ marginLeft: "15px", marginBottom: "10px" }}>
            <p><strong>{comment.name}</strong></p>
            <p>{comment.body}</p>
        </div>
    );
}