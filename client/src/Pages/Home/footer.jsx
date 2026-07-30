import React from "react";
import "./footer.css"
import { SiVisa } from "react-icons/si";
import { RiSmartphoneLine } from "react-icons/ri";
import { MdOutlinePayments } from "react-icons/md";
import { GiCash } from "react-icons/gi";
const Footer = () => {
   
    
  return (

    
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-col">
          <div className="logo">Shopin<span>GO</span></div>
          <p className="footer-about">
            প্রতিদিন সেরা অফার আর দ্রুত ডেলিভারি নিয়ে আপনার পাশে —
            নির্ভরযোগ্য অনলাইন শপিং প্ল্যাটফর্ম।
          </p>
          <div className="social-row">
            <span className="social-ic">f</span>
            <span className="social-ic">y</span>
            <span className="social-ic">in</span>
            <span className="social-ic">ig</span>
          </div>
        </div>

        <div className="footer-col">
          <h4>কোম্পানি</h4>
          <a href="#">আমাদের সম্পর্কে</a>
          <a href="#">ক্যারিয়ার</a>
          <a href="#">ব্লগ</a>
          <a href="#">যোগাযোগ</a>
        </div>

        <div className="footer-col">
          <h4>সাহায্য</h4>
          <a href="#">অর্ডার ট্র্যাক করুন</a>
          <a href="#">রিটার্ন ও রিফান্ড</a>
          <a href="#">শিপিং তথ্য</a>
          <a href="#">প্রশ্নোত্তর</a>
        </div>

        <div className="footer-col">
          <h4>যোগাযোগ করুন</h4>
          <p className="contact-line">রাজশাহী, বাংলাদেশ</p>
          <p className="contact-line">+৮৮০ ১৭xx-xxxxxx</p>
          <p className="contact-line">support@shopbd.com</p>
          <div className="newsletter">
            <input type="text" placeholder="আপনার ইমেইল" />
            <button>Join</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 ShopBD. সর্বস্বত্ব সংরক্ষিত।</span>
        <div className="payment-row">
            <a href="#"  className="pay-badge bkash"><RiSmartphoneLine /> bKash</a>
          <a href="#"  className="pay-badge nagad"><MdOutlinePayments /> Nagad</a>
          <a href="#" className="pay-badge visa"><SiVisa /> Visa</a>
          <a href="#"  className="pay-badge cod"><GiCash /> COD</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
