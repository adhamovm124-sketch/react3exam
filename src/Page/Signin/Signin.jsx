import { signInWithPopup } from "firebase/auth";
import {auth, provider} from "../../firebase"
import './Signin.css'
import login from "../../assets/login.webp"
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

function Signin() {
let navigate = useNavigate()
const { t } = useTranslation();

  const loginWithGoogle = async (e) => {
    e.preventDefault();
    try {
      let res = await signInWithPopup(auth, provider);
      console.log(res);
      if(res.user){
        navigate("/home")
      }
    } catch (error) {
      console.error(error);
    }
  }

  return (
   <div>
    <div className='loginmain'>
      <img src={login} alt="login" />
      <div className="sign">
        <h1>{t('signin.create')}</h1>
        <h2>{t('signin.subtitle')}</h2>
        <form>
          <input type="text" placeholder={t('signin.name')} aria-label="Ypur Name" /> <br />
          <input type="email" placeholder={t('signin.email')} aria-label="Email Address" /> <br />
          <input type="password" placeholder={t('signin.password')} aria-label="Password" /> <br />
          <button type="submit" className="create">{t('signin.button')}</button> <br />
          <button type="button" className="signup" onClick={loginWithGoogle} aria-label="Sign in with Google">
            <FcGoogle size={24}/> {t('signin.button2')}
          </button> <br />
          <a href="#">{t('signin.haveAccount')} <span>{t('signin.login')}</span></a>
        </form>
      </div>
    </div>
   </div>
  );
}

export default Signin;