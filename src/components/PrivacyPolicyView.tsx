import React from 'react';
import { X } from 'lucide-react';

interface Props {
  onBack: () => void;
}

export const PrivacyPolicyView: React.FC<Props> = ({ onBack }) => {
  return (
    <div className="h-screen bg-luxury-bg p-6 overflow-y-auto text-luxury-text">
        <button onClick={onBack} className="mb-4 p-2 bg-luxury-surface rounded-full"><X /></button>
        <div className="max-w-2xl mx-auto space-y-4">
            <h1 className="text-3xl font-bold text-luxury-cream">Privacy Policy</h1>
            <p><strong>Last Updated:</strong> June 8, 2026</p>

            <h2 className="text-xl font-semibold text-luxury-citrus">1. Introduction</h2>
            <p>HEXAESTATES ek property listing platform hai. User ki privacy aur data protection hamare liye important hai.</p>

            <h2 className="text-xl font-semibold text-luxury-citrus">2. Information We Collect</h2>
            <p>Hum nimnalikhit information collect karte hain:</p>
            <ul className="list-disc pl-5">
                <li>Name</li>
                <li>Email Address</li>
                <li>Google Account Information (Google Sign-In se)</li>
                <li>Profile Photo</li>
                <li>Phone Number (agar user add kare)</li>
                <li>Property Listing Details</li>
                <li>Property Images & Videos</li>
                <li>Device & Browser Information</li>
                <li>IP Address (analytics/security purposes)</li>
            </ul>

            <h2 className="text-xl font-semibold text-luxury-citrus">3. How We Use Information</h2>
            <p>Hum inka upyog karte hain: Account create aur manage karne ke liye, Property listings display karne ke liye, User support provide karne ke liye, Platform security maintain karne ke liye, Fraud aur spam detect karne ke liye, Service improve karne ke liye.</p>

            <h2 className="text-xl font-semibold text-luxury-citrus">4. Third-Party Services</h2>
            <p>App ye services use karti hai: Google Authentication, Firebase, Cloudinary, Vercel. Inki apni privacy policies bhi apply hoti hain.</p>

            <h2 className="text-xl font-semibold text-luxury-citrus">5. Data Sharing Policy</h2>
            <p>Hum user data sell nahi karte. Hum user ki personal information third parties ko bechte nahi hain. Data sirf platform functionality aur legal requirements ke liye use hota hai.</p>

            <h2 className="text-xl font-semibold text-luxury-citrus">6. Property Listing Disclaimer</h2>
            <p>Property details owners dwara provide ki jati hain. HEXAESTATES har listing ki accuracy guarantee nahi karta. Users ko property independently verify karni chahiye.</p>

            <h2 className="text-xl font-semibold text-luxury-citrus">7. Safety Policy</h2>
            <p>App me direct payment system nahi hai. Users ko advance payment bhejne se pehle property verify karni chahiye. Suspicious listings report ki ja sakti hain. Property approval system available hai. Verified Owner badge verification ke baad diya ja sakta hai.</p>

            <h2 className="text-xl font-semibold text-luxury-citrus">8. Data Security</h2>
            <p>Reasonable security measures use kiye jate hain, lekin internet par 100% security guarantee nahi di ja sakti.</p>
            
            <h2 className="text-xl font-semibold text-luxury-citrus">9. Children's Privacy</h2>
            <p>Service 13 saal se kam umar ke bachchon ke liye nahi hai. Hum knowingly children's data collect nahi karte.</p>
            
            <h2 className="text-xl font-semibold text-luxury-citrus">10. User Rights</h2>
            <p>User request kar sakta hai account deletion, listing deletion, ya data correction ke liye, support email ke through.</p>
            
            <h2 className="text-xl font-semibold text-luxury-citrus">11. Changes to Privacy Policy</h2>
            <p>Future me policy update ho sakti hai. Updated version isi page par publish ki jayegi.</p>
            
            <h2 className="text-xl font-semibold text-luxury-citrus">12. Contact Information</h2>
            <p><strong>HEXAESTATES</strong><br/>
                Support Email: <strong>supportbyhexaus@gmail.com</strong>
            </p>
        </div>
    </div>
  );
};
