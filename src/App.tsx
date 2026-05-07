/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Flame, 
  ChefHat, 
  Zap, 
  ArrowRight, 
  FileText, 
  Award,
  Globe,
  Instagram,
  Facebook,
  Linkedin
} from 'lucide-react';

export default function App() {
  const companyInfo = {
    name: "Maggies Supplier and Services (Pty) Ltd",
    contactPerson: "Shane Phillips",
    email: "shane@maggies.co.za",
    regNumber: "2017/379481/07",
    address: "477 Woodlands Drive, Walkers Fruit Farms, Midvaal, 1949",
    phone: "064 046 7076",
    vatNumber: "4300 196 906",
    fax: "086 675 6046",
  };

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const galleryImages = [
    {
      url: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800",
      category: "Supply",
      title: "Premium Hardwood Charcoal"
    },
    {
      url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
      category: "Catering",
      title: "Corporate Braai Events"
    },
    {
      url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=800",
      category: "Catering",
      title: "Gourmet Catering Spreads"
    },
    {
      url: "https://images.unsplash.com/photo-1558403194-611308249627?auto=format&fit=crop&q=80&w=800",
      category: "Activations",
      title: "Brand Engagement"
    },
    {
      url: "https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?auto=format&fit=crop&q=80&w=800",
      category: "Activations",
      title: "Cooking Training Workshops"
    },
    {
      url: "https://images.unsplash.com/photo-1628102422204-633189d270fc?auto=format&fit=crop&q=80&w=800",
      category: "Supply",
      title: "Bulk Distribution Logistics"
    }
  ];

  return (
    <div className="min-h-screen bg-charcoal selection:bg-gold selection:text-charcoal flex flex-col">
      {/* Sticky Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-forest border-b border-gold/30 px-4 sm:px-8 py-3 flex justify-between items-center shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gold flex items-center justify-center font-black text-charcoal rounded-sm text-sm">M</div>
          <span className="font-bold tracking-tight text-lg text-white">MAGGIES <span className="text-gold">SUPPLIER</span></span>
        </div>
        
        <div className="flex items-center space-x-8">
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-semibold text-white/80 hover:text-gold transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="flex items-center space-x-3 text-gold font-bold text-sm border-l border-white/10 pl-6 h-6">
            <Phone className="w-4 h-4" />
            <span>{companyInfo.phone}</span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-[450px] bg-forest-light flex flex-col justify-center px-6 sm:px-12 mt-14 overflow-hidden shrink-0">
        {/* Mountain Silhouette Silhouette */}
        <div className="absolute bottom-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 1000 200" preserveAspectRatio="none" className="w-full h-full fill-white">
            <path d="M0,200 L0,150 L100,140 L200,160 L350,60 L650,60 L800,150 L1000,130 L1000,200 Z"></path>
          </svg>
        </div>
        
        <div className="relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-gold text-charcoal text-[10px] font-black px-2 py-1 mb-4 tracking-widest uppercase rounded">National Provider</span>
            <h1 className="text-5xl md:text-7xl font-black leading-[1.05] mb-6 text-white text-balance">
              PROUDLY SOUTH AFRICAN <br/><span className="text-gold">SUPPLY SOLUTIONS.</span>
            </h1>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-forest px-8 py-3.5 font-black rounded shadow-xl hover:bg-gray-100 transition-all text-xs uppercase tracking-wider"
              >
                Our Solutions
              </button>
              <div className="hidden sm:flex items-center gap-2 text-white/60 text-[10px] font-bold uppercase tracking-widest">
                <Globe className="w-4 h-4 text-gold" /> Midvaal | Johannesburg | Gauteng
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content Area: Split View */}
      <div className="flex flex-col lg:flex-row flex-1 min-h-[600px]">
        {/* About Section */}
        <section id="about" className="lg:w-2/5 p-10 md:p-16 bg-charcoal-light border-r border-white/5 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-gold text-xs font-black uppercase tracking-[0.3em] mb-4">The Spirit of Ubuntu</h2>
            <h3 className="text-3xl font-black mb-6 leading-tight text-white">Empowering Business from Midvaal to the Cape.</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-md">
              Maggies Supplier and Services (Pty) Ltd is a value-driven enterprise rooted in the heart of Midvaal. We bridge the gap between high-end corporate requirements and local cultural authenticity, delivering excellence across Gauteng.
            </p>
            <div className="flex items-start space-x-4 border-t border-white/10 pt-8 mt-4">
              <div className="h-12 w-12 shrink-0 bg-forest-light rounded-full flex items-center justify-center text-gold shadow-lg shadow-black/20">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-white font-bold uppercase tracking-wider mb-1">HQ Address</p>
                <p className="text-xs text-gray-400 font-medium leading-relaxed">
                  477 Woodlands Drive, Walkers Fruit Farms,<br/>Midvaal, 1949
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Services Grid */}
        <section id="services" className="lg:w-3/5 p-10 md:p-16 bg-charcoal flex flex-col justify-center gap-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
            {/* Charcoal Supply */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-charcoal-accent p-8 rounded-xl border-b-4 border-gold group flex flex-col"
            >
              <div className="h-14 w-14 bg-orange-600/10 rounded-xl mb-6 flex items-center justify-center text-orange-500 ring-1 ring-orange-500/20">
                 <Flame className="w-8 h-8" />
              </div>
              <h4 className="font-black text-lg mb-3 text-white uppercase tracking-tight">Charcoal Supply</h4>
              <p className="text-xs text-gray-400 leading-relaxed mb-4">Industrial grade hardwood charcoal for commercial kitchens and retail distribution networks across South Africa.</p>
              <div className="mt-auto flex items-center gap-2 text-[10px] font-bold text-gold uppercase tracking-tighter">
                Premium Grade <ArrowRight className="w-3 h-3" />
              </div>
            </motion.div>

            {/* Catering & Braais */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-charcoal-accent p-8 rounded-xl border-b-4 border-forest group flex flex-col"
            >
              <div className="h-14 w-14 bg-green-600/10 rounded-xl mb-6 flex items-center justify-center text-green-500 ring-1 ring-green-500/20">
                <ChefHat className="w-8 h-8" />
              </div>
              <h4 className="font-black text-lg mb-3 text-white uppercase tracking-tight">Corporate Braais</h4>
              <p className="text-xs text-gray-400 leading-relaxed mb-4">Authentic South African catering experiences, bringing professional outdoor cooking methods to your boardroom.</p>
              <div className="mt-auto flex items-center gap-2 text-[10px] font-bold text-green-500 uppercase tracking-tighter">
                Ubuntu Catering <ArrowRight className="w-3 h-3" />
              </div>
            </motion.div>

            {/* Activations */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-charcoal-accent p-8 rounded-xl border-b-4 border-gray-500 group flex flex-col"
            >
              <div className="h-14 w-14 bg-blue-600/10 rounded-xl mb-6 flex items-center justify-center text-blue-500 ring-1 ring-blue-500/20">
                <Zap className="w-8 h-8" />
              </div>
              <h4 className="font-black text-lg mb-3 text-white uppercase tracking-tight">Activations</h4>
              <p className="text-xs text-gray-400 leading-relaxed mb-4">Strategic brand activation and cooking training events designed to resonate with local market demographics.</p>
              <div className="mt-auto flex items-center gap-2 text-[10px] font-bold text-blue-400 uppercase tracking-tighter">
                Interactive ROI <ArrowRight className="w-3 h-3" />
              </div>
            </motion.div>
          </div>

          {/* Johannesburg Skyline Silhouette */}
          <div className="h-20 w-full opacity-10 mt-auto overflow-hidden pointer-events-none">
             <svg viewBox="0 0 500 100" preserveAspectRatio="none" className="w-full h-full fill-gold">
                <rect x="10" y="40" width="20" height="60"></rect>
                <rect x="40" y="10" width="25" height="90"></rect>
                <rect x="75" y="30" width="20" height="70"></rect>
                <rect x="110" y="50" width="30" height="50"></rect>
                <rect x="150" y="20" width="15" height="80"></rect>
                <rect x="175" y="45" width="40" height="55"></rect>
                <rect x="230" y="15" width="25" height="85"></rect>
                <rect x="270" y="40" width="20" height="60"></rect>
                <rect x="300" y="5" width="30" height="95"></rect>
                <rect x="350" y="30" width="20" height="70"></rect>
                <rect x="380" y="55" width="45" height="45"></rect>
                <rect x="440" y="20" width="15" height="80"></rect>
                <rect x="470" y="40" width="25" height="60"></rect>
             </svg>
          </div>
        </section>
      </div>

      {/* Gallery Section */}
      <section id="gallery" className="p-10 md:p-16 bg-charcoal-light border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-gold text-xs font-black uppercase tracking-[0.3em] mb-4 text-center">Service Gallery</h2>
            <h3 className="text-3xl font-black mb-6 text-white text-center">Experience Our Excellence</h3>
            <div className="flex justify-center gap-4 mb-10 overflow-x-auto pb-2">
              {['All', 'Supply', 'Catering', 'Activations'].map((tab) => (
                <button 
                  key={tab}
                  className={`px-6 py-2 rounded-full border border-white/10 text-[10px] font-black uppercase tracking-widest transition-all shrink-0 ${tab === 'All' ? 'text-gold border-gold' : 'text-white/50 hover:text-gold hover:border-gold'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {galleryImages.map((img, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.02 }}
                className="group relative h-64 rounded-xl overflow-hidden bg-charcoal-accent border border-white/5 shadow-2xl"
              >
                <img 
                  src={img.url} 
                  alt={img.title}
                  className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-0 left-0 p-6 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <span className="text-gold text-[8px] font-black uppercase tracking-widest bg-black/40 px-2 py-1 rounded inline-block mb-2">{img.category}</span>
                  <p className="text-white font-black text-sm uppercase tracking-tight">{img.title}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact & Credentials Grid Footer */}
      <footer id="contact" className="mt-auto shrink-0 border-t border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-2 bg-charcoal">
          {/* Contact Info */}
          <div className="p-8 md:p-12 border-b md:border-b-0 md:border-r border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-gold font-black mb-2">Contact Person</p>
              <h5 className="text-xl font-black text-white">{companyInfo.contactPerson}</h5>
              <div className="flex items-center gap-2 mt-1">
                <Mail className="w-4 h-4 text-gold/60" />
                <p className="text-xs text-gray-400">{companyInfo.email}</p>
              </div>
            </div>
            <div className="sm:text-right">
              <p className="text-[10px] uppercase tracking-widest text-gray-500 font-black mb-2">Phone & Fax</p>
              <p className="text-lg font-black text-white">{companyInfo.phone}</p>
              <p className="text-[10px] text-gray-500 font-bold mt-1 uppercase tracking-tight">{companyInfo.fax} (Fax Line)</p>
            </div>
          </div>

          {/* Credentials */}
          <div className="p-8 md:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-gold font-black mb-2">Legal Identifiers</p>
              <div className="space-y-1">
                <p className="text-xs text-gray-400 font-medium"><span className="text-white/40 uppercase text-[9px] font-black mr-2">Reg:</span> {companyInfo.regNumber}</p>
                <p className="text-xs text-gray-400 font-medium"><span className="text-white/40 uppercase text-[9px] font-black mr-2">VAT:</span> {companyInfo.vatNumber}</p>
              </div>
            </div>
            <div className="sm:text-right">
              <p className="text-[10px] text-gold/70 italic font-medium mb-1">Built for Excellence</p>
              <div className="flex items-center sm:justify-end gap-2 text-[10px] text-gray-500 font-black uppercase tracking-widest">
                Midvaal <div className="w-1 h-1 bg-gold rounded-full"></div> Johannesburg
              </div>
            </div>
          </div>
        </div>

        <div className="bg-black py-4 px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[9px] text-gray-600 font-black tracking-widest uppercase">
          <p>© {new Date().getFullYear()} Maggies Supplier and Services (Pty) Ltd. All Rights Reserved.</p>
          <div className="flex items-center gap-3">
            <span>Ubuntu-Driven Enterprise</span>
            <div className="w-4 h-[1px] bg-gray-800"></div>
            <div className="flex gap-3">
              <Facebook className="w-3 h-3 hover:text-gold cursor-pointer transition-colors" />
              <Linkedin className="w-3 h-3 hover:text-gold cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
