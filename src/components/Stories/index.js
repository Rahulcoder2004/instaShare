import {useEffect, useState} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import Slider from 'react-slick'
import './index.css'

const apiStates = {
  initial: 'INITIAL',
  inProcess: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const Stories = () => {
  const [postApiStatus, setPostApiStatus] = useState(apiStates.initial)
  const [storiesData, setStoriesData] = useState({
    usersStories: [],
    total: 0,
  })
  const fetchStories = async () => {
    setPostApiStatus(apiStates.inProcess)
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const apiurl = 'https://apis.ccbp.in/insta-share/stories'
    const response = await fetch(apiurl, options)
    const data = await response.json()
    if (response.ok) {
      const formattedData = {
        usersStories: data.users_stories.map(item => ({
          userId: item.user_id,
          userName: item.user_name,
          storyUrl: item.story_url,
        })),
        total: data.total,
      }
      setStoriesData(formattedData)
      setPostApiStatus(apiStates.success)
    } else {
      setPostApiStatus(apiStates.failure)
    }
  }
  useEffect(() => {
    fetchStories()
  }, [])

  const successRender = () => {
    const settings = {
      dots: false,
      infinite: false,
      speed: 500,
      slidesToShow: 7,
      slidesToScroll: 1,
      responsive: [
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 7,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 600,
          settings: {
            slidesToShow: 4,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 4,
            slidesToScroll: 1,
          },
        },
      ],
    }
    return (
      <Slider {...settings}>
        {storiesData.usersStories.map(eachLogo => {
          const {userId, storyUrl} = eachLogo
          return (
            <li className="slick-item" key={userId}>
              <img className="logo-image" src={storyUrl} alt="user story" />
              <p className="logoName">{eachLogo.userName}</p>
            </li>
          )
        })}
      </Slider>
    )
  }

  const loaderRender = () => (
    <div className="loader-container-stories" testid="loader">
      <Loader type="TailSpin" color="#4094EF" height={35} width={35} />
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
      <button type="button" className="alertButton" onClick={fetchStories}>
        Try Again
      </button>
    </div>
  )

  const switchState = () => {
    switch (postApiStatus) {
      case apiStates.success:
        return successRender()
      case apiStates.inProcess:
        return loaderRender()
      case apiStates.failure:
        return renderFailure()
      default:
        return null
    }
  }
  return (
    <div className="main-container">
      <ul className="slick-container">{switchState()}</ul>
    </div>
  )
}

export default Stories
