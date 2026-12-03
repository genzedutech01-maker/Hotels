import { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, ContactShadows } from '@react-three/drei';
import { ArrowRight, ArrowUpRight, Menu, X, CalendarDays, Users, Utensils, ChefHat, Leaf, Clock3, MapPin, Instagram, Facebook, Phone, Star, Check, Wine, Coffee } from 'lucide-react';

const images = {
  hero:'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2200&q=90',
  dish1:'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85',
  dish2:'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?auto=format&fit=crop&w=1000&q=85',
  dish3:'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1000&q=85',
  dining:'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=85',
  chef:'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1200&q=85',
  interior:'https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?auto=format&fit=crop&w=1800&q=85',
  dessert:'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1000&q=85'
};

const menuItems = [
  {category:'FROM THE GARDEN',name:'Heirloom Tomato & Burrata',description:'Garden tomatoes, creamy burrata, basil oil, toasted sourdough.',price:'₹595',image:images.dish3,tag:'GUEST FAVOURITE'},
  {category:'THE MAIN EVENT',name:'Herb-Roasted Seasonal Plate',description:'Seasonal vegetables, fragrant herbs, silky mash and house jus.',price:'₹795',image:images.dish2,tag:'CHEF’S PICK'},
  {category:'A SWEET FINISH',name:'Vanilla Bean Panna Cotta',description:'Madagascar vanilla, fresh berries and a delicate citrus glaze.',price:'₹395',image:images.dessert,tag:'MADE IN-HOUSE'}
];


function SignaturePlate(){
  const group=useRef();
  useFrame((state,delta)=>{
    if(group.current){
      group.current.rotation.y += delta*0.12;
      group.current.rotation.z = Math.sin(state.clock.elapsedTime*0.35)*0.035;
    }
  });
  return <group ref={group} rotation={[-0.22,-0.28,-0.08]} scale={1.05}>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.22,0]} receiveShadow>
      <cylinderGeometry args={[1.58,1.58,0.12,96]}/>
      <meshStandardMaterial color="#e8e0d1" roughness={0.24} metalness={0.08}/>
    </mesh>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-0.145,0]}>
      <torusGeometry args={[1.42,0.025,12,96]}/>
      <meshStandardMaterial color="#b99564" metalness={0.72} roughness={0.24}/>
    </mesh>
    <mesh position={[0,-0.12,0]}>
      <cylinderGeometry args={[1.08,1.12,0.045,72]}/>
      <meshStandardMaterial color="#f5eee2" roughness={0.3}/>
    </mesh>
    <Float speed={1.4} rotationIntensity={0.12} floatIntensity={0.12}>
      <mesh position={[-0.35,0.05,0.12]} scale={[0.48,0.18,0.35]} rotation={[0.2,0.4,-0.3]}>
        <sphereGeometry args={[1,32,24]}/><meshStandardMaterial color="#d66c43" roughness={0.3}/>
      </mesh>
      <mesh position={[0.34,0.03,-0.18]} scale={[0.4,0.16,0.3]} rotation={[0.1,-0.5,0.25]}>
        <sphereGeometry args={[1,32,24]}/><meshStandardMaterial color="#b84b32" roughness={0.32}/>
      </mesh>
      <mesh position={[0.12,0.07,0.38]} scale={[0.32,0.14,0.23]} rotation={[0.1,0.7,0.2]}>
        <sphereGeometry args={[1,32,24]}/><meshStandardMaterial color="#e5a65f" roughness={0.3}/>
      </mesh>
      {[-1,0,1].map((n)=><mesh key={n} position={[n*0.36,0.13,-0.45+n*0.08]} rotation={[0.1,n*0.55,-0.45+n*0.5]} scale={[0.12,0.035,0.32]}>
        <sphereGeometry args={[1,24,16]}/><meshStandardMaterial color={n===0?"#617d4b":"#82945b"} roughness={0.65}/>
      </mesh>)}
      <mesh position={[-0.1,0.15,-0.12]} scale={[0.16,0.055,0.16]}>
        <sphereGeometry args={[1,24,16]}/><meshStandardMaterial color="#f3d8a0" roughness={0.38}/>
      </mesh>
    </Float>
  </group>;
}
function HeroScene(){
  return <div className="hero-scene" aria-hidden="true"><Canvas dpr={[1,1.5]} camera={{position:[0,2.4,5.8],fov:38}} gl={{alpha:true,antialias:true}}>
    <ambientLight intensity={1.5}/>
    <directionalLight position={[3,5,4]} intensity={3.2} color="#ffe0b2"/>
    <pointLight position={[-3,1,2]} intensity={2} color="#b6c99a"/>
    <SignaturePlate/>
    <ContactShadows position={[0,-0.42,0]} opacity={0.32} scale={5} blur={2.8}/>
    <Environment preset="studio"/>
  </Canvas></div>;
}

