
import React from "react";
import { Mail, Phone } from "lucide-react";
import { motion } from "framer-motion";

export default function App() {
  return (
    <div style={{fontFamily: "Inter, Arial, sans-serif", color: "#111", background:"#fff"}}>
      {/* Navbar */}
      <header style={{display:"flex", justifyContent:"space-between", alignItems:"center", padding:"20px 32px", borderBottom:"1px solid #eee"}}>
        <div style={{display:"flex", alignItems:"center", gap:"10px"}}>
          <img src="/logo.png" alt="Kinesys Consulting Logo" style={{height:"40px"}} />
        </div>
        <nav style={{fontSize:"14px"}}>
          <a href="#home" style={{margin:"0 12px"}}>Home</a>
          <a href="#about" style={{margin:"0 12px"}}>About</a>
          <a href="#services" style={{margin:"0 12px"}}>Services</a>
          <a href="#contact" style={{margin:"0 12px"}}>Contact</a>
        </nav>
      </header>

      {/* Hero */}
      <section id="home" style={{textAlign:"center", padding:"100px 20px"}}>
        <motion.h1 initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} style={{fontSize:"48px", marginBottom:"10px"}}>
          Evidence. Insight. Impact.
        </motion.h1>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.1}} style={{maxWidth:"700px", margin:"0 auto", color:"#555"}}>
          Kinesys Consulting partners with organizations to transform data into actionable intelligence, enabling better decisions, stronger performance, and measurable outcomes.
        </motion.p>
        <button style={{marginTop:"30px", padding:"12px 24px", cursor:"pointer"}}>Start a Conversation</button>
      </section>

      {/* About */}
      <section id="about" style={{padding:"80px 20px", maxWidth:"900px", margin:"0 auto"}}>
        <h2>About Us</h2>
        <p style={{color:"#555"}}>
          Kinesys Consulting is a specialized advisory firm focused on Monitoring, Evaluation, and Learning (MEL), research, and data systems.
        </p>
      </section>

      {/* Services */}
      <section id="services" style={{padding:"80px 20px", background:"#f9f9f9"}}>
        <h2 style={{textAlign:"center"}}>Services</h2>
        <div style={{display:"flex", gap:"20px", justifyContent:"center", flexWrap:"wrap", marginTop:"30px"}}>
          <div style={{padding:"20px", background:"#fff", border:"1px solid #eee", borderRadius:"12px", width:"260px"}}>
            <h4>Monitoring & Evaluation</h4>
            <p style={{color:"#555"}}>MEL systems that drive accountability and performance.</p>
          </div>
          <div style={{padding:"20px", background:"#fff", border:"1px solid #eee", borderRadius:"12px", width:"260px"}}>
            <h4>Research & Data Collection</h4>
            <p style={{color:"#555"}}>Rigorous qualitative and quantitative research.</p>
          </div>
          <div style={{padding:"20px", background:"#fff", border:"1px solid #eee", borderRadius:"12px", width:"260px"}}>
            <h4>Data Systems & Analytics</h4>
            <p style={{color:"#555"}}>Dashboards and analytics for decision-making.</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={{padding:"80px 20px", textAlign:"center"}}>
        <h2>Contact</h2>
        <p style={{color:"#555"}}>Reach out to discuss your needs.</p>
        <div style={{marginTop:"20px"}}>
          <p><Mail size={16}/> info@kinesysconsulting.com</p>
          <p><Phone size={16}/> +254 700 000000</p>
        </div>
      </section>

      <footer style={{textAlign:"center", padding:"20px", borderTop:"1px solid #eee", color:"#777"}}>
        © {new Date().getFullYear()} Kinesys Consulting
      </footer>
    </div>
  );
}
