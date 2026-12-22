import Button from "./Button"
import PropTypes from 'prop-types'

const Header = ({ title = 'HI ITS MEEEEEE'}) => {
  return (
    <header className='header' style={headingStyle}>
        <h1>{title}</h1>
        <div style={buttonListStyle}>
          <Button color='green' text='Click me!'/>
          <Button color='#4ab9ff' text='Also me!!' onClick={ alert("I love you ❤️❤️❤️❤️") }/>
        </div>
    </header>
    
  )
}

const headingStyle = {
  color: '#7ff4ff',
  backgroundColor: 'black',
}

const buttonListStyle = {
  justifyContent: 'right'
}

Header.defaultProps = {
  title: 'Task Tracker'
}

Header.propTypes = {
  title: PropTypes.string.isRequired,
}

export default Header