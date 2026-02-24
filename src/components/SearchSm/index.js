import {FaSearch} from 'react-icons/fa'
import {useContext, useState} from 'react'
import SearchContext from '../../context/searchContext'
import './index.css'

const SearchSm = () => {
  const {setSearchValue} = useContext(SearchContext)
  const [inputValue, setInputValue] = useState('')

  const onSearchClick = () => {
    setSearchValue(inputValue)
  }
  return (
    <div className="searchContainer">
      <input
        type="text"
        placeholder="Search Caption"
        className="searchInput"
        onChange={e => setInputValue(e.target.value)}
        value={inputValue}
      />
      <button
        type="button"
        data-testid="searchIcon"
        className="searchButton"
        onClick={onSearchClick}
      >
        <FaSearch className="searchIcon" />
      </button>
    </div>
  )
}

export default SearchSm
