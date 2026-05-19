import { Play, Calendar, User } from 'lucide-react';

export default function Sermons() {
  const sermons = [
    {
      id: 1,
      title: "Walking in Grace: Finding Hope in Hard Times",
      speaker: "Pastor John Smith",
      date: "May 19, 2024",
      description: "A deep dive into how God's grace sustains us during the most challenging seasons of life.",
      category: "Hope",
    },
    {
      id: 2,
      title: "Building a Legacy of Faith",
      speaker: "Dr. Sarah Adams",
      date: "May 12, 2024",
      description: "How the choices we make today impact the generations that follow.",
      category: "Legacy",
    },
    {
      id: 3,
      title: "The Power of Community",
      speaker: "Pastor John Smith",
      date: "May 5, 2024",
      description: "Exploring why we are stronger together and how to build authentic biblical community.",
      category: "Community",
    },
    {
      id: 4,
      title: "Stewarding Your Talents",
      speaker: "Minister Michael Lee",
      date: "April 28, 2024",
      description: "Using what God has given you to serve others and glorify Him.",
      category: "Service",
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Sermon Archive</h1>
        <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
          Catch up on previous messages and grow in your understanding of God&apos;s Word.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {sermons.map((sermon) => (
          <div key={sermon.id} className="bg-white rounded-2xl overflow-hidden border border-muted shadow-sm hover:shadow-md transition-shadow group flex flex-col sm:flex-row">
            <div className="sm:w-48 bg-primary/10 flex items-center justify-center relative min-h-[150px]">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Play className="w-6 h-6 text-primary fill-primary ml-1" />
              </div>
            </div>
            <div className="p-6 flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold text-primary uppercase tracking-wider px-2 py-0.5 bg-primary/10 rounded">
                  {sermon.category}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{sermon.title}</h3>
              <p className="text-foreground/70 text-sm mb-4 line-clamp-2">{sermon.description}</p>

              <div className="flex flex-wrap gap-4 mt-auto pt-4 border-t border-muted text-xs text-foreground/50">
                <div className="flex items-center gap-1">
                  <User className="w-3 h-3" />
                  <span>{sermon.speaker}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  <span>{sermon.date}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
