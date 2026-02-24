import {useHistory} from 'react-router-dom'
import './index.css'

const NotFound = () => {
  const history = useHistory()
  const redirectHome = () => {
    history.replace('./')
  }
  return (
    <div className="notFoundContainer">
      <img
        src="https://i.ibb.co/jZPgq6xW/Layer-2.png"
        alt="page not found"
        className="notFounfImage"
      />
      <h1 className="notFoundHeading">Page Not Found</h1>
      <p className="notFoundDescription">
        we are sorry, the page you requested could not be found.Please go back
        to the homepage.
      </p>
      <button type="button" className="HpButton" onClick={redirectHome}>
        Home Page
      </button>
    </div>
  )
}

export default NotFound
