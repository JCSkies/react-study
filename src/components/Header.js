import Button from "./Button"
import PropTypes from 'prop-types'

const Header = ({ title = 'HI ITS MEEEEEE', onAdd }) => {
  return (
    <header className='header' style={headingStyle}>
        <h1>{title}</h1>
        <div style={buttonListStyle}>
          <Button color='green' text='Add'
          onClick={ onAdd }/>
        </div>
    </header>
    
  )
}

const headingStyle = {
  color: '#152c2e',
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