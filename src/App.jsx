import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Html } from '@react-three/drei';
import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, Check, Clock3, MapPin, Menu as MenuIcon, Phone, Users, Utensils, X } from 'lucide-react';

const menuItems = [
  { group: 'TO BEGIN', name: 'Burrata & Heirloom Tomato', detail: 'Whipped basil oil · aged balsamic · grilled sourdough', price: '₹595', note: 'HOUSE FAVOURITE' },
  { group: 'FROM THE KITCHEN', name: 'Wild Mushroom Risotto', detail: 'Slow-stirred arborio · parmesan · thyme · truffle', price: '₹745', note: 'VEGETARIAN' },
  { group: 'FROM THE KITCHEN', name: 'Herb-Roasted Chicken', detail: 'Pan jus · seasonal vegetables · potato purée', price: '₹895', note: 'CHEF’S PICK' },
  { group: 'A LITTLE SWEET', name: 'Vanilla Bean Panna Cotta', detail: 'Seasonal berries · citrus · almond crumb', price: '₹395', note: 'MADE IN-HOUSE' }
];

const tables = [
  { id: 'T01', name: 'Window table', seats: 2, x: -3.15, z: -2.2 },
  { id: 'T02', name: 'Garden table', seats: 4, x: 0, z: -2.35 },
  { id: 'T03', name: 'Corner table', seats: 2, x: 3.05, z: -2.2 },
  { id: 'T04', name: 'Lounge table', seats: 4, x: -3.1, z: -4.75 },
  { id: 'T05', name: 'Centre table', seats: 4, x: 0, z: -4.8 },
  { id: 'T06', name: 'Quiet table', seats: 2, x: 3.1, z: -4.75 }
];

function Door({ side, progress }) {
  const hinge = useRef();
  const left = side === 'left';
  useFrame(() => {
    if (hinge.current) {
      const target = left ? -1.22 * progress : 1.22 * progress;
      hinge.current.rotation.y += (target - hinge.current.rotation.y) * 0.09;
    }
  });
  return <group ref={hinge} position={[left ? -1.12 : 1.12, 0, 2.15]}>
    <group position={[left ? .56 : -.56, 1.48, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.12, 2.96, .16]} />
        <meshStandardMaterial color="#493426" roughness={.34} />
      </mesh>
      <mesh position={[0, .05, .087]}>
        <boxGeometry args={[.78, 2.56, .025]} />
        <meshStandardMaterial color="#654632" roughness={.42} />
      </mesh>
      {[.46, -.48].map(y => <mesh key={y} position={[0, y, .11]}>
        <boxGeometry args={[.82, .035, .025]} />
        <meshStandardMaterial color="#b99158" metalness={.72} roughness={.24} />
      </mesh>)}
      <mesh position={[left ? .36 : -.36, -.03, .18]}>
        <sphereGeometry args={[.055, 20, 20]} />
        <meshStandardMaterial color="#d8b16f" metalness={.8} roughness={.2} />
      </mesh>
      <mesh position={[left ? .36 : -.36, -.03, .14]}>
        <cylinderGeometry args={[.025, .025, .22, 16]} />
        <meshStandardMaterial color="#d8b16f" metalness={.8} roughness={.2} />
      </mesh>
    </group>
  </group>;
}

function Chair({ x, z, rotation = 0 }) {
  return <group position={[x, 0, z]} rotation={[0, rotation, 0]}>
    <mesh position={[0, .48, 0]} castShadow>
      <boxGeometry args={[.66, .12, .62]} />
      <meshStandardMaterial color="#314438" roughness={.72} />
    </mesh>
    <mesh position={[0, .91, .24]} castShadow>
      <boxGeometry args={[.66, .82, .1]} />
      <meshStandardMaterial color="#314438" roughness={.72} />
    </mesh>
    {[[-.24, -.22], [.24, -.22], [-.24, .22], [.24, .22]].map(([a,b],i)=><mesh key={i} position={[a,.23,b]}>
      <cylinderGeometry args={[.035,.045,.48,10]} />
      <meshStandardMaterial color="#493b2c" roughness={.6} />
    </mesh>)}
  </group>;
}

