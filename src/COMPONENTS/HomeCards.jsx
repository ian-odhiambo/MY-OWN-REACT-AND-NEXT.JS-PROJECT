import React from 'react'
import {Link} from 'react-router-dom'
import Card from './Card'

const HomeCards = () => {
  return (
     <section className="py-4">
        <div className="container-xl lg:container m-auto">
          <div className="grid grig-cols-1 md:grid-cols-2 gap-4 p-4 rounded-lg">

            <Card >
              <h1 className="text-2xl font-bold">
                For Developers</h1>
                <p className="mt-2 mb-4">
                  Browse Our React Jobs and Start your Career today
                </p>
                <Link to="/jobs" className="inline-block bg-black text-white rounded-lg px-4 py-2 hover:bg-gray-800">
                  Browse Jobs
                </Link>
            </Card>

            <Card bg="bg-indigo-200">
              <h1 className="text-2xl font-bold">For Employers</h1>
              <p className="mt-2 mb-4">List your job to find the perfect developer for the role</p>
              <Link to="/add-job" className="inline-block bg-black text-white rounded-lg px-4 py-2 hover:bg-gray-800">
                Add Job
              </Link>
            </Card>
          </div>
        </div>
      </section>
  )
}

export default HomeCards