import Styles from "./HeroSection.module.css";
import heroImage from "../../assets/Card (1).png";

function HeroSection() {
    return (
        <section className={Styles.hero} >
            <div className={Styles.container}>
                
                <div className="text">
                      <h1 className={Styles.title}>
                    The <span>#1</span> Job Board for Hiring or Find your next job in <span>Egypt</span>
                </h1>
                <p className={Styles.subtitle}>
                    Each month, more than 3 million job seekers turn to website in their
                    search for work, making over 140,000 applications every single day
                </p></div>
             <div className="heroImg">
                <img src={heroImage} alt="hero" />
             </div>
               
            </div>
        </section>
    );
}

export default HeroSection;