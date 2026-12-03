import { useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Menu, X, CalendarDays, Users,
  BedDouble, Waves, Utensils, Sparkles, MapPin, Instagram, Facebook,
  ChevronDown, Check, Leaf, Clock3, Coffee, Wifi, CarFront, Dumbbell
} from 'lucide-react';

const photos = {
  hero: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=2200&q=88',
  suite: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85',
  deluxe: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
  villa: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
  pool: 'https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?auto=format&fit=crop&w=1600&q=85',
  dining: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=85',
  spa: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85',
  landscape: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1800&q=85'
};

const rooms = [
  { name: 'The Garden Room', type: 'KING ROOM · GARDEN VIEW', price: '₹8,500', size: '32 m²', guests: '2 guests', image: photos.deluxe, description: 'A serene retreat with considered details, soft natural light and a private garden outlook.' },
  { name: 'The Signature Suite', type: 'ONE BEDROOM · PRIVATE BALCONY', price: '₹14,500', size: '58 m²', guests: '2–3 guests', image: photos.suite, description: 'Generous space to slow down, with a separate living area and a balcony made for lingering.' },
  { name: 'The Private Villa', type: 'TWO BEDROOMS · PLUNGE POOL', price: '₹24,000', size: '110 m²', guests: '4 guests', image: photos.villa, description: 'Your own secluded sanctuary, designed for unhurried days and meaningful time together.' }
];

const experiences = [
  { icon: Waves, title: 'Poolside calm', copy: 'Take the long way through the afternoon. Our tranquil pool is made for doing absolutely nothing.' },
  { icon: Utensils, title: 'A table worth sharing', copy: 'Season-led menus, thoughtful ingredients and the pleasure of one more course.' },
  { icon: Sparkles, title: 'Restore & renew', copy: 'Find your rhythm with restorative treatments and rituals inspired by the natural world.' }
];