function Eyebrow({children}) { return <div className="eyebrow"><span/>{children}</div>; }

export default function App(){
  const [menuOpen,setMenuOpen]=useState(false);
  const [date,setDate]=useState('');
  const [time,setTime]=useState('19:00');
  const [party,setParty]=useState('2 guests');
  const [name,setName]=useState('');
  const [phone,setPhone]=useState('');
  const [notice,setNotice]=useState('');
  const today=new Date().toISOString().slice(0,10);
  const close=()=>setMenuOpen(false);
  function reserve(e){
    e.preventDefault();
    if(!date){setNotice('Please choose your preferred date.');return;}
    if(!name.trim()||!phone.trim()){setNotice('Please add your name and phone number so our team can confirm your request.');return;}
    const msg=`Hello! I'd like to request a table at The Olive Table. Name: ${name}. Phone: ${phone}. Date: ${date}. Time: ${time}. Party: ${party}. Please confirm availability.`;
    window.open('https://wa.me/?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer');
    setNotice('Your reservation request is ready in WhatsApp. Our team will confirm your table.');
  }
  return <div className="site-shell">
    <div className="topline"><span>GOOD FOOD. GOOD COMPANY. ALWAYS.</span><span>OPEN DAILY · 12 PM — 11 PM</span></div>
    <header className="header">
      <a className="brand" href="#home" onClick={close}><span className="brand-symbol">O</span><span className="brand-name"><b>THE OLIVE TABLE</b><small>RESTAURANT · EST. 2024</small></span></a>
      <button className="mobile-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button>
      <nav className={menuOpen?'nav nav-open':'nav'}><a href="#story" onClick={close}>Our story</a><a href="#menu" onClick={close}>The menu</a><a href="#experience" onClick={close}>The experience</a><a href="#visit" onClick={close}>Find us</a><a className="nav-book" href="#reservation" onClick={close}>Book a table <ArrowUpRight size={15}/></a></nav>
    </header>
    <main>
      <section className="hero" id="home"><img src={images.hero} alt="Warmly lit restaurant dining room with a beautifully set table"/><div className="hero-shade"/><HeroScene/><div className="hero-copy"><Eyebrow>WELCOME TO THE TABLE</Eyebrow><h1>Come hungry.<br/><em>Leave happy.</em></h1><p>Thoughtful plates, seasonal ingredients and the kind of hospitality that makes you want to stay a little longer.</p><a className="hero-link" href="#menu">Explore our menu <span><ArrowRight size={17}/></span></a></div><div className="hero-foot"><span>FRESHLY PREPARED · LOCALLY INSPIRED</span><span>01 — A PLACE TO GATHER</span></div></section>

      <section className="booking-wrap" id="reservation"><form className="booking-card" onSubmit={reserve}>
        <div className="booking-intro"><Eyebrow>YOUR PLACE IS AT THE TABLE</Eyebrow><h2>Make a reservation</h2></div>
        <label><span><CalendarDays/> DATE</span><input type="date" min={today} value={date} onChange={e=>setDate(e.target.value)} required/></label>
        <label><span><Clock3/> TIME</span><select value={time} onChange={e=>setTime(e.target.value)}>{['12:00','12:30','13:00','13:30','18:00','18:30','19:00','19:30','20:00','20:30','21:00','21:30'].map(t=><option key={t}>{t}</option>)}</select></label>
        <label><span><Users/> PARTY SIZE</span><select value={party} onChange={e=>setParty(e.target.value)}>{['1 guest','2 guests','3 guests','4 guests','5 guests','6 guests','7+ guests'].map(x=><option key={x}>{x}</option>)}</select></label>
        <label><span>YOUR NAME</span><input placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} required/></label>
        <label><span>PHONE NUMBER</span><input placeholder="+91" value={phone} onChange={e=>setPhone(e.target.value)} required/></label>
        <button className="book-submit" type="submit">Request a table <ArrowRight/></button>
      </form>{notice&&<p className="notice" role="status">{notice}</p>}<p className="booking-note">Reservation requests are confirmed personally by our team.</p></section>

      <section className="story section-pad" id="story"><div className="story-side"><Eyebrow>MORE THAN A MEAL</Eyebrow><span>01 / OUR PHILOSOPHY</span></div><div className="story-main"><h2>A table for every<br/>kind of <em>together.</em></h2><p>We believe the best moments happen around a table. A spontaneous lunch, a long-awaited celebration, one more story over dessert. We bring honest ingredients, generous flavours and warm hospitality together to make every visit feel special.</p><a className="text-link" href="#experience">Get to know us <ArrowUpRight/></a></div><div className="story-photo"><img src={images.dining} alt="Inviting restaurant interior with warm lighting and tables"/></div></section>

      <section className="menu-section section-pad" id="menu"><div className="section-heading"><div><Eyebrow>MADE WITH CARE, SERVED WITH LOVE</Eyebrow><h2>A little taste of<br/><em>what we do.</em></h2></div><p>Seasonal produce, familiar favourites and a few unexpected delights. Every dish starts with good ingredients and a little imagination.</p></div><div className="menu-grid">{menuItems.map((item,i)=><article className="menu-card" key={item.name}><div className="menu-photo"><img src={item.image} alt={item.name}/><span>{item.tag}</span></div><div className="menu-meta">{item.category}<span>0{i+1}</span></div><div className="menu-title"><h3>{item.name}</h3><b>{item.price}</b></div><p>{item.description}</p></article>)}</div><div className="menu-action"><a className="outline-link" href="#visit">Ask for the full menu <ArrowUpRight/></a><small>Menu and prices may change with seasonal availability.</small></div></section>

      <section className="quote-band"><div className="quote-photo"><img src={images.interior} alt="Restaurant table set for a memorable dinner"/></div><div className="quote-copy"><span className="quote-mark">“</span><blockquote>Great food brings people together. The memories make them stay.</blockquote><small>THE OLIVE TABLE WAY</small></div></section>

      <section className="experience section-pad" id="experience"><div className="experience-head"><Eyebrow>THE LITTLE THINGS MATTER</Eyebrow><h2>Made for <em>moments.</em></h2><p>Whether it is a weekday catch-up or a once-in-a-lifetime celebration, there is always room at our table.</p></div><div className="experience-grid"><article><span className="exp-icon"><ChefHat/></span><small>01 · THE KITCHEN</small><h3>Fresh from our kitchen</h3><p>Made with care, cooked to order and inspired by ingredients at their best.</p></article><article><span className="exp-icon"><Wine/></span><small>02 · THE GATHERING</small><h3>Celebrate together</h3><p>Birthdays, date nights and just-because dinners. Let us make it memorable.</p></article><article><span className="exp-icon"><Leaf/></span><small>03 · THE INGREDIENTS</small><h3>Goodness, naturally</h3><p>We celebrate seasonal flavours and thoughtful sourcing in every plate.</p></article></div></section>

      <section className="chef-section"><div className="chef-photo"><img src={images.chef} alt="Chef preparing a dish in a professional kitchen"/></div><div className="chef-copy"><Eyebrow>A PASSION FOR THE PLATE</Eyebrow><h2>Simple ingredients.<br/><em>Beautifully done.</em></h2><p>Our kitchen is guided by curiosity, craft and respect for the ingredients we work with. We keep things thoughtful, flavours generous and every plate full of character.</p><a className="light-outline" href="#menu">Discover the menu <ArrowUpRight/></a></div></section>

      <section className="visit section-pad" id="visit"><div className="visit-heading"><Eyebrow>WE’LL SAVE YOU A SEAT</Eyebrow><h2>Come on <em>over.</em></h2><p>Good things are better shared. Plan your visit and let us take care of the rest.</p><a className="visit-button" href="#reservation">Book your table <ArrowRight/></a></div><div className="visit-details"><div><MapPin/><span><b>FIND US</b><small>Restaurant address to be added</small></span></div><div><Clock3/><span><b>OPENING HOURS</b><small>Daily · 12:00 PM – 11:00 PM</small></span></div><div><Phone/><span><b>CALL THE TEAM</b><small>+91 00000 00000</small></span></div><div><Coffee/><span><b>GOOD TO KNOW</b><small>Walk-ins welcome, subject to availability</small></span></div></div></section>
    </main>
    <footer className="footer"><div className="footer-main"><div><a className="brand brand-footer" href="#home"><span className="brand-symbol">O</span><span className="brand-name"><b>THE OLIVE TABLE</b><small>RESTAURANT · EST. 2024</small></span></a><p>Good food. Good company.<br/>Always room for one more.</p></div><div className="footer-col"><b>EXPLORE</b><a href="#story">Our story</a><a href="#menu">The menu</a><a href="#experience">The experience</a><a href="#reservation">Reservations</a></div><div className="footer-col"><b>CONTACT</b><a href="tel:+910000000000">+91 00000 00000</a><a href="mailto:hello@theolivetable.com">hello@theolivetable.com</a><span>Address to be updated</span></div><div className="footer-col"><b>FOLLOW ALONG</b><div className="socials"><a href="#visit" aria-label="Instagram"><Instagram/></a><a href="#visit" aria-label="Facebook"><Facebook/></a></div><span>Good things are happening here.</span></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} THE OLIVE TABLE</span><span>MADE FOR THE LOVE OF GOOD FOOD.</span><a href="#home">BACK TO TOP ↑</a></div></footer>
  </div>;
}