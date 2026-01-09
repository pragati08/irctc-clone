import React from "react";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { ImLinkedin } from "react-icons/im";
import { FiTwitter } from "react-icons/fi";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer>
      <div className={styles.footerHead}>
        <p>Get connected with us on social networks!</p>
        <div className={styles.footerIcons}>
          <FaFacebook />
          <FaInstagram />
          <ImLinkedin />
          <FiTwitter />
        </div>
      </div>
      <div className={styles.footerList}>
        <a href="#">IRCTC Trains</a>
        <a href="#">General Information</a>
        <a href="#">Important Information</a>
        <a href="#">Agents</a>
        <a href="#">Enquiries</a>
        <a href="#">IRCTC Official App</a>
        <a href="#">Facilities</a>
        <a href="#">Policies</a>
        <a href="#">Mobile Zone</a>
      </div>
    </footer>
  );
}
