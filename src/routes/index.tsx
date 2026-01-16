import { createFileRoute } from '@tanstack/react-router'
export const Route = createFileRoute('/')({
  component: App,
})


import { Header } from '../components/Header'
import { Navbar } from '@/components/Navbar'
import { Categories } from '@/components/Categories'
import { Menu } from '@/components/Menu'
import { Testimonials } from '@/components/Testimonials'
import { Services } from '@/components/Services'
import { Footer } from '@/components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <Header />
      <Categories />
      <Menu />
      <Testimonials />
      <Services />
      <Footer />
    </>
  )
}