function SectionLabel({ children }) {
  return <div className="section-label"><span />{children}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [arrival, setArrival] = useState('');
  const [departure, setDeparture] = useState('');
  const [guests, setGuests] = useState('2 guests');
  const [roomsCount, setRoomsCount] = useState('1 room');
  const [notice, setNotice] = useState('');

  const today = new Date().toISOString().split('T')[0];
  const closeMenu = () => setMenuOpen(false);
  const submitBooking = (event) => {
    event.preventDefault();
    if (!arrival || !departure) {
      setNotice('Choose your arrival and departure dates to continue.');
      return;
    }
    if (departure <= arrival) {
      setNotice('Departure must be after your arrival date.');
      return;
    }
    setNotice(`Your stay enquiry is ready: ${arrival} to ${departure}, ${guests}, ${roomsCount}. Please contact the hotel to confirm availability and rates.`);
  };

  return (
    <div className="site-shell">
      <div className="announcement"><span>AN INVITATION TO SLOW DOWN</span><span className="announcement-right">A considered stay. A lasting feeling.</span></div>
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Aurelia Hotel home">
          <span className="brand-mark">A</span><span className="brand-copy"><strong>AURELIA</strong><small>HOTEL & RETREAT</small></span>
        </a>
        <button className="mobile-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#stay" onClick={closeMenu}>Stay</a><a href="#experience" onClick={closeMenu}>Experience</a><a href="#dining" onClick={closeMenu}>Dining</a><a href="#story" onClick={closeMenu}>Our story</a><a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-book" href="#booking" onClick={closeMenu}>Book your stay <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <img className="hero-image" src={photos.hero} alt="A tranquil luxury resort surrounded by lush greenery and water" />
          <div className="hero-shade" />
          <div className="hero-content">
            <SectionLabel>YOUR PRIVATE ESCAPE</SectionLabel>
            <h1>A quieter kind<br/>of <em>luxury.</em></h1>
            <p>Where thoughtful details, soulful spaces and the beauty of nature come together.</p>
            <a href="#stay" className="light-link">Discover the stay <span><ArrowDown size={16}/></span></a>
          </div>
          <div className="hero-caption"><span>01 / 03</span><span>AN EXPERIENCE BY AURELIA</span></div>
          <div className="hero-vertical">SLOW LIVING · THOUGHTFUL HOSPITALITY</div>
        </section>

        <section className="booking-wrap" id="booking">
          <form className="booking-bar" onSubmit={submitBooking}>
            <div className="booking-intro"><span>MAKE YOURSELF AT HOME</span><strong>Plan your stay</strong></div>
            <label className="booking-field"><span><CalendarDays size={16}/> CHECK IN</span><input aria-label="Check in date" type="date" min={today} value={arrival} onChange={e => {setArrival(e.target.value); setNotice('');}} required /></label>
            <label className="booking-field"><span><CalendarDays size={16}/> CHECK OUT</span><input aria-label="Check out date" type="date" min={arrival || today} value={departure} onChange={e => {setDeparture(e.target.value); setNotice('');}} required /></label>
            <label className="booking-field select-field"><span><Users size={16}/> GUESTS</span><select value={guests} onChange={e => setGuests(e.target.value)}><option>1 guest</option><option>2 guests</option><option>3 guests</option><option>4 guests</option><option>5+ guests</option></select></label>
            <label className="booking-field select-field"><span><BedDouble size={16}/> ROOMS</span><select value={roomsCount} onChange={e => setRoomsCount(e.target.value)}><option>1 room</option><option>2 rooms</option><option>3 rooms</option><option>4 rooms</option></select></label>
            <button className="booking-submit" type="submit">Check availability <ArrowRight size={17}/></button>
          </form>
          {notice && <div className="booking-notice" role="status">{notice}</div>}
        </section>

        <section className="intro section-pad" id="story">
          <div className="intro-aside"><SectionLabel>THE AURELIA FEELING</SectionLabel><span className="intro-index">01 — 04</span></div>
          <div className="intro-main"><h2>Some places stay<br/>with you <em>forever.</em></h2><div className="intro-bottom"><p>Not simply a place to stay, but a place to feel. At Aurelia, we believe true luxury lives in the little things: a warm welcome, a slower morning, a moment that becomes a memory.</p><a className="text-link" href="#experience">The art of staying <ArrowUpRight size={16}/></a></div></div>
          <div className="intro-image"><img src={photos.pool} alt="Quiet resort swimming pool framed by tropical greenery"/><span>THE ART OF UNHURRIED LIVING</span></div>
        </section>

        <section className="rooms-section section-pad" id="stay">
          <div className="section-heading"><div><SectionLabel>REST, REIMAGINED</SectionLabel><h2>Find your <em>somewhere.</em></h2></div><p>Spaces that invite you to exhale. Each room is a thoughtful balance of comfort, character and calm.</p></div>
          <div className="room-grid">
            {rooms.map((room, i) => <article className="room-card" key={room.name}>
              <a className="room-image" href="#booking"><img src={room.image} alt={room.name}/><span className="room-number">0{i+1}</span><span className="image-arrow"><ArrowUpRight size={20}/></span></a>
              <div className="room-meta"><span>{room.type}</span><span>{room.size}</span></div>
              <div className="room-title-row"><h3>{room.name}</h3><strong>{room.price}<small> / night</small></strong></div>
              <p>{room.description}</p>
              <div className="room-footer"><span><Users size={14}/> {room.guests}</span><a href="#booking">Explore room <ArrowRight size={15}/></a></div>
            </article>)}
          </div>
          <div className="center-action"><a className="outline-link" href="#booking">Explore all accommodations <ArrowUpRight size={16}/></a></div>
        </section>

        <section className="quote-band">
          <div className="quote-image"><img src={photos.landscape} alt="Calm ocean landscape at golden hour"/></div>
          <div className="quote-content"><span className="quote-mark">“</span><blockquote>Luxury is not about having more. It is about making room for what matters.</blockquote><span className="quote-credit">THE AURELIA PHILOSOPHY</span></div>
        </section>

        <section className="experience-section section-pad" id="experience">
          <div className="section-heading"><div><SectionLabel>THE GOOD THINGS IN LIFE</SectionLabel><h2>Make time for <em>you.</em></h2></div><p>From slow mornings to memorable evenings, discover the little experiences that make a stay feel like yours.</p></div>
          <div className="experience-grid">
            {experiences.map((item, i) => <article className="experience-card" key={item.title}><div className="experience-icon"><item.icon size={22}/></div><span className="experience-no">0{i+1}</span><h3>{item.title}</h3><p>{item.copy}</p><a href="#contact" aria-label={`Enquire about ${item.title}`}><ArrowUpRight size={18}/></a></article>)}
          </div>
        </section>

        <section className="dining-section" id="dining">
          <div className="dining-image"><img src={photos.dining} alt="Beautifully presented fine dining table"/></div>
          <div className="dining-copy"><SectionLabel>GATHER AROUND THE TABLE</SectionLabel><h2>Good food.<br/><em>Good company.</em></h2><p>Food has a way of bringing us together. Discover a menu shaped by the seasons, inspired by the region and served with genuine warmth.</p><div className="dining-details"><span><Utensils size={17}/> Thoughtful seasonal menus</span><span><Coffee size={17}/> All-day dining</span></div><a className="light-outline" href="#contact">Discover dining <ArrowUpRight size={16}/></a></div>
        </section>

        <section className="amenities section-pad">
          <div className="amenities-heading"><SectionLabel>THE DETAILS, TAKEN CARE OF</SectionLabel><h2>Everything you need.<br/><em>Nothing you don't.</em></h2></div>
          <div className="amenities-list">
            <div><Waves/><span>Swimming pool</span><Check/></div><div><Sparkles/><span>Wellness & spa</span><Check/></div><div><Utensils/><span>Signature dining</span><Check/></div><div><Wifi/><span>Complimentary Wi-Fi</span><Check/></div><div><CarFront/><span>Valet parking</span><Check/></div><div><Dumbbell/><span>Fitness studio</span><Check/></div>
          </div>
        </section>

        <section className="closing-cta">
          <img src={photos.spa} alt="Peaceful spa interior with natural textures"/>
          <div className="closing-overlay"/>
          <div className="closing-content"><SectionLabel>YOUR TIME STARTS HERE</SectionLabel><h2>Come away.<br/><em>Come back to you.</em></h2><p>A little distance from the everyday can bring you closer to what matters.</p><a className="light-link" href="#booking">Reserve your stay <span><ArrowUpRight size={16}/></span></a></div>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div className="footer-main">
          <div className="footer-brand"><a className="brand brand-light" href="#home"><span className="brand-mark">A</span><span className="brand-copy"><strong>AURELIA</strong><small>HOTEL & RETREAT</small></span></a><p>A quieter kind of luxury.<br/>A more meaningful kind of stay.</p></div>
          <div className="footer-col"><span className="footer-title">EXPLORE</span><a href="#stay">Rooms & suites</a><a href="#experience">Experiences</a><a href="#dining">Dining</a><a href="#story">Our story</a></div>
          <div className="footer-col"><span className="footer-title">GET IN TOUCH</span><a href="mailto:hello@aureliahotel.com">hello@aureliahotel.com</a><a href="tel:+910000000000">+91 00000 00000</a><span className="footer-muted">Location details to be added</span></div>
          <div className="footer-col footer-social"><span className="footer-title">FOLLOW OUR STORY</span><div><a href="#contact" aria-label="Instagram"><Instagram/></a><a href="#contact" aria-label="Facebook"><Facebook/></a></div><span className="footer-muted">Moments worth remembering.</span></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} AURELIA HOTEL. ALL RIGHTS RESERVED.</span><span>MADE FOR THE ART OF STAYING.</span><a href="#home">BACK TO TOP ↑</a></div>
      </footer>
    </div>
  );
}

export default App;