import React from "react"
import "./contact.css"
import Footer from "../footer/Footer"
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa'
import classNames from 'classnames';


const contactData = [
  {
    avatar: '👨‍💼',
    name: 'Rajesh Kumar',
    role: 'Gym Manager',
    description: 'Certified fitness manager with 10+ years of experience. Passionate about helping members achieve their fitness goals. MBA in Sports Management.',
    gender: 'male',
    specialization: 'Management & Operations'
  },
  {
    avatar: '👩‍🏫',
    name: 'Priya Sharma',
    role: 'Senior Fitness Coach',
    description: 'Specialized in weight loss and strength training. ACE certified personal trainer with expertise in nutrition and diet planning.',
    gender: 'female',
    specialization: 'Weight Loss & Nutrition'
  },
  {
    avatar: '👨‍🏫',
    name: 'Vikram Singh',
    role: 'Strength Coach',
    description: 'Expert in muscle building and athletic performance. Former national level athlete with 8 years coaching experience. NSCA certified.',
    gender: 'male',
    specialization: 'Bodybuilding & Athletics'
  },
  {
    avatar: '👩‍⚕️',
    name: 'Sneha Patel',
    role: 'Yoga Instructor',
    description: 'Yoga and functional training specialist. Focuses on holistic fitness and mind-body connection. 500-hour certified yoga teacher.',
    gender: 'female',
    specialization: 'Yoga & Flexibility'
  },
  {
    avatar: '🥊',
    name: 'Arjun Reddy',
    role: 'Boxing Coach',
    description: 'Professional boxing coach with state championship experience. Specializes in combat fitness and conditioning. Former state boxing champion.',
    gender: 'male',
    specialization: 'Boxing & Combat Sports'
  },
  {
    avatar: '🥋',
    name: 'Kavya Menon',
    role: 'Kickboxing Coach',
    description: 'Kickboxing and self-defense expert. Empowering women through martial arts training. Black belt in Taekwondo.',
    gender: 'female',
    specialization: 'Kickboxing & Self-Defense'
  }
]

const Contact = () => {
  return (
    <div className="container">
      <section id="contact">
        <h1 className="contact-title">Reach out to us!</h1>

        <div className="contact-container">
          <div className="contact-london">
            <h2>Fitness Edge Gym</h2>
            <ul>
              <li>
                <FaMapMarkerAlt className="contact-icon" />
                HN16 Chaheru Road, Phagwara, Punjab 144401
              </li>
              <li>
                <FaPhone className="contact-icon" />
                +91 9507 442 952
              </li>
              <li>
                <FaEnvelope className="contact-icon" />
                <a href="mailto:binitpandey950@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>binitpandey950@gmail.com</a>
              </li>
              <li>
                <FaClock className="contact-icon" />
                MON - SUN  24/7
              </li>
            </ul>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); alert('Message sent! We will contact you soon.'); }}>
            <div className="contact-form-bg">
              <div className="contact-form">
                <div className="first-row">
                  <div className="input-group">
                    <p className="input-text">Full name</p>
                    <input type="text" name="fullName" required placeholder="John Doe" />
                  </div>

                  <div className="input-group">
                    <p className="input-text">Email</p>
                    <input type="email" name="email" required placeholder="john@example.com" />
                  </div>
                </div>

                <div className="input-group">
                  <p className="input-text">Your message</p>
                  <textarea
                    name="message"
                    rows='5'
                    required
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                <button type="submit" className="send-btn">Send Message</button>
              </div>
            </div>
          </form>
        </div>

        <h1 className="team-title">Meet Our Team</h1>
        <div className="team-container">
          {contactData.map((member, index) => (
            <div className="team-card" key={index}>
              <div className="avatar-emoji">{member.avatar}</div>
              <h3>{member.name}</h3>
              <span className="role">{member.role}</span>
              <p>{member.description}</p>
            </div>
          ))}
        </div>

      </section>
      <Footer />
    </div>
  );
};

export default Contact;
