import Link from 'next/link';
import { CONTACT_PHONE_DISPLAY, TEL_URL } from '@/lib/constants';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer section">
            <div className="container footer-grid">
                <div className="footer-brand">
                    <h3>New Royal Collection</h3>
                    <p>Premium Fashion in Aurangabad.</p>
                    <p>Elevating your style with the latest trends and highest quality materials.</p>
                </div>
                <div className="footer-links">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/shop">Shop Collection</Link></li>
                        <li><Link href="/contact">Store Info</Link></li>
                    </ul>
                </div>
                <div className="footer-contact">
                    <h4>Contact Us</h4>
                    <p>Paithan Gate, Aurangabad, Maharashtra</p>
                    <p>Phone: <a href={TEL_URL}>{CONTACT_PHONE_DISPLAY}</a></p>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} New Royal Collection. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
