import React from 'react'
import {Button} from '@/components/ui/button'
import { handleLogoutAction } from '@/features/auth/server/auth.action'

const ApplicantDashboard = () => {
  return (
    <div>
    <h1>Hello this is employer dashboard</h1>
    <Button onClick={handleLogoutAction}>Logout</Button>
    </div>
  )
}

export default ApplicantDashboard
