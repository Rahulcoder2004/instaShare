import {Link, useHistory} from 'react-router-dom'
import {useContext, useState} from 'react'
import Popup from 'reactjs-popup'
import Cookies from 'js-cookie'
import {FaSearch} from 'react-icons/fa'
import SearchContext from '../../context/searchContext'
import './index.css'

const Header = () => {
  const history = useHistory()
  const logoutAccount = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  const [inputValue, setInputValue] = useState('')
  // const {setSearchValue} = useContext(SearchContext)
  const {setSearchValue, setSearchSd} = useContext(SearchContext)

  const isSearchTab = () => {
    setSearchSd(true)
  }

  const onSearchClick = () => {
    setSearchValue(inputValue)
  }

  return (
    <div className="headerContainer">
      <Link to="/">
        <div className="logoContainer">
          <img
            src="https://i.ibb.co/DgffwQnb/logo.png"
            alt="website logo"
            className="headerLogo"
          />
          <h1 className="logoHeading">Insta Share</h1>
        </div>
      </Link>

      <div className="headerItemContainer">
        <div className="searchContainer">
          <input
            type="search"
            placeholder="Search Caption"
            className="searchInput"
            onChange={e => setInputValue(e.target.value)}
            value={inputValue}
          />
          <button
            type="button"
            testid="searchIcon"
            className="searchButton"
            onClick={onSearchClick}
          >
            <FaSearch className="searchIcon" />
          </button>
        </div>
        <ul className="navMenu">
          <Link to="/">
            <li className="navList">
              <h1>Home</h1>
            </li>
          </Link>
          <Link to="/my-profile">
            <li className="navList">
              <h1>Profile</h1>
            </li>
          </Link>
        </ul>
        <button type="button" className="logoutButton" onClick={logoutAccount}>
          Logout
        </button>
      </div>
      <div className="menuSmallScreenContainer">
        <Popup
          modal
          trigger={
            <button type="button" className="menuButton">
              <img src="https://i.ibb.co/cKt7VwHy/menu.png" alt="menu" />
            </button>
          }
          className="menuPopup"
        >
          {close => (
            <ul className="smallNavMenu">
              <Link to="/">
                <li className="navList">Home</li>
              </Link>
              <li className="navList">
                <button
                  type="button"
                  className="searchFun"
                  onClick={isSearchTab}
                >
                  Search
                </button>
              </li>
              <Link to="/my-profile">
                <li className="navList">Profile</li>
              </Link>
              <button
                type="button"
                className="logoutButton"
                onClick={logoutAccount}
              >
                Logout
              </button>
              <button
                type="button"
                className="menuClose"
                onClick={() => close()}
              >
                <img src="https://i.ibb.co/gM55Cg4v/Solid.png" alt="Solid" />
              </button>
            </ul>
          )}
        </Popup>
      </div>
    </div>
  )
}

export default Header