function DiningTable({ table, selected, onSelect }) {
  const [hovered, setHovered] = useState(false);
  const color = selected ? '#c69a5c' : hovered ? '#b98c53' : '#806344';
  return <group position={[table.x, 0, table.z]}
    onClick={(e)=>{e.stopPropagation();onSelect(table.id);}}
    onPointerOver={(e)=>{e.stopPropagation();setHovered(true);document.body.style.cursor='pointer';}}
    onPointerOut={()=>{setHovered(false);document.body.style.cursor='auto';}}>
    <mesh position={[0,.9,0]} castShadow receiveShadow>
      <cylinderGeometry args={[.83,.78,.13,48]} />
      <meshStandardMaterial color={color} roughness={.3} metalness={.08} />
    </mesh>
    <mesh position={[0,.48,0]} castShadow>
      <cylinderGeometry args={[.12,.2,.78,24]} />
      <meshStandardMaterial color="#493b2c" roughness={.5} />
    </mesh>
    <mesh position={[0,.12,0]} castShadow>
      <cylinderGeometry args={[.48,.48,.1,32]} />
      <meshStandardMaterial color="#493b2c" roughness={.55} />
    </mesh>
    {[0,Math.PI/2,Math.PI,Math.PI*1.5].map((a,i)=><group key={i} position={[Math.sin(a)*.93,0,Math.cos(a)*.93]} rotation={[0,a,0]}>
      <Chair x={0} z={0} />
    </group>)}
    <mesh position={[-.23,.99,.12]}>
      <cylinderGeometry args={[.19,.19,.025,32]} />
      <meshStandardMaterial color="#f0e9db" roughness={.24} />
    </mesh>
    <mesh position={[.24,.99,-.1]}>
      <cylinderGeometry args={[.19,.19,.025,32]} />
      <meshStandardMaterial color="#f0e9db" roughness={.24} />
    </mesh>
    <mesh position={[0,1.08,0]}>
      <cylinderGeometry args={[.045,.05,.15,16]} />
      <meshStandardMaterial color="#b98e59" metalness={.55} roughness={.3} />
    </mesh>
    <mesh position={[0,1.19,0]}>
      <sphereGeometry args={[.055,16,16]} />
      <meshStandardMaterial color="#ffd28c" emissive="#e89d4b" emissiveIntensity={1.5} />
    </mesh>
    {selected && <mesh rotation={[-Math.PI/2,0,0]} position={[0,.025,0]}>
      <ringGeometry args={[1.28,1.38,64]} />
      <meshBasicMaterial color="#e5bb7a" />
    </mesh>}
    <Html position={[0,1.52,0]} center distanceFactor={11} style={{pointerEvents:'none'}}>
      <div className={selected?'table-tag table-tag-selected':'table-tag'}>{table.id}</div>
    </Html>
  </group>;
}

