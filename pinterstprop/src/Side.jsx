
import React from 'react'

const Side = () => {
  return (
    <aside className="sidebar">

      <h3>Menu</h3>

<div className="side-item active">
  <i className="ri-home-5-line"></i>
  <p>Home</p>
</div>

<div className="side-item">
  <i className="ri-search-line"></i>
  <p>Explore</p>
</div>

<div className="side-item">
  <i className="ri-add-box-line"></i>
  <p>Create Pin</p>
</div>

<div className="side-item">
  <i className="ri-pushpin-line"></i>
  <p>Saved</p>
</div>

<div className="side-item">
  <i className="ri-settings-3-line"></i>
  <p>Settings</p>
</div>

<div className="side-bottom">
  <p>Welcome to Pinterest!</p>
  <small>Find your next inspiration.</small>
</div>

    </aside>
  )
}

export default Side
