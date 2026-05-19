export default function Footer() {
  return (
    <footer className="bg-white border-t border-muted py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold text-primary mb-4">Grace Church</h3>
            <p className="text-foreground/70">
              A community where everyone is welcome to experience the love and grace of God.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-foreground/70">
              <li><a href="/sermons" className="hover:text-primary transition-colors">Sermons</a></li>
              <li><a href="/prayer-wall" className="hover:text-primary transition-colors">Prayer Wall</a></li>
              <li><a href="/events" className="hover:text-primary transition-colors">Events</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <p className="text-foreground/70">123 Grace Way, Faith City, FC 12345</p>
            <p className="text-foreground/70">contact@gracechurch.org</p>
            <p className="text-foreground/70">(555) 123-4567</p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-muted text-center text-foreground/50">
          <p>&copy; {new Date().getFullYear()} Grace Church. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
