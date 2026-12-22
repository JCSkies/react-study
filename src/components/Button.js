import React from 'react'
import PropTypes from 'prop-types'

const Button = ({ color, text}) => {
    function onClick() {
        alert("I love you! ❤️")
    }
    return (
    <button onClick={onClick} style = {{ backgroundColor: color}} className='btn'>
        {text}
    </button> 
    )
}

const buttonStyle = {
  color: '#b6ff6c',
  backgroundColor: '#2f2f2f',
  height: 30,
  width: 80
}

Button.defaultProps = {
    color: 'steelblue'
}

Button.propTypes = {
    text: PropTypes.string,
    color: PropTypes.string,
}


export default Button
