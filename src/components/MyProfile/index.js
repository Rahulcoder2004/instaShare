import {useEffect, useState} from 'react'
import {BsGrid3X3} from 'react-icons/bs'
import {BiCamera} from 'react-icons/bi'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import './index.css'

const apiStates = {
  initial: 'INITIAL',
  inProcess: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const MyProfile = () => {
  const [postApiStatus, setPostApiStatus] = useState(apiStates.initial)
  const [myProfileData, setMyProfileData] = useState({})
  const fetchMyProfile = async () => {
    setPostApiStatus(apiStates.inProcess)
    const apiMyProfile = 'https://apis.ccbp.in/insta-share/my-profile'
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiMyProfile, options)
    const apiData = await response.json()
    if (response.ok) {
      const formattedData = {
        profile: {
          id: apiData.profile.id,
          userId: apiData.profile.user_id,
          userName: apiData.profile.user_name,
          profilePic: apiData.profile.profile_pic,
          followersCount: apiData.profile.followers_count,
          followingCount: apiData.profile.following_count,
          userBio: apiData.profile.user_bio,
          posts: apiData.profile.posts.map(post => ({
            id: post.id,
            image: post.image,
          })),
          postsCount: apiData.profile.posts_count,
          stories: apiData.profile.stories.map(story => ({
            id: story.id,
            image: story.image,
          })),
        },
      }
      setMyProfileData(formattedData)
      setPostApiStatus(apiStates.success)
    } else {
      setPostApiStatus(apiStates.failure)
    }
  }
  useEffect(() => {
    fetchMyProfile()
  }, [])

  const renderSuccess = () => (
    <div className="myProfileBodyContainer">
      <div className="profileDetailsContainer">
        <img
          src={myProfileData.profile.profilePic}
          alt="my profile"
          className="myProfileImage"
        />
        <div className="ProfileInfoCotainer">
          <h1 className="myProfileName">{myProfileData.profile.userName}</h1>
          <div className="countContainer">
            <p className="countNames">
              {myProfileData.profile.postsCount}{' '}
              <span className="countSpan">posts</span>
            </p>
            <p className="countNames">
              {myProfileData.profile.followersCount}{' '}
              <span className="countSpan">followers</span>
            </p>
            <p className="countNames">
              {myProfileData.profile.followingCount}{' '}
              <span className="countSpan">following</span>
            </p>
          </div>
          <p className="myProfileSubName">{myProfileData.profile.userId}</p>
          <p className="profileUserBio">{myProfileData.profile.userBio}</p>
        </div>
      </div>

      <div className="profileDetailsContainer-sm">
        <p className="myProfileName">{myProfileData.profile.userName}</p>
        <div className="profileNumDetails">
          <img
            src={myProfileData.profile.profilePic}
            alt="user profile"
            className="myProfileImage"
          />
          <p className="countNames">
            {myProfileData.profile.postsCount}
            <br />
            <span className="countSpan">posts</span>
          </p>
          <p className="countNames">
            {myProfileData.profile.followersCount}
            <br />
            <span className="countSpan">followers</span>
          </p>
          <p className="countNames">
            {myProfileData.profile.followingCount}
            <br />
            <span className="countSpan">following</span>
          </p>
        </div>
        <p className="myProfileSubName">{myProfileData.profile.userId}</p>
        <p className="profileUserBio">{myProfileData.profile.userBio}</p>
      </div>

      <ul className="storiesUl">
        {myProfileData.profile.stories.map(eachStories => (
          <li key={eachStories.id} className="storyLi">
            <img
              src={eachStories.image}
              alt="my story"
              className="userStoryImage"
            />
          </li>
        ))}
      </ul>
      <hr className="myProfileLine" />
      <div className="postsContainer">
        <div className="postsHead">
          <BsGrid3X3 className="postIcon" />
          <h1 className="postName">Posts</h1>
        </div>
        <ul className="myPostUl">
          {myProfileData.profile.posts.map(eachPost => (
            <li key={eachPost.id} className="myPostLi">
              <img src={eachPost.image} alt="my post" className="myPostImage" />
            </li>
          ))}
        </ul>

        {myProfileData.profile.posts.length === 0 && (
          <div className="noPostContainer">
            <div className="cameraIconBorder">
              <BiCamera className="borderIcon" />
            </div>
            <h1 className="noPostText">No Posts</h1>
          </div>
        )}
      </div>
    </div>
  )

  const renderLoader = () => (
    <div className="loader-container" testid="loader">
      <Loader type="TailSpin" color="#4094EF" height={50} width={50} />
    </div>
  )

  const renderFailure = () => (
    <div className="failureContainer">
      <img
        src="https://i.ibb.co/qM8QQPkq/Group-7522.png"
        alt="failure view"
        className="alertImage"
      />
      <p className="alertText">Something went wrong. Please try again</p>
      <button type="button" className="alertButton" onClick={fetchMyProfile}>
        Try Again
      </button>
    </div>
  )

  const switchState = () => {
    switch (postApiStatus) {
      case apiStates.success:
        return renderSuccess()
      case apiStates.inProcess:
        return renderLoader()
      case apiStates.failure:
        return renderFailure()
      default:
        return null
    }
  }

  return (
    <div className="myProfileContainer">
      <Header />
      {switchState()}
    </div>
  )
}

export default MyProfile
