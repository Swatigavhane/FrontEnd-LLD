import React, { useState } from 'react';
import { createContext } from 'react';
import CommentComponent from "./comment"
import "./index.css"

export const CommentContext = createContext({
    onAddComment: () => { },
    onUpdateComment: () => { },
})
function Comments() {

    const [comments, setComments] = useState({});
    const [input, setInput] = useState("");

    const handleAddComment = (commentText) => {
        console.log("handleAddComment")
        const id = Object.keys(comments).length + 1;
        const comment = {
            id: id,
            description: commentText,
            likes: 0,
            dislikes: 0,
            replies: [],
            parentId: null
        }
        setComments(prev => {
            const cm = { ...prev, [id]: { ...comment } }
            return cm;
        })
    }

    const handleAddCommentReply = ({parentId , reply}) => {
        console.log("handleAddCommentReply")
        const id = Object.keys(comments).length + 1;
        const comment = {
            id: id,
            description: reply,
            likes: 0,
            dislikes: 0,
            replies: [],
            parentId: parentId
        }
        const tempComments = {...comments};
        tempComments[parentId].replies = [...tempComments[parentId].replies , id];
        tempComments[id] = {
            ...comment
        }
        setComments(({...tempComments}))
    }

    const handleUpdateComment = ({ id, action, value = "" }) => {
        const temp = { ...comments };
        if (action === 'like') {
            temp[id].likes = (temp[id].likes*1) + 1
        }
        else if (action === 'dislikes') {
            temp[id].dislikes = (temp[id].dislikes*1) + 1
        }
        else if (action === 'reply') {
            temp[id].replies.push(value)
        }
    }

    return <CommentContext.Provider value={{
        onAddComment: handleAddComment,
        onUpdateComment: handleUpdateComment,
        comments: comments,
        handleAddCommentReply: handleAddCommentReply
    }}>
        <div>
            <div className='input-section'>
                <textarea value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                        e.stopPropagation();
                        if (e.key === 'Enter') {
                            handleAddComment(input)
                            setInput("")
                        }
                    }}
                />
            </div>
            <div className='comments-section'>
            {
                Object.values(comments)
                .filter((comment) => comment.parentId == null)
                .map((comment) => <CommentComponent comment={comment} />)
                
            }
            </div>
        </div>
    </CommentContext.Provider>
}
export default Comments;