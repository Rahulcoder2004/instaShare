import {useState} from 'react'
import {useHistory, Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const history = useHistory()

  const submitForm = async event => {
    event.preventDefault()
    const userDetails = {username, password}
    const apiUrl = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(apiUrl, options)
    const data = await response.json()
    if (response.ok) {
      Cookies.set('jwt_token', data.jwt_token, {expires: 30})
      history.replace('/')
    } else {
      setErrorMessage(data.error_msg)
    }
  }
  const jwtToken = Cookies.get('jwt_token')
  if (jwtToken !== undefined) {
    return <Redirect to="/" />
  }

  return (
    <div className="loginContainer">
      <img
        src="https://i.ibb.co/1JLHJygt/OBJECTS.png"
        alt="website login"
        className="loginImage"
      />
      <form className="formContainer" onSubmit={submitForm}>
        <img
          src="https://i.ibb.co/DgffwQnb/logo.png"
          alt="website logo"
          className="logoImage"
        />
        <h1 className="loginHeading">Insta Share</h1>
        <label className="labelNames" htmlFor="username">
          USERNAME
        </label>
        <input
          className="loginInput"
          placeholder="Enter Username"
          type="text"
          value={username}
          id="username"
          onChange={event => setUsername(event.target.value)}
        />
        <label className="labelNames" htmlFor="password">
          PASSWORD
        </label>
        <input
          className="loginInput"
          placeholder="Enter Password"
          type="password"
          value={password}
          id="password"
          onChange={event => setPassword(event.target.value)}
        />
        <p className="errorMessage">{errorMessage}</p>
        <button className="loginButton" type="submit">
          Login
        </button>
      </form>
    </div>
  )
}

export default Login
