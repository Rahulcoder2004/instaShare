import {useState} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import {BsHeart, BsHeartFill} from 'react-icons/bs'
import {FaRegComment} from 'react-icons/fa'
import {BiShareAlt} from 'react-icons/bi'
import './index.css'

const HomePost = props => {
  const {postData} = props
  const [likeStatus, setLikeStatus] = useState(false)
  const [likeCountNum, setLikeCount] = useState(postData.likesCount)
  const likeAction = async () => {
    const newLikeStatus = !likeStatus
    setLikeStatus(newLikeStatus)
    const likeapi = `https://apis.ccbp.in/insta-share/posts/${postData.postId}/like`
    const jwtToken = Cookies.get('jwt_token')
    const requestLike = {like_status: newLikeStatus}
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'POST',
      body: JSON.stringify(requestLike),
    }
    const response = await fetch(likeapi, options)
    // const data = await response.json()
    if (response.ok) {
      if (newLikeStatus === true) {
        setLikeCount(previousCount => previousCount + 1)
      } else {
        setLikeCount(previousCount => previousCount - 1)
      }
    } else {
      setLikeStatus(previousLike => !previousLike)
    }
  }
  return (
    <li className="postLi">
      <div className="profileSection">
        <div className="imgBorder">
          <img
            src={postData.profilePic}
            alt="post author profile"
            className="userProfilePic"
          />
        </div>
        <Link to={`/users/${postData.userId}`}>
          <h1 className="userName">{postData.userName}</h1>
        </Link>
      </div>
      <img
        src={postData.postDetails.imageUrl}
        alt="post"
        className="postImage"
      />
      <div className="postInfoContainer">
        <div className="iconsImage">
          <button type="button" className="likeButton" onClick={likeAction}>
            {likeStatus ? (
              <BsHeartFill className="likeIconFill" testid="unLikeIcon" />
            ) : (
              <BsHeart className="likeIcon" testid="likeIcon" />
            )}
          </button>
          <FaRegComment className="commentIcon" />
          <BiShareAlt className="shareIcon" />
        </div>
        <p className="likeCounts">
          {likeCountNum} {'likes'}
        </p>
        <p className="postCaption">{postData.postDetails.caption}</p>
        {postData.comments.map(eachComment => (
          <span className="userCommentName" key={eachComment.userId}>
            {eachComment.userName}
            <p className="userComment">{eachComment.comment}</p>
          </span>
        ))}
        <p className="createdDate">{postData.createdAt}</p>
      </div>
    </li>
  )
}

export default HomePost
