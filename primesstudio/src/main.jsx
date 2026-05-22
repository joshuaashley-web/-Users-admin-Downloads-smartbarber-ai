import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Bot, CalendarCheck, Scissors, Star, Phone, Mail, MapPin, CheckCircle, ArrowRight, MessageSquare, Clock, DollarSign } from 'lucide-react';
import { motion } from 'framer-motion';
import './style.css';

function App() {
  const [service, setService] = useState('Haircut');

  const aiAnswers = {
    Haircut: ['Price: from $35', 'Duration: 30–45 minutes', 'Best for clean everyday style'],
    'Haircut + Beard': ['Price: from $50', 'Duration: 45–60 minutes', 'Best for full sharp grooming'],
    'Kids Cut': ['Price: from $25', 'Duration: 25–35 minutes', 'Easy booking for parents'],
    'Line Up': ['Price: from $20', 'Duration: 15–25 minutes', 'Fast appointment option'],
  };

  return (
    <main className="page">
      <header className="nav">
        <div className="brand"><span><Scissors size={22}/></span> SmartBarber AI</div>
        <nav>
          <a href="#features">Features</a>
          <a href="#demo">Demo</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="navButton" href="#contact">Free Demo</a>
      </header>

      <section className="hero">
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6}} className="heroText">
          <p className="badge"><Bot size={16}/> AI website for barbershops</p>
          <h1>Help barbershops get more bookings without missing customers.</h1>
          <p className="subtext">SmartBarber AI builds modern websites with AI chat support, booking requests, service pricing, and lead capture for barbershops that depend too much on missed calls and Instagram DMs.</p>
          <div className="heroButtons">
            <a href="#contact" className="primary">Request Free Demo <ArrowRight size={18}/></a>
            <a href="#pricing" className="secondary">View Packages</a>
          </div>
          <div className="stats">
            <div><strong>24/7</strong><span>Customer answers</span></div>
            <div><strong>Fast</strong><span>Booking requests</span></div>
            <div><strong>Simple</strong><span>Monthly support</span></div>
          </div>
        </motion.div>

        <motion.div initial={{opacity:0,scale:.95}} animate={{opacity:1,scale:1}} transition={{duration:.6,delay:.15}} className="phoneCard">
          <div className="chatHeader"><MessageSquare/> Barber AI Assistant <span>Online</span></div>
          <div className="chatBubble left">Hi! Need a haircut, beard trim, kids cut, or line up?</div>
          <div className="chatBubble right">Haircut + beard. Is there availability today?</div>
          <div className="chatBubble left">Yes. Please share your name, phone number, and preferred time.</div>
          <div className="leadBox"><CheckCircle/> New booking lead captured.</div>
        </motion.div>
      </section>

      <section id="features" className="features">
        <h2>What this website does for a barbershop</h2>
        <p className="sectionText">The goal is not just design. The goal is more calls, more appointment requests, and fewer missed customers.</p>
        <div className="grid">
          <Feature icon={<Bot/>} title="AI Chat Assistant" text="Answers haircut prices, hours, location, services, and booking questions." />
          <Feature icon={<CalendarCheck/>} title="Booking Requests" text="Customers can request appointments directly from the website." />
          <Feature icon={<DollarSign/>} title="Service Pricing" text="Clearly shows prices for cuts, beard trims, line ups, and kids cuts." />
          <Feature icon={<Star/>} title="Reviews Section" text="Builds trust with customer testimonials and social proof." />
          <Feature icon={<Clock/>} title="After-Hours Leads" text="Captures customer details even when the shop is closed." />
          <Feature icon={<Phone/>} title="Call + Text CTA" text="Makes it easy for customers to call, text, or request a time." />
        </div>
      </section>

      <section id="demo" className="demo">
        <div>
          <h2>Live service demo</h2>
          <p className="sectionText">A shop owner can show customers services, pricing, and let the AI assistant guide them to book.</p>
          <div className="serviceButtons">
            {Object.keys(aiAnswers).map(item => <button key={item} onClick={() => setService(item)} className={service === item ? 'active' : ''}>{item}</button>)}
          </div>
        </div>
        <div className="demoCard">
          <h3>{service}</h3>
          {aiAnswers[service].map(item => <p key={item}><CheckCircle size={18}/> {item}</p>)}
          <a href="#contact" className="primary full">Book This Service</a>
        </div>
      </section>

      <section id="pricing" className="pricing">
        <h2>Packages you can sell to barbershops</h2>
        <div className="priceGrid">
          <Price name="Starter" price="$399" items={['One-page website', 'Services + prices', 'Call/text buttons', 'Basic contact form']} />
          <Price popular name="Growth" price="$799" items={['Full website', 'AI chatbot demo', 'Booking request form', 'Gallery + reviews']} />
          <Price name="Premium" price="$1,499" items={['Advanced website', 'AI lead capture flow', 'Booking integration', 'Monthly support setup']} />
        </div>
      </section>

      <section id="contact" className="contact">
        <div>
          <h2>Get a free barbershop AI website demo</h2>
          <p>Use this website to show barbershop owners how you can help them get more customers and capture appointments online.</p>
          <p className="contactLine"><Phone size={18}/> (619) 381-4947</p>
          <p className="contactLine"><Mail size={18}/> joshua.shly1@gmail.com</p>
          <p className="contactLine"><MapPin size={18}/> San Diego, CA</p>
        </div>
        <form className="form">
          <input placeholder="Your name" />
          <input placeholder="Barbershop name" />
          <input placeholder="Phone or email" />
          <select><option>I want a website + AI chatbot</option><option>I want booking only</option><option>I want a free demo</option></select>
          <textarea placeholder="Tell us what you need"></textarea>
          <button type="button">Request Free Demo</button>
        </form>
      </section>
    </main>
  );
}

function Feature({icon,title,text}) { return <div className="card"><div className="icon">{icon}</div><h3>{title}</h3><p>{text}</p></div> }
function Price({name,price,items,popular}) { return <div className={popular ? 'priceCard popular' : 'priceCard'}>{popular && <span className="tag">Best Value</span>}<h3>{name}</h3><h4>{price}</h4><p>one-time setup</p>{items.map(i => <div className="priceItem" key={i}><CheckCircle size={17}/> {i}</div>)}<a href="#contact">Choose {name}</a></div> }

createRoot(document.getElementById('root')).render(<App />);
