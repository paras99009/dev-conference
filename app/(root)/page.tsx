import EventCard from "@/components/EventCard"
import ExploreBtn from "@/components/ExploreBtn"
import { title } from "process"

import { events } from "@/lib/constants"
// const events = [
//   {image: '/images/event1.png', title: 'Event 1', slug : 'event-1', location: 'location-1',date: 'date-1', time:'time-1'},
//   {image: '/images/event2.png', title: 'Event 2', slug : 'event-2', location: 'location-2',date: 'date-2', time:'time-2'},
//   {image: '/images/event3.png', title: 'Event 3', slug : 'event-3', location: 'location-3',date: 'date-3', time:'time-3'},
// ]
const page = () => {
  return (
    <section>
      <h1 className="text-center">The Hub Of Web Events <br /> You Can`t Miss</h1>
      <p className="text-center mt-5 ">Discover upcoming events, workshops, and conferences for web developers.</p>
      <ExploreBtn />
      <div className="mt-20 space-y-7">
        <h3>Featured Events</h3>
         <ul className="events">
                    {events && events.length > 0 && events.map((event) => (
                        <li key={event.title} className="list-none">
                            <EventCard {...event} />
                        </li>
                    ))}
                </ul>

      </div>
    </section>
  )
}

export default page
