import React, { useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router'

function ProtectedLayout() {
  return (
    <main>
      <Outlet />
    </main>
  )
}


export default ProtectedLayout