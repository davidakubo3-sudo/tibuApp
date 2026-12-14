import React from "react";
import "./css/Footer.css";
const Footer = () => {
  return (
    <footer className="footer-container">
      <section className="footer-content">
        <section className="footer-logo">
          <img src="" alt="" className="footer-logo-img" />
          <p>
            Something you need. Something you can trade. Buy, sell and swap with
            people you can trust.
          </p>
        </section>

        <ul className="footer-market">
          <li>MARKET PLACE</li>
          <li>Explore </li>
          <li>Sell an item</li>
          <li>Saved item</li>
        </ul>
        <ul className="footer-account">
          <li>ACCOUNT </li>
          <li>Profile & Account </li>
          <li>My listing</li>
        </ul>

        <ul className="footer-support">
          <li>SUPPORT</li>
          <li>Help & support</li>
          <li>Safety tips</li>
        </ul>
      </section>

      <hr className="footer-line" />
      <article className="footer-last">
        <span>© 2026 TiBu.ng. All rights reserved.</span>
        <ul>
          <li>About TiBu</li>
          <li>Trust & safety</li>
          <li>Billing & pricing</li>
          <li>Terms & conditions</li>
          <li>Privacy policy</li>
        </ul>
      </article>
    </footer>
  );
};

export default Footer;
