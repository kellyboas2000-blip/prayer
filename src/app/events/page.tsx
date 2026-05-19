import { MapPin, Clock, Calendar as CalendarIcon, Info } from 'lucide-react';

export default function Events() {
  const events = [
    {
      id: 1,
      title: "Community Outreach",
      date: "May 24, 2024",
      time: "10:00 AM - 2:00 PM",
      location: "Central Park Community Center",
      description: "Join us as we distribute food and supplies to our neighbors in need.",
      category: "Outreach",
    },
    {
      id: 2,
      title: "Sunday Worship Services",
      date: "May 26, 2024",
      time: "9:00 AM & 11:00 AM",
      location: "Main Sanctuary",
      description: "Weekly worship service with live music and biblical teaching.",
      category: "Worship",
    },
    {
      id: 3,
      title: "Youth Night: Pizza & Praise",
      date: "May 29, 2024",
      time: "7:00 PM - 9:00 PM",
      location: "Grace Church Hall",
      description: "A fun evening for middle and high school students to connect and worship.",
      category: "Youth",
    },
    {
      id: 4,
      title: "Women's Bible Study",
      date: "June 1, 2024",
      time: "9:30 AM - 11:00 AM",
      location: "Fireside Room",
      description: "A morning of study, prayer, and fellowship for women of all ages.",
      category: "Study",
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Upcoming Events</h1>
        <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
          There&apos;s always something happening at Grace Church. Join us!
        </p>
      </div>

      <div className="space-y-8">
        {events.map((event) => (
          <div key={event.id} className="bg-white p-8 rounded-2xl border border-muted shadow-sm hover:border-primary/20 transition-all flex flex-col md:flex-row gap-8">
            <div className="md:w-1/4 flex flex-col justify-center items-center text-center p-6 bg-primary/5 rounded-xl">
              <CalendarIcon className="w-8 h-8 text-primary mb-2" />
              <span className="text-2xl font-black text-foreground">{event.date.split(',')[0]}</span>
              <span className="text-primary font-bold">{event.date.split(',')[1]}</span>
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-bold text-primary uppercase tracking-wider px-2 py-0.5 bg-primary/10 rounded">
                  {event.category}
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-3">{event.title}</h3>
              <p className="text-foreground/70 mb-6">{event.description}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-foreground/60">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary/60" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary/60" />
                  <span>{event.location}</span>
                </div>
              </div>
            </div>

            <div className="md:w-1/4 flex items-center justify-center">
              <button className="w-full bg-white text-primary border border-primary px-6 py-3 rounded-xl font-bold hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2 group">
                <Info className="w-5 h-5" />
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
