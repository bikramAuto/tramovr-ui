import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, MessageCircle, Twitter, Send } from 'lucide-react';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../firebase';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Select a service',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.service === 'Select a service') {
      alert('Please select a service type.');
      return;
    }
    
    setIsSubmitting(true);
    setSubmitStatus(null);
    
    try {
      await addDoc(collection(db, 'contact_messages'), {
        ...formData,
        timestamp: new Date()
      });
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', service: 'Select a service', message: '' });
      setTimeout(() => setSubmitStatus(null), 5000); // Clear success message after 5s
    } catch (error) {
      console.error("Error adding document: ", error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-[#FCEAEB] py-20 relative">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Column - Contact Info */}
          <div className="pt-8">
            <h2 className="text-[40px] md:text-[48px] font-[800] text-[#2D333A] mb-4">Get in Touch</h2>
            <p className="text-[#5A6472] text-[16px] mb-12 max-w-[480px] leading-relaxed">
              Have questions or ready to book? Contact us and we'll get back to you within 24 hours.
            </p>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#CA2F2F] flex items-center justify-center flex-shrink-0 mt-1">
                  <MapPin size={20} className="text-white fill-white" />
                </div>
                <div>
                  <h4 className="font-[700] text-[#2D333A] text-[16px]">Address</h4>
                  <p className="text-[#5A6472] text-[14px] leading-relaxed">NEAR ICICI BANK, REMUNA GOLAI, BALASORE</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#CA2F2F] flex items-center justify-center flex-shrink-0 mt-1">
                  <Phone size={20} className="text-white fill-white" />
                </div>
                <div>
                  <h4 className="font-[700] text-[#2D333A] text-[16px]">Phone</h4>
                  <p className="text-[#5A6472] text-[14px]">06782- 244106</p>
                  <p className="text-[#5A6472] text-[14px]">+91 7978239490, 7440017822, 9658659228</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#CA2F2F] flex items-center justify-center flex-shrink-0 mt-1">
                  <Mail size={18} className="text-white fill-white" />
                </div>
                <div>
                  <h4 className="font-[700] text-[#2D333A] text-[16px]">Email</h4>
                  <p className="text-[#5A6472] text-[14px]">info@tarinimover.com</p>
                  <p className="text-[#5A6472] text-[14px]">bookings@tarinimover.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#CA2F2F] flex items-center justify-center flex-shrink-0 mt-1">
                  <Clock size={20} className="text-white" />
                </div>
                <div>
                  <h4 className="font-[700] text-[#2D333A] text-[16px]">Working Hours</h4>
                  <p className="text-[#5A6472] text-[14px]">24/7 Available</p>
                  <p className="text-[#5A6472] text-[14px]">All Days of the Week</p>
                </div>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-[#CA2F2F] hover:bg-[#b52a2a] flex items-center justify-center transition-colors">
                <Facebook size={18} className="text-white fill-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#CA2F2F] hover:bg-[#b52a2a] flex items-center justify-center transition-colors">
                <Instagram size={18} className="text-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#CA2F2F] hover:bg-[#b52a2a] flex items-center justify-center transition-colors">
                <MessageCircle size={18} className="text-white fill-white" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#CA2F2F] hover:bg-[#b52a2a] flex items-center justify-center transition-colors">
                <Twitter size={18} className="text-white fill-white" />
              </a>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="bg-white rounded-[24px] p-8 md:p-10 shadow-sm border border-gray-100">
            <h3 className="text-[24px] font-[800] text-[#2D333A] mb-8">Send us a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-[12px] font-[700] text-[#2D333A] mb-2">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your name" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#CA2F2F] focus:ring-1 focus:ring-[#CA2F2F] transition-colors text-[14px] placeholder-gray-400"
                />
              </div>

              <div>
                <label className="block text-[12px] font-[700] text-[#2D333A] mb-2">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#CA2F2F] focus:ring-1 focus:ring-[#CA2F2F] transition-colors text-[14px] placeholder-gray-400"
                />
              </div>

              <div>
                <label className="block text-[12px] font-[700] text-[#2D333A] mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="Enter your phone" 
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#CA2F2F] focus:ring-1 focus:ring-[#CA2F2F] transition-colors text-[14px] placeholder-gray-400"
                />
              </div>

              <div>
                <label className="block text-[12px] font-[700] text-[#2D333A] mb-2">Service Type</label>
                <select 
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#CA2F2F] focus:ring-1 focus:ring-[#CA2F2F] transition-colors text-[14px] text-gray-600 bg-white appearance-none"
                >
                  <option>Select a service</option>
                  <option>Airport Pickup</option>
                  <option>Tour Packages</option>
                  <option>Taxi Services</option>
                  <option>Temple Visits</option>
                </select>
              </div>

              <div>
                <label className="block text-[12px] font-[700] text-[#2D333A] mb-2">Message</label>
                <textarea 
                  rows="4"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell us about your travel plans..." 
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-[#CA2F2F] focus:ring-1 focus:ring-[#CA2F2F] transition-colors text-[14px] placeholder-gray-400 resize-none"
                ></textarea>
              </div>
              
              {submitStatus === 'success' && (
                <div className="bg-green-50 text-green-700 p-3 rounded-lg text-sm font-medium border border-green-200 text-center">
                  Message sent successfully! We'll get back to you soon.
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="bg-red-50 text-red-700 p-3 rounded-lg text-sm font-medium border border-red-200 text-center">
                  Error sending message. Please make sure Firebase config is set up.
                </div>
              )}

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-[#CA2F2F] hover:bg-[#b52a2a] disabled:bg-[#f48989] text-white py-3.5 rounded-lg font-[700] text-[15px] flex items-center justify-center gap-2 transition-colors mt-2"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">Sending...</span>
                ) : (
                  <>
                    <Send size={18} className="fill-white" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
