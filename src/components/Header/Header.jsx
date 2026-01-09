import styles from "./Header.module.css";
import { FaHome, FaBell, FaRegQuestionCircle } from "react-icons/fa";

export default function Header() {
  const currentDate = new Date();
  const user = "";
  return (
    <>
      <nav className={styles.navBar}>
        <div>
          <FaHome />
          <h1>IRCTC</h1>
        </div>
        <div>
          <p>BOOKINGS</p>
          <p>CONTACT US</p>
          <p>
            {currentDate.toLocaleDateString()}[
            {currentDate.toLocaleTimeString()}]
          </p>
          <FaBell />
          <FaRegQuestionCircle />

          {user ? (
            <div>
              <button>Logout</button>
              <p>{user}</p>
            </div>
          ) : (
            <div>
              <button>Log In</button>
              <button>Register</button>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
