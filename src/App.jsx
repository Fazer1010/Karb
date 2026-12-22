import { useScrollIn } from "./useScrollIn.js";
import "./motion.css";
import HeroAndAccountSignup from "./sections/hero-and-account-signup/App.jsx";
import "./sections/hero-and-account-signup/style.css";
import EverydayFeatures from "./sections/everyday-features/App.jsx";
import "./sections/everyday-features/style.css";
import TrustedByAndVision from "./sections/trusted-by-and-vision/App.jsx";
import "./sections/trusted-by-and-vision/style.css";
import FastOnboarding from "./sections/fast-onboarding/App.jsx";
import "./sections/fast-onboarding/style.css";
import FeesAndGrowth from "./sections/fees-and-growth/App.jsx";
import "./sections/fees-and-growth/style.css";
import BusinessTools from "./sections/business-tools/App.jsx";
import "./sections/business-tools/style.css";
import CompanyScale from "./sections/company-scale/App.jsx";
import "./sections/company-scale/style.css";
import AccountProtection from "./sections/account-protection/App.jsx";
import "./sections/account-protection/style.css";
import Spotlight from "./sections/spotlight/App.jsx";
import "./sections/spotlight/style.css";
import Footer from "./sections/footer/App.jsx";
import "./sections/footer/style.css";

export default function App() {
  useScrollIn();

  return (
    <>
      <div className="hero-and-account-signup-root"><HeroAndAccountSignup /></div>
      <div className="everyday-features-root"><EverydayFeatures /></div>
      <div className="trusted-by-and-vision-root"><TrustedByAndVision /></div>
      <div className="fast-onboarding-root"><FastOnboarding /></div>
      <div className="fees-and-growth-root"><FeesAndGrowth /></div>
      <div className="business-tools-root"><BusinessTools /></div>
      <div className="company-scale-root"><CompanyScale /></div>
      <div className="account-protection-root"><AccountProtection /></div>
      <div className="spotlight-root"><Spotlight /></div>
      <div className="footer-root"><Footer /></div>
    </>
  );
}
