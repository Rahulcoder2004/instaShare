import {Switch, Route, Redirect} from 'react-router-dom'
import {useState} from 'react'
import Login from './components/Login'
import ProtectedRoute from './components/ProtectedRouter'
import SearchContext from './context/searchContext'
import Home from './components/Home'
import MyProfile from './components/MyProfile'
import UserProfile from './components/UserProfile'
import NotFound from './components/NotFound'

import './App.css'

const App = () => {
  const [searchValue, setSearchValue] = useState('')
  const [searchSd, setSearchSd] = useState(false)
  return (
    <SearchContext.Provider
      value={{searchValue, setSearchValue, searchSd, setSearchSd}}
    >
      <Switch>
        <Route exact path="/login" component={Login} />
        <ProtectedRoute exact path="/" component={Home} />
        <ProtectedRoute exact path="/my-profile" component={MyProfile} />
        <ProtectedRoute exact path="/users/:id" component={UserProfile} />
        <Route path="/not-found" component={NotFound} />
        <Redirect to="not-found" />
      </Switch>
    </SearchContext.Provider>
  )
}

export default App
