import { lazy, Suspense, useCallback, useRef, useState, type ReactNode } from "react";
import { useInView } from "framer-motion";
import ContactForm from "../components/ContactForm";
import ErrorBoundary from "../components/ErrorBoundary";
import { email } from "../content/site";

const EarthCanvas = lazy(() => import("../components/canvas/EarthCanvas"));

const EarthMessage = ({ children }: { children: ReactNode }) => (
  <p className="absolute inset-0 flex items-center justify-center p-8 text-center text-white-100">
    {children}
  </p>
);

const Contact = () => {
  const earthRef = useRef<HTMLDivElement>(null);
  const earthNear = useInView(earthRef, { once: true, margin: "1500px" });
  const earthInView = useInView(earthRef);
  const [earthReady, setEarthReady] = useState(false);
  const showEarth = useCallback(() => setEarthReady(true), []);

  return (
    <section className="section" id="contact">
      <div className="mt-20 flex flex-col lg:flex-row">
        <div className="min-w-[50%] flex-1">
          <h2 className="head-text">Get in Touch</h2>
          <div className="card mt-4">
            <p className="text-white-100">
              Email me at{" "}
              <a href={`mailto:${email}`} className="underline">
                {email}
              </a>
              , or use the form.
            </p>
            <ContactForm />
          </div>
        </div>

        <div ref={earthRef} className="relative h-[350px] w-full md:h-[550px] lg:h-auto">
          <ErrorBoundary
            fallback={
              <EarthMessage>
                The 3D planet could not load. Refresh the page, or check that WebGL is enabled.
              </EarthMessage>
            }
          >
            {!earthReady && <EarthMessage>Loading 3D planet...</EarthMessage>}
            {earthNear && (
              <Suspense fallback={null}>
                <EarthCanvas inView={earthInView} onReady={showEarth} />
              </Suspense>
            )}
          </ErrorBoundary>
        </div>
      </div>
    </section>
  );
};

export default Contact;
