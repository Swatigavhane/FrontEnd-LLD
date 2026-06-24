import React, { useEffect } from "react"

const Dashboard = () => {

    useEffect(() => {
        return () => {
            console.log('unmounting')
        }
    },[])

  return <h4>DashBoard</h4>
}
export default Dashboard;