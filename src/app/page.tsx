import Link from 'next/link';
import { Heart, BookOpen, Calendar, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center text-center px-4 overflow-hidden bg-primary/5">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/50" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6">
            Welcome to <span className="text-primary">Grace Church</span>
          </h1>
          <p className="text-xl md:text-2xl text-foreground/80 mb-10 max-w-2xl mx-auto">
            A place to find peace, community, and the transformative love of God. Join us as we journey together in faith.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/prayer-wall"
              className="bg-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-secondary transition-all transform hover:scale-105"
            >
              Request Prayer
            </Link>
            <Link
              href="/sermons"
              className="bg-white text-primary border-2 border-primary px-8 py-4 rounded-full text-lg font-semibold hover:bg-primary/5 transition-all"
            >
              Watch Sermons
            </Link>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Mission</h2>
          <div className="h-1.5 w-20 bg-accent mx-auto rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center p-8 bg-white rounded-2xl shadow-sm border border-muted hover:shadow-md transition-shadow">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
              <Heart className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-4">Loving Community</h3>
            <p className="text-foreground/70">
              We believe in building a space where every person feels seen, heard, and loved unconditionally.
            </p>
          </div>
          <div className="text-center p-8 bg-white rounded-2xl shadow-sm border border-muted hover:shadow-md transition-shadow">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
              <BookOpen className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-4">Faith Growth</h3>
            <p className="text-foreground/70">
              Providing resources and teaching to help you deepen your understanding and relationship with God.
            </p>
          </div>
          <div className="text-center p-8 bg-white rounded-2xl shadow-sm border border-muted hover:shadow-md transition-shadow">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
              <Calendar className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-4">Active Service</h3>
            <p className="text-foreground/70">
              Living out our faith by serving our local community and supporting those in need.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Sermon */}
      <section className="bg-muted/30 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <div className="aspect-video bg-foreground/10 rounded-2xl flex items-center justify-center relative overflow-hidden group cursor-pointer">
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/30 transition-colors" />
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl z-10 group-hover:scale-110 transition-transform">
                  <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-primary border-b-[10px] border-b-transparent ml-1" />
                </div>
              </div>
            </div>
            <div className="flex-1 text-left">
              <span className="text-primary font-semibold uppercase tracking-wider">Latest Sermon</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6">Walking in Grace: Finding Hope in Hard Times</h2>
              <p className="text-lg text-foreground/70 mb-8">
                Join Pastor John as he explores what it means to rely on God&apos;s strength when life feels overwhelming.
                Discover the peace that surpasses all understanding.
              </p>
              <Link href="/sermons" className="inline-flex items-center gap-2 text-primary font-bold hover:underline">
                See all sermons <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold">Upcoming Events</h2>
            <div className="h-1 w-12 bg-accent mt-2 rounded-full" />
          </div>
          <Link href="/events" className="text-primary font-semibold hover:underline flex items-center gap-1">
            View calendar <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { date: 'MAY 24', title: 'Community Outreach', time: '10:00 AM' },
            { date: 'MAY 26', title: 'Sunday Worship', time: '9:00 AM & 11:00 AM' },
            { date: 'MAY 29', title: 'Youth Night', time: '7:00 PM' },
          ].map((event, i) => (
            <div key={i} className="flex gap-6 p-6 bg-white border border-muted rounded-xl hover:border-primary/30 transition-colors cursor-default">
              <div className="flex flex-col items-center justify-center min-w-[70px] h-[70px] bg-primary/5 text-primary rounded-lg">
                <span className="text-xs font-bold leading-none">{event.date.split(' ')[0]}</span>
                <span className="text-xl font-extrabold">{event.date.split(' ')[1]}</span>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-1">{event.title}</h4>
                <p className="text-foreground/60 text-sm">{event.time}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
