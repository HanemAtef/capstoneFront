import styles from "./Navbar.module.css";
import logo from "../../../assets/Button container.png";

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className="container">
        <div className={styles.navbox}>
          
          {/* Logo */}
          <div className={styles.navLogo}>
            <img src={logo} alt="logo" />
          </div>

          <div className={styles.rightSide}>
            
            {/* Links */}
            <div className={styles.navLinks}>
              <ul className={styles.links}>
                <li>Home</li>
                <li>Find Jobs</li>
                <li>About Us</li>
                <li>Contact</li>
              </ul>
            </div>

            {/* Buttons */}
            <div className={styles.btns}>
              <button className={styles.register}>Register</button>
              <button className={styles.login}>Login</button>
            </div>

          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;