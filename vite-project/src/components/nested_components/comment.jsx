import React, { useContext, useState } from 'react';
import { CommentContext } from "./index"
import "./index.css";

function Comment({ comment }) {
    const { likes: cLikes, dislikes: cDislikes, replies, description, id } = comment
    const [likes, setLikes] = useState(cLikes);
    const [dislikes, setDislikes] = useState(cDislikes);
    const [reply, setReply] = useState(false);
    const [text, setText] = useState('');

    const { handleAddCommentReply, onUpdateComment, comments } = useContext(CommentContext);

    const handleLikeClick = () => {
        setLikes(prev => prev + 1)
        onUpdateComment({ id: id , action: 'like' , value: null})
    }
    
    const handleDislikeClick = () => {
        setDislikes(prev => prev + 1)
        onUpdateComment({ id: id , action: 'dislike' , value: null})
    }

    return <div key={id} className='comment-wrapper'>
        <div className='desc'>{description}</div>
        <div className='actions'>
            <button onClick={handleLikeClick}> Likes: {likes}</button>
            <button onClick={handleDislikeClick}>Dislikes: {dislikes}</button>
            <button onClick={() => setReply(true)}>Reply</button>
        </div>
        {
            reply ? <textarea
                className='reply-input'
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                    e.stopPropagation();
                    if (e.key == "Enter") {
                        handleAddCommentReply({ parentId: id, reply: text })
                        setReply(false);
                    }
                }}
            /> : null
        }
        {
            replies.length ?
                replies.map(replyId => <Comment comment={comments[replyId]} />) : null
        }
    </div>
}
export default Comment;