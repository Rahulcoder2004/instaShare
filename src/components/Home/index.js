import {useEffect, useState, useCallback, useContext} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import SearchContext from '../../context/searchContext'
import HomePost from '../HomePost'
import SearchSm from '../SearchSm'
import Header from '../Header'
import Stories from '../Stories'
import './index.css'

const apiStates = {
  initial: 'INITIAL',
  inProcess: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const Home = () => {
  const [postsData, setPostsData] = useState({posts: []})
  const [postApiStatus, setPostApiStatus] = useState(apiStates.initial)
  const {searchValue, setSearchValue} = useContext(SearchContext)
  const {searchSd, setSearchSd} = useContext(SearchContext)

  const fetchPosts = useCallback(async () => {
    setPostApiStatus(apiStates.inProcess)

    const apiUrl = searchValue
      ? `https://apis.ccbp.in/insta-share/posts?search=${searchValue}`
      : 'https://apis.ccbp.in/insta-share/posts'

    const jwtToken = Cookies.get('jwt_token')

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(apiUrl, options)
    const data = await response.json()

    if (response.ok) {
      const formattedData = {
        posts: data.posts.map(item => ({
          postId: item.post_id,
          userId: item.user_id,
          userName: item.user_name,
          profilePic: item.profile_pic,
          postDetails: {
            imageUrl: item.post_details.image_url,
            caption: item.post_details.caption,
          },
          likesCount: item.likes_count,
          comments: item.comments.map(comment => ({
            userName: comment.user_name,
            userId: comment.user_id,
            comment: comment.comment,
          })),
          createdAt: item.created_at,
        })),
        total: data.total,
      }

      setPostsData(formattedData)
      setPostApiStatus(apiStates.success)
    } else {
      setPostApiStatus(apiStates.failure)
    }
  }, [searchValue])

  useEffect(() => {
    setSearchValue('') // reset search when Home loads
    setSearchSd(false)
  }, [setSearchValue, setSearchSd])

  // ✅ ONE useEffect only
  useEffect(() => {
    fetchPosts()
  }, [fetchPosts])

  const renderSuccess = () => {
    const ulValue = searchValue ? 'postulSearch' : 'postUl'
    return (
      <ul className={`${ulValue}`}>
        {postsData.posts.map(item => (
          <HomePost key={item.postId} postData={item} />
        ))}
      </ul>
    )
  }

  const renderLoader = () => (
    <div className="loader-container" testid="loader">
      <Loader type="TailSpin" color="#4094EF" height={50} width={50} />
    </div>
  )

  const renderFailure = () => (
    <div className="failureContainer">
      <img
        src="https://i.ibb.co/jZyCkWFq/alert-triangle.png"
        alt="failure view"
        className="failureViewImage"
      />
      <p className="failureViewText">Something went wrong. Please try again</p>
      <button type="button" className="alertButton" onClick={fetchPosts}>
        Try Again
      </button>
    </div>
  )

  const searchEmpty = () => (
    <div className="searchEmptyContainer">
      <img
        src="https://i.ibb.co/rGkDFYLN/Group.png"
        alt="search not found"
        className="searchEmptyImage"
      />
      <h1 className="searchHead">Search Not Found</h1>
      <p className="searchDescription">Try different keyword or search again</p>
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

  const renderSearchSmallView = () => {
    if (searchValue === '') {
      return (
        <div className="searchResultCon">
          <img
            src="https://i.ibb.co/8L53bsNW/Frame-1473.png"
            className="enptySearchIcon"
            alt="Search Icon"
          />
          <h1 className="srResult">Search Results will appear here</h1>
        </div>
      )
    }

    if (postsData.posts.length === 0 && searchValue !== '') {
      return searchEmpty()
    }

    return switchState()
  }

  const renderNormalView = () => {
    if (postsData.posts.length === 0 && searchValue !== '') {
      return searchEmpty()
    }

    return (
      <>
        {searchValue === '' ? (
          <Stories />
        ) : (
          <h1 className="searchHeading">Search Results</h1>
        )}
        {switchState()}
      </>
    )
  }

  return (
    <div className="homeContainer">
      <Header />

      {searchSd ? (
        <div className="searchSmallContainer">
          <SearchSm />
          {renderSearchSmallView()}
        </div>
      ) : (
        renderNormalView()
      )}
    </div>
  )
}

export default Home
