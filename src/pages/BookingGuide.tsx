import { Link } from 'react-router-dom';
import { ArrowRight, Banknote, CalendarDays, MapPin, UsersRound } from 'lucide-react';
import { Header } from '@/components/Header';
import Footer from '@/components/Footer';
import { SEO } from '@/components/SEO';
import { Button } from '@/components/ui/button';

const BookingGuide = () => (
  <div className="min-h-screen bg-background">
    <SEO
      title="Karachi Court Booking Guide | BookedHours"
      description="A practical Karachi court booking guide: compare venue details and hourly rates, check a time slot, understand payment confirmation, and find players."
      canonical="https://www.bookedhours.com/booking-guide"
    />
    <Header />

    <main>
      <section className="border-b bg-muted/40">
        <div className="container mx-auto max-w-5xl px-4 py-12 md:py-16">
          <p className="mb-3 text-sm font-medium text-primary">BookedHours · Karachi</p>
          <h1 className="max-w-3xl text-3xl font-bold leading-tight md:text-5xl">
            A practical guide to booking a sports court
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
            Compare the details that matter before you travel: the sport and court, location,
            opening hours, listed facilities, hourly price, and whether your chosen time is still open.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/venues">Browse venues <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/courts">Compare individual courts</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-5xl px-4 py-10 md:py-14">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(260px,0.7fr)] md:gap-14">
          <div>
            <h2 className="text-2xl font-semibold">What to check before choosing</h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              BookedHours lists courts run by venue operators. Compare the information on each
              listing rather than choosing by price alone; facilities and rules can differ from one
              court to another.
            </p>
            <ul className="mt-6 space-y-5">
              <li>
                <h3 className="font-semibold">Match the court to your game</h3>
                <p className="mt-1 leading-6 text-muted-foreground">
                  Check the sport type, court name, photos, and description. If your group needs a
                  particular format or equipment, confirm it with the venue using the contact details
                  shown on its page.
                </p>
              </li>
              <li>
                <h3 className="font-semibold">Check the journey and opening hours</h3>
                <p className="mt-1 leading-6 text-muted-foreground">
                  Review the listed area, address, hours, and directions before booking. Venue pages
                  may also show amenities and a direct phone or email contact when provided by the
                  operator.
                </p>
              </li>
              <li>
                <h3 className="font-semibold">Treat the hourly price as a starting point</h3>
                <p className="mt-1 leading-6 text-muted-foreground">
                  A listing shows the court’s base hourly rate. Your session total depends on its
                  duration and any active date or time pricing. Review the total shown for your
                  selected slot before submitting the reservation.
                </p>
              </li>
            </ul>
          </div>

          <aside className="border-t pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <h2 className="text-xl font-semibold">About the listings</h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              Court descriptions, facilities, hours, and contact details are supplied by venue
              operators and may change. If a detail affects your visit, confirm it with the venue
              before setting out. Public listings currently focus on Karachi; locations and sports
              depend on the courts available on the site.
            </p>
            <p className="mt-5 text-sm leading-6 text-muted-foreground">
              Need help with a booking? Contact BookedHours at{' '}
              <a className="font-medium text-foreground underline underline-offset-4" href="mailto:support@bookedhours.com">
                support@bookedhours.com
              </a>{' '}
              or <a className="font-medium text-foreground underline underline-offset-4" href="tel:+923472751351">+92 347 2751351</a>.
            </p>
          </aside>
        </div>
      </section>

      <section className="border-y bg-muted/30">
        <div className="container mx-auto max-w-5xl px-4 py-10 md:py-14">
          <h2 className="text-2xl font-semibold">From an open slot to a confirmed booking</h2>
          <ol className="mt-7 grid gap-8 md:grid-cols-3">
            <li>
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="font-semibold">1. Choose a venue and court</h3>
              <p className="mt-2 leading-6 text-muted-foreground">
                Browse by sport or location, then check the court page for its address, hours,
                amenities, and listed price.
              </p>
            </li>
            <li>
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <CalendarDays className="h-5 w-5" />
              </div>
              <h3 className="font-semibold">2. Select a date and time</h3>
              <p className="mt-2 leading-6 text-muted-foreground">
                Check the court calendar and choose an open slot. Bookings and venue-blocked times
                affect availability, so complete the reservation flow promptly.
              </p>
            </li>
            <li>
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Banknote className="h-5 w-5" />
              </div>
              <h3 className="font-semibold">3. Follow the payment instructions</h3>
              <p className="mt-2 leading-6 text-muted-foreground">
                A new reservation is pending payment. Follow the venue’s instructions at checkout
                and submit payment proof as shown. The venue owner confirms the booking after
                verifying payment.
              </p>
            </li>
          </ol>
          <p className="mt-7 text-sm leading-6 text-muted-foreground">
            Sign-in is required at checkout. Read the{' '}
            <Link className="font-medium text-foreground underline underline-offset-4" to="/refund-policy">cancellation and refund policy</Link>{' '}
            before paying; contact support if a policy detail is unclear.
          </p>
        </div>
      </section>

      <section className="container mx-auto max-w-5xl px-4 py-10 md:py-14">
        <div className="grid gap-8 md:grid-cols-2 md:gap-14">
          <div>
            <h2 className="text-2xl font-semibold">Questions players ask</h2>
            <div className="mt-6 space-y-6">
              <div>
                <h3 className="font-semibold">Does the listed rate always equal the total?</h3>
                <p className="mt-2 leading-6 text-muted-foreground">
                  No. The listing rate is hourly. Session length and active date or time pricing can
                  change the total, so check the amount shown for the selected slot.
                </p>
              </div>
              <div>
                <h3 className="font-semibold">When is my reservation confirmed?</h3>
                <p className="mt-2 leading-6 text-muted-foreground">
                  A reservation starts as pending payment. It becomes confirmed after the venue
                  owner verifies the payment proof and updates its status.
                </p>
              </div>
              <div>
                <h3 className="font-semibold">What if a slot changes while I am booking?</h3>
                <p className="mt-2 leading-6 text-muted-foreground">
                  Another booking or a venue block may make a slot unavailable. If checkout reports
                  a conflict, return to the court calendar and choose another open time.
                </p>
              </div>
            </div>
          </div>

          <div className="border-t pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
              <UsersRound className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-2xl font-semibold">Looking for players?</h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              Open matches list sessions where a host is looking for additional players. Guests can
              share a name and contact number with the host. The number is visible only to the
              booking user, court owner, and admin—not to other visitors.
            </p>
            <Button asChild variant="outline" className="mt-5">
              <Link to="/matches">Browse open matches <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
);

export default BookingGuide;