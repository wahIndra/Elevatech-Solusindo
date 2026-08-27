import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Headphones } from 'lucide-react';
import GlitchText from './GlitchText';
import { playAmbientDrone } from '../utils/audio';

const OverlayUI = () => {
  const [initiated, setInitiated] = useState(false);

  const handleInitiate = () => {
    setInitiated(true);
    
    // Start generative immersive audio
    playAmbientDrone();

    // Scroll the user down smoothly
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  return (
    <div id="ui-overlay">
      {/* Top Navigation / Logo */}
      <motion.nav 
        className="flex-center interactive"
        style={{ padding: '2rem', position: 'fixed', width: '100%', top: 0 }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <div style={{ letterSpacing: '0.4em', fontSize: '1.2rem', fontWeight: 500 }}>
          ELEVATECH SOLUSINDO
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section 
        className="flex-center" 
        style={{ height: '100vh', flexDirection: 'column', padding: '0 2rem' }}
      >
        <div className="text-center" style={{ zIndex: 10 }}>
          <GlitchText as="h1" text="SOFTWARE & AI" delay={0.5} />
          <GlitchText as="h1" text="INNOVATION AT SCALE" delay={1.5} />
          
          <motion.p 
            className="subtitle uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.5 }}
            style={{ marginTop: '2rem', marginBottom: '4rem' }}
          >
            Empowering businesses with intelligent digital solutions. From scalable web architectures to advanced AI integration.
          </motion.p>

          <AnimatePresence>
            {!initiated ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                transition={{ duration: 0.5, delay: 3 }}
                className="interactive"
              >
                <button className="bracket-btn" onClick={handleInitiate}>
                  [ INITIATE SYSTEM ]
                </button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <GlitchText text="SYSTEM INITIATED" className="uppercase letter-spacing-wider" style={{ color: 'var(--color-accent)' }} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Headphones Suggestion */}
        <motion.div 
          className="flex-center"
          style={{ position: 'absolute', bottom: '2rem', flexDirection: 'column', gap: '0.5rem', opacity: 0.5 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 1, delay: 4 }}
        >
          <Headphones size={24} />
          <span style={{ fontSize: '0.7rem', letterSpacing: '0.1em' }} className="uppercase">Experience with Headphones</span>
        </motion.div>
      </section>

      {/* Scroll Content Sections */}
      {initiated && (
        <>
          <section style={{ height: '100vh', display: 'flex', alignItems: 'center', padding: '0 10vw' }}>
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.8 }}
              style={{ maxWidth: '600px' }}
            >
              <h2 style={{ marginBottom: '1rem', color: '#fff' }}><GlitchText text="ABOUT US" /></h2>
              <p className="subtitle" style={{ textAlign: 'left', margin: 0, color: 'var(--color-muted)' }}>
                Elevatech Solusindo is a premier software development and artificial intelligence firm. We specialize in crafting bespoke digital experiences and robust architectures that drive modern enterprises forward.
              </p>
            </motion.div>
          </section>

          <section style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 10vw' }}>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.8 }}
              style={{ maxWidth: '600px', textAlign: 'right' }}
            >
              <h2 style={{ marginBottom: '1rem', color: '#fff' }}><GlitchText text="OUR SERVICES" /></h2>
              <p className="subtitle" style={{ textAlign: 'right', margin: 0, color: 'var(--color-muted)' }}>
                We deliver end-to-end solutions including Web & Mobile Application Development, AI & Machine Learning Integration, scalable Cloud Infrastructure, and immersive 3D/WebGL interactive experiences.
              </p>
            </motion.div>
          </section>
          
          <section style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 10vw' }}>
             <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h2 style={{ marginBottom: '2rem', color: '#fff' }}>START YOUR NEXT PROJECT</h2>
              <button className="btn-primary interactive">Contact Us</button>
            </motion.div>
          </section>
        </>
      )}

      {/* Cinematic Vignette */}
      <div className="vignette"></div>
    </div>
  );
};

export default OverlayUI;
