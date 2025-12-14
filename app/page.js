import React from 'react'
import Hero from './_components/Hero'
import About from './_components/About'
import TrustedClients from './_components/TrustedClients'
import Services from './_components/Services'
import Contact from './_components/Contact'
import Stats from './_components/Stats'
import Testimonials from './_components/Testimonials'
import Footer from './_components/Footer'

function page() {
  return (
    <div>
      <Hero />
      <About />
      <TrustedClients />
      <Services />
      <Contact />
      <Stats />
      <Testimonials />
      {/* <Footer /> */}
    </div>
  )
}

export default page
