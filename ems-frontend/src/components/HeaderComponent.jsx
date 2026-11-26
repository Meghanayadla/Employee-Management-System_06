import React from 'react'

const HeaderComponent = () => {
  return (
    <div>
        <header>
            <nav className="navbar navbar-dark bg-dark w-100">
                <div className="container-fluid">
                    <a className="navbar-brand text-white" href="/">
                        Employee Management System
                    </a>
                </div>
            </nav>
        </header>
    </div>
  )
}

export default HeaderComponent