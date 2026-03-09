import WhatsAppButton from '@/components/WhatsAppButton';
import { CONTACT_PHONE_DISPLAY, TEL_URL } from '@/lib/constants';
import './page.css';

export default function Contact() {
    return (
        <div className="contact-page section">
            <div className="container">
                <div className="section-header contact-header">
                    <h1>Get in Touch</h1>
                    <p>We'd love to hear from you</p>
                </div>

                <div className="contact-layout">
                    <div className="contact-info">
                        <div className="info-block">
                            <h3>Store Location</h3>
                            <p>New Royal Collection</p>
                            <p>Paithan Gate, Aurangabad,</p>
                            <p>Maharashtra 431001</p>
                        </div>

                        <div className="info-block">
                            <h3>Contact Details</h3>
                            <p>Phone: <a href={TEL_URL}>{CONTACT_PHONE_DISPLAY}</a></p>
                        </div>

                        <div className="info-block">
                            <h3>Opening Hours</h3>
                            <p>Monday - Sunday</p>
                            <p>10:00 AM - 10:00 PM</p>
                        </div>

                        <div className="info-block whatsapp-block">
                            <h3>Direct Message</h3>
                            <p>The fastest way to reach us for orders and inquiries.</p>
                            <WhatsAppButton text="Chat on WhatsApp" className="contact-wa-btn" />
                        </div>
                    </div>

                    <div className="contact-map">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15008.281861962351!2d75.31294879007469!3d19.879109787114757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdba2a1d9b326cf%3A0xe5479ea298ec4ef4!2sPaithan%20Gate%2C%20Aurangabad%2C%20Maharashtra%20431001!5e0!3m2!1sen!2sin!4v1714000000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0, minHeight: '500px' }}
                            allowFullScreen={true}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Store Location"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
}
