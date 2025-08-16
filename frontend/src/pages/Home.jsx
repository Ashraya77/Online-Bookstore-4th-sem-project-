import React from 'react'
import Banner1 from '../components/Banner1'
import RecentlyAdded from '../Home/RecentlyAdded'
import FavBook from '../Home/FavBook'
import PromoBanner from '../Home/PromoBanner'
import MyFooter from '../components/MyFooter'

function Home() {
  return (
    <div>
      <Banner1/>
      <RecentlyAdded/>
      <FavBook/>
      <PromoBanner/>
      <MyFooter/>
    </div>
  )
}

export default Home