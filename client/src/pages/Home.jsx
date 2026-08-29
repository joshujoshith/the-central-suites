// Home page - assembles all homepage sections in order.
import HomeHero from './home/HomeHero'
import AboutHighlight from './home/AboutHighlight'
import FeaturedRooms from './home/FeaturedRooms'
import EventsPreview from './home/EventsPreview'
import PackagesPreview from './home/PackagesPreview'
import WhyChooseUs from './home/WhyChooseUs'
import GalleryPreview from './home/GalleryPreview'
import Testimonials from './home/Testimonials'
import Location from './home/Location'

export default function Home() {
  return (
    <>
      <HomeHero />
      <AboutHighlight />
      <FeaturedRooms />
      <EventsPreview />
      <PackagesPreview />
      <WhyChooseUs />
      <GalleryPreview />
      <Testimonials />
      <Location />
    </>
  )
}
