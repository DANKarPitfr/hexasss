import React from 'react';
import { X } from 'lucide-react';

interface Props {
  onBack: () => void;
}

export const TermsAndConditionsView: React.FC<Props> = ({ onBack }) => {
  return (
    <div className="h-screen bg-luxury-bg p-6 overflow-y-auto text-luxury-text">
        <button onClick={onBack} className="mb-4 p-2 bg-luxury-surface rounded-full"><X /></button>
        <div className="max-w-2xl mx-auto space-y-4">
            <h1 className="text-3xl font-bold text-luxury-cream">Terms & Conditions</h1>
            <p><strong>Last Updated:</strong> June 8, 2026</p>

            <h2 className="text-xl font-semibold text-luxury-citrus">1. Acceptance of Terms</h2>
            <p>Website use karte hi user in Terms & Conditions ko accept karta hai.</p>

            <h2 className="text-xl font-semibold text-luxury-citrus">2. Platform Purpose</h2>
            <p>HEXAESTATES ek property listing platform hai. Hum buyers, tenants, sellers aur property owners ko connect karte hain. Hum kisi property transaction ke party nahi hain.</p>

            <h2 className="text-xl font-semibold text-luxury-citrus">3. User Responsibilities</h2>
            <p>Users:
                <ul className="list-disc pl-5">
                    <li>Accurate property information provide karein.</li>
                    <li>Fake, misleading ya illegal listings upload na karein.</li>
                    <li>Applicable laws ka palan karein.</li>
                    <li>Kisi aur ki identity impersonate na karein.</li>
                </ul>
            </p>

            <h2 className="text-xl font-semibold text-luxury-citrus">4. Property Listings</h2>
            <p>Sabhi listings review ya approval process se guzar sakti hain. HEXAESTATES kisi bhi listing ko approve, reject, edit ya remove kar sakta hai. Listing ki accuracy ki zimmedari property owner ki hogi.</p>

            <h2 className="text-xl font-semibold text-luxury-citrus">5. Verified Owner Program</h2>
            <p>Verified Owner badge verification ke baad diya ja sakta hai. Misleading information milne par badge remove kiya ja sakta hai.</p>
            
            <h2 className="text-xl font-semibold text-luxury-citrus">6. No Payment Processing</h2>
            <p>HEXAESTATES app ke andar koi payment process nahi karta. Buyers aur owners ke beech hone wale payments ke liye hum responsible nahi hain.</p>
            
            <h2 className="text-xl font-semibold text-luxury-citrus">7. Safety Warning</h2>
            <p>Advance payment bhejne se pehle property verify karein. Sirf verified owners ke saath deal karna recommended hai. Property visit aur document verification user ki responsibility hai.</p>
            
            <h2 className="text-xl font-semibold text-luxury-citrus">8. Prohibited Activities</h2>
            <p>Strictly prohibited:
                <ul className="list-disc pl-5">
                    <li>Fake listings</li>
                    <li>Fraud</li>
                    <li>Spam</li>
                    <li>Harassment</li>
                    <li>Illegal activities</li>
                    <li>Misleading information</li>
                    <li>Multiple fake accounts</li>
                    <li>Copyright infringement</li>
                </ul>
            </p>
            
            <h2 className="text-xl font-semibold text-luxury-citrus">9. Account Suspension & Termination</h2>
            <p>HEXAESTATES kisi bhi account ko suspend, restrict, ya permanently ban kar sakta hai agar Terms violate kiye jaate hain.</p>
            
            <h2 className="text-xl font-semibold text-luxury-citrus">10. Intellectual Property</h2>
            <p>HEXAESTATES name, logo, design aur platform content protected hain. Permission ke bina copy ya reproduce nahi kiya ja sakta.</p>
            
            <h2 className="text-xl font-semibold text-luxury-citrus">11. Disclaimer of Warranties</h2>
            <p>Service "as is" basis par provide ki jati hai. Hum uninterrupted ya error-free service ki guarantee nahi dete.</p>
            
            <h2 className="text-xl font-semibold text-luxury-citrus">12. Limitation of Liability</h2>
            <p>HEXAESTATES is not responsible for property disputes, fraud by property owners, losses arising from transactions, incorrect listing information, or agreements between users.</p>
            
            <h2 className="text-xl font-semibold text-luxury-citrus">13. Third-Party Services</h2>
            <p>Platform use karta hai: Google Authentication, Firebase, Cloudinary, Vercel. In services ke apne terms aur policies apply hote hain.</p>
            
            <h2 className="text-xl font-semibold text-luxury-citrus">14. Changes to Terms</h2>
            <p>Terms future me update kiye ja sakte hain. Continued use updated terms ki acceptance mana jayega.</p>
            
            <h2 className="text-xl font-semibold text-luxury-citrus">15. Governing Law</h2>
            <p>These Terms and Conditions shall be governed by the laws of India. Any disputes shall be subject to the jurisdiction of courts in India.</p>

            <h2 className="text-xl font-semibold text-luxury-citrus">16. Contact Information</h2>
            <p><strong>HEXAESTATES</strong><br/>
                Support Email: <strong>supportbyhexaus@gmail.com</strong>
            </p>
        </div>
    </div>
  );
};
