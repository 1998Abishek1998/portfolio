import emailjs from "@emailjs/browser";
import { lazy, Suspense, useRef, useState } from "react";
import { useInView } from "framer-motion";

import { email } from "../constants";
import useAlert from "../hooks/useAlert";
import { Alert, Footer } from "../components";
import ErrorBoundary from '../components/ErrorBoundary';
import Recaptcha from '../components/Recaptcha';

const EarthCanvas = lazy(() => import('../components/canvas/EarthCanvas'));

const Contact = () => {
  const formRef = useRef();
  const earthRef = useRef();
  const earthNear = useInView(earthRef, { once: true, margin: "300px" });
  const earthInView = useInView(earthRef);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);

  const { alert, showAlert, hideAlert } = useAlert();

  const handleChange = ({ target: { name, value } }) => {
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          to_name: "Abishek Timsina",
          from_email: form.email,
          to_email: email,
          message: form.message,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setLoading(false);
          showAlert({
            show: true,
            text: "Thank you for your message 😃",
            type: "success",
          });

          setTimeout(() => {
            hideAlert(false);
            setForm({
              name: "",
              email: "",
              message: "",
            });
            setVerified(false)
          }, 3000);
        },
        (error) => {
          setLoading(false);
          console.error(error);
          setVerified(false)

          showAlert({
            show: true,
            text: "I didn't receive your message 😢",
            type: "danger",
          });
        }
      );
  };

  const onRecapchaChange = () => {
    setVerified(true)
  }

  return (
    <>
      <div className='max-container' id="contact">
        <div className='flex lg:flex-row flex-col mt-20'>

          {alert.show && <Alert {...alert} />}

          <div className='flex-1 min-w-[50%] flex flex-col'>
            <h1 className='head-text'>Get in Touch</h1>
            <p className='mt-4 text-white-100'>
              Email me at <a href={`mailto:${email}`} className='underline'>{email}</a>, or use the form.
            </p>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className='w-full flex flex-col gap-7 mt-14'
            >
              <label className='text-white font-semibold'>
                Name
                <input
                  type='text'
                  name='name'
                  className='input'
                  placeholder='John'
                  required
                  value={form.name}
                  onChange={handleChange}
                />
              </label>
              <label className='text-white font-semibold'>
                Email
                <input
                  type='email'
                  name='email'
                  className='input'
                  placeholder='John@gmail.com'
                  required
                  value={form.email}
                  onChange={handleChange}
                />
              </label>
              <label className='text-white font-semibold'>
                Your Message
                <textarea
                  name='message'
                  rows='4'
                  required
                  minLength={6}
                  className='textarea'
                  placeholder='Write your thoughts here...'
                  value={form.message}
                  onChange={handleChange}
                />
              </label>

              {
                form.name.length > 2 && form.email.length > 7 && form.message.length > 5 &&
                <ErrorBoundary fallback={<p role='alert' className='text-white-100'>The captcha could not load. Please email me instead.</p>}>
                  <Recaptcha onChange={onRecapchaChange} />
                </ErrorBoundary>
              }
              <button
                type='submit'
                disabled={loading || !verified}
                className='btn'
              >
                {loading ? "Sending..." : "Submit"}
              </button>
            </form>
          </div>

          <div ref={earthRef} className='w-full lg:h-auto md:h-[550px] h-[350px]'>
            {earthNear && <ErrorBoundary><Suspense fallback={null}><EarthCanvas inView={earthInView} /></Suspense></ErrorBoundary>}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contact;
