import React from 'react'

function Header({user}) {
  return (
    <div>
    <h2>To-Do-List</h2>
    <h3>Hello {user}</h3>
    </div>
  )
}

export default Header;