function Room({ progress, selectedTable, onSelect }) {
  const { camera } = useThree();
  const smooth = useRef(0);
  useFrame((state, delta) => {
    smooth.current += (progress - smooth.current) * Math.min(1, delta * 2.2);
    const p = smooth.current;
    const travel = p * p * (3 - 2 * p);\n    camera.position.set(0, 2.8 - travel*.35, 10.2 - travel*8.4);
    camera.lookAt(0, 1.25, -1.45 - p*.8);
  });
  return <>
    <color attach="background" args={['#171c18']} />
    <fog attach="fog" args={['#171c18', 13, 27]} />
    <ambientLight intensity={.65} />
    <directionalLight position={[-4,8,5]} intensity={2.3} color="#ffe4bd" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} />
    <pointLight position={[0,4,-3]} intensity={45} distance={13} color="#f4c78b" />
    <pointLight position={[-4,3,-4]} intensity={20} distance={9} color="#e8ad69" />
    <pointLight position={[4,3,-4]} intensity={18} distance={9} color="#e8ad69" />
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.08,-1.5]} receiveShadow>
      <planeGeometry args={[14,15]} />
      <meshStandardMaterial color="#4c493d" roughness={.78} />
    </mesh>
    <mesh position={[0,4.1,-6.8]} receiveShadow>
      <boxGeometry args={[14,8.4,.28]} />
      <meshStandardMaterial color="#26372d" roughness={.88} />
    </mesh>
    <mesh position={[-6.9,3.8,-1.8]}>
      <boxGeometry args={[.25,7.6,10]} />
      <meshStandardMaterial color="#344238" roughness={.85} />
    </mesh>
    <mesh position={[6.9,3.8,-1.8]}>
      <boxGeometry args={[.25,7.6,10]} />
      <meshStandardMaterial color="#344238" roughness={.85} />
    </mesh>
    <mesh position={[0,4.1,2.3]}>
      <boxGeometry args={[14,8.2,.28]} />
      <meshStandardMaterial color="#28382e" roughness={.9} />
    </mesh>
    <mesh position={[-2.25,1.55,2.28]}><boxGeometry args={[2.2,3.1,.42]}/><meshStandardMaterial color="#3c493d" roughness={.8}/></mesh>
    <mesh position={[2.25,1.55,2.28]}><boxGeometry args={[2.2,3.1,.42]}/><meshStandardMaterial color="#3c493d" roughness={.8}/></mesh>
    <mesh position={[0,3.15,2.25]}><boxGeometry args={[2.35,.18,.45]}/><meshStandardMaterial color="#b18a57" metalness={.6} roughness={.3}/></mesh>
    <Door side="left" progress={progress} />
    <Door side="right" progress={progress} />
    {[-4.6,4.6].map((x,i)=><group key={i} position={[x,2.6,-6.58]}>
      <mesh><boxGeometry args={[2.2,3.1,.12]}/><meshStandardMaterial color="#b88d5a" metalness={.35} roughness={.4}/></mesh>
      <mesh position={[0,0,.08]}><boxGeometry args={[1.94,2.82,.04]}/><meshStandardMaterial color="#1d2923" emissive="#c48d52" emissiveIntensity={.15}/></mesh>
    </group>)}
    {[-3.5,0,3.5].map((x,i)=><group key={i} position={[x,4.85,-3.35]}>
      <mesh position={[0,-.55,0]}><cylinderGeometry args={[.018,.018,1.1,12]}/><meshStandardMaterial color="#b88d5a" metalness={.7} roughness={.25}/></mesh>
      <mesh position={[0,-1.18,0]}><cylinderGeometry args={[.18,.42,.34,32,1,true]}/><meshStandardMaterial color="#d1b17c" metalness={.35} roughness={.34} side={2}/></mesh>
      <pointLight position={[0,-1.35,0]} intensity={18} distance={5} color="#ffc982"/>
      <mesh position={[0,-1.39,0]}><sphereGeometry args={[.09,16,16]}/><meshStandardMaterial color="#ffe1ad" emissive="#ffbd6b" emissiveIntensity={2}/></mesh>
    </group>)}
    {[-5.4,5.4].map((x,i)=><group key={i} position={[x,0,-5.8]}>
      <mesh position={[0,.55,0]}><cylinderGeometry args={[.24,.3,1.1,16]}/><meshStandardMaterial color="#72533a" roughness={.8}/></mesh>
      {[0,1,2,3].map(n=><mesh key={n} position={[Math.cos(n*Math.PI/2)*.32,1.25+((n%2)*.18),Math.sin(n*Math.PI/2)*.32]} rotation={[.25,n*Math.PI/2,.35]}>
        <coneGeometry args={[.28,.9,8]}/><meshStandardMaterial color={n%2?'#536b4d':'#71845b'} roughness={.9}/>
      </mesh>)}
    </group>)}
    {tables.map(t=><DiningTable key={t.id} table={t} selected={selectedTable===t.id} onSelect={onSelect}/>)}
    <mesh position={[0,2.8,-5.6]}>
      <boxGeometry args={[2.5,1.1,.15]}/>
      <meshStandardMaterial color="#5b4835" roughness={.6}/>
    </mesh>
    <mesh position={[0,2.8,-5.48]}>
      <boxGeometry args={[2.25,.85,.03]}/>
      <meshStandardMaterial color="#d1b17c" emissive="#a87942" emissiveIntensity={.4}/>
    </mesh>
    <ContactShadows position={[0,-.055,-1.8]} opacity={.45} scale={16} blur={2.5} far={8} />
    <Environment preset="apartment" />
  </>;
}

function Walkthrough({ progress, selectedTable, onSelect }) {
  return <section className="walkthrough" id="experience">
    <div className="walk-sticky">
      <Canvas shadows dpr={[1,1.5]} camera={{position:[0,2.8,10.2],fov:43}} gl={{antialias:true,alpha:false}}>
        <Room progress={progress} selectedTable={selectedTable} onSelect={onSelect}/>
      </Canvas>
      <div className="walk-vignette"/>
      <div className="walk-copy">
        <span className="walk-kicker">THE OLIVE TABLE · STEP INSIDE</span>
        <h2>{progress < .2 ? <>A seat is waiting<br/><em>inside.</em></> : progress < .48 ? <>Come on in.<br/><em>We’ve opened up.</em></> : <>Find your place<br/><em>at the table.</em></>}</h2>
        <p>{progress < .35 ? 'Scroll to open the doors and discover the dining room.' : 'Choose a table in the room. Your selection will be saved for your reservation request.'}</p>
      </div>
      <div className="walk-bottom">
        <span>SCROLL TO EXPLORE</span><span className="scroll-line"><i style={{transform:`scaleY(${Math.max(.08,progress)})`}}/></span><span>01 — 03</span>
      </div>
      <div className="table-picker">
        <small>SELECT A TABLE</small>
        <div>{tables.map(t=><button key={t.id} className={selectedTable===t.id?'table-chip active':'table-chip'} onClick={()=>onSelect(t.id)}>{t.id}<span>{t.seats} seats</span></button>)}</div>
      </div>
      <div className="walk-instruction">{selectedTable ? <><Check size={15}/> {selectedTable} selected</> : <><Utensils size={15}/> Tap a table to choose your seat</>}</div>
    </div>
  </section>;
}

export default function App() {
  const [progress, setProgress] = useState(0);
  const [selectedTable, setSelectedTable] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState('2');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const walkRef = useRef(null);
  const today = new Date().toISOString().slice(0,10);

  useEffect(() => {
    const update = () => {
      if (!walkRef.current) return;
      const rect = walkRef.current.getBoundingClientRect();
      const range = rect.height - window.innerHeight;
      setProgress(Math.max(0, Math.min(1, range > 0 ? -rect.top / range : 0)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  function reserve(e) {
    e.preventDefault();
    if (!selectedTable) { setNotice('Choose a table in the dining room first.'); return; }
    if (!date || !name.trim() || !phone.trim()) { setNotice('Please complete your date, name and phone number.'); return; }
    const table = tables.find(t=>t.id===selectedTable);
    const message = `Hello The Olive Table, please check this reservation request. Name: ${name}. Phone: ${phone}. Date: ${date}. Time: ${time}. Guests: ${guests}. Preferred table: ${table.id} (${table.name}). Please confirm availability.`;
    window.open('https://wa.me/?text='+encodeURIComponent(message), '_blank', 'noopener,noreferrer');
    setNotice('Your request is ready to send. The restaurant team must confirm availability.');
  }

  return <div className="site-shell">
    <div className="announcement"><span>GOOD FOOD · SLOW MOMENTS · WARM HOSPITALITY</span><span>OPEN DAILY · 12 PM — 11 PM</span></div>
    <header className="site-header">
      <a className="wordmark" href="#top"><span className="mark">O</span><span><b>THE OLIVE TABLE</b><small>RESTAURANT · EST. 2024</small></span></a>
      <button className="nav-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<MenuIcon/>}</button>
      <nav className={menuOpen?'main-nav open':'main-nav'}><a href="#experience" onClick={()=>setMenuOpen(false)}>The dining room</a><a href="#menu" onClick={()=>setMenuOpen(false)}>The menu</a><a href="#reserve" onClick={()=>setMenuOpen(false)}>Reservations</a><a className="nav-cta" href="#reserve" onClick={()=>setMenuOpen(false)}>Find your table <ArrowUpRight size={15}/></a></nav>
    </header>

    <main id="top">
      <section className="intro-hero">
        <div className="intro-backdrop"/>
        <div className="intro-content">
          <span className="eyebrow">A PLACE TO GATHER</span>
          <h1>Good evenings<br/>begin <em>at the door.</em></h1>
          <p>Leave the outside world behind. Step into a room made for beautiful food, long conversations and one more glass.</p>
          <a href="#experience" className="enter-link">ENTER THE RESTAURANT <ArrowDown size={16}/></a>
        </div>
        <div className="hero-side-note">AN EXPERIENCE IN THREE ACTS <span>01 / 03</span></div>
      </section>

      <div ref={walkRef}><Walkthrough progress={progress} selectedTable={selectedTable} onSelect={setSelectedTable}/></div>

      <section className="selection-summary">
        <div><span className="eyebrow">YOUR PLACE, YOUR PACE</span><h2>{selectedTable ? <>You chose <em>{selectedTable}</em>.</> : <>A table with<br/><em>your name on it.</em></>}</h2><p>{selectedTable ? `Your preferred table is saved. Continue below to send a reservation request.` : 'Choose a table from the dining room above, then tell us when you would like to visit.'}</p></div>
        <a href="#reserve" className="dark-button">Continue to booking <ArrowRight size={16}/></a>
      </section>

      <section className="menu-section" id="menu">
        <div className="menu-heading"><div><span className="eyebrow">ACT II · FROM OUR KITCHEN</span><h2>Made to be<br/><em>remembered.</em></h2></div><p>A thoughtful menu built around seasonal ingredients, generous flavours and the pleasure of sharing something wonderful.</p></div>
        <div className="menu-list">{menuItems.map((item,i)=><article className="menu-row" key={item.name}><span className="menu-number">0{i+1}</span><div className="menu-item-main"><small>{item.group} · {item.note}</small><h3>{item.name}</h3><p>{item.detail}</p></div><b className="menu-price">{item.price}</b></article>)}</div>
        <p className="menu-footnote">A sample menu for the experience. Final dishes, ingredients and prices should be confirmed by the restaurant.</p>
      </section>

      <section className="reservation-section" id="reserve">
        <div className="reserve-intro"><span className="eyebrow">ACT III · MAKE IT YOUR EVENING</span><h2>We’ll keep<br/><em>your seat.</em></h2><p>Tell us when you’re coming and we’ll do our best to make the evening yours.</p><div className="reserve-detail"><Clock3/><span>DAILY · 12:00 PM – 11:00 PM</span></div><div className="reserve-detail"><MapPin/><span>RESTAURANT ADDRESS TO BE ADDED</span></div></div>
        <form className="reservation-form" onSubmit={reserve}>
          <div className="form-heading"><span>YOUR RESERVATION</span><small>{selectedTable ? `PREFERRED TABLE · ${selectedTable}` : 'SELECT A TABLE IN THE DINING ROOM'}</small></div>
          <label>FULL NAME<input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" required/></label>
          <label>PHONE NUMBER<input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91" required/></label>
          <div className="form-row"><label>DATE<input type="date" min={today} value={date} onChange={e=>setDate(e.target.value)} required/></label><label>TIME<select value={time} onChange={e=>setTime(e.target.value)}>{['12:00','12:30','13:00','13:30','18:00','18:30','19:00','19:30','20:00','20:30','21:00','21:30'].map(t=><option key={t}>{t}</option>)}</select></label></div>
          <div className="form-row"><label>GUESTS<select value={guests} onChange={e=>setGuests(e.target.value)}>{['1','2','3','4','5','6','7+'].map(t=><option key={t} value={t}>{t} {t==='1'?'guest':'guests'}</option>)}</select></label><label>YOUR TABLE<input value={selectedTable || 'Choose in dining room'} readOnly/></label></div>
          <button className="submit-button" type="submit">REQUEST THIS TABLE <ArrowRight size={16}/></button>
          {notice && <p className="form-notice" role="status">{notice}</p>}
          <small className="form-disclaimer">This sends a request for confirmation. Your table is not confirmed until the restaurant replies.</small>
        </form>
      </section>
    </main>

    <footer className="site-footer"><a className="wordmark" href="#top"><span className="mark">O</span><span><b>THE OLIVE TABLE</b><small>RESTAURANT · EST. 2024</small></span></a><p>Good food. Good company.<br/>Always room for one more.</p><div><a href="#menu">Menu</a><a href="#experience">The room</a><a href="#reserve">Reservations</a></div><small>© {new Date().getFullYear()} THE OLIVE TABLE · MADE FOR THE LOVE OF GOOD FOOD</small></footer>
  </div>;
}
