// Generates a clear, audible "System Activation" sound using the Web Audio API
export const playAmbientDrone = () => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    const audioCtx = new AudioContext();

    // High pitched "activation" sweep
    const sweepOsc = audioCtx.createOscillator();
    sweepOsc.type = 'sine';
    
    // Start at 800Hz and quickly drop to 200Hz
    sweepOsc.frequency.setValueAtTime(800, audioCtx.currentTime);
    sweepOsc.frequency.exponentialRampToValueAtTime(200, audioCtx.currentTime + 0.3);

    const sweepGain = audioCtx.createGain();
    sweepGain.gain.setValueAtTime(0, audioCtx.currentTime);
    sweepGain.gain.linearRampToValueAtTime(0.5, audioCtx.currentTime + 0.05); // quick fade in
    sweepGain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 1); // fade out over 1s

    // Ambient Drone (more audible than before)
    const droneOsc = audioCtx.createOscillator();
    droneOsc.type = 'triangle';
    droneOsc.frequency.setValueAtTime(150, audioCtx.currentTime); // 150Hz is much more audible on laptops

    const droneGain = audioCtx.createGain();
    droneGain.gain.setValueAtTime(0, audioCtx.currentTime);
    droneGain.gain.linearRampToValueAtTime(0.3, audioCtx.currentTime + 1); // Fade in drone over 1s
    droneGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 4); // Fade out over 4s

    // Connect sweep
    sweepOsc.connect(sweepGain);
    sweepGain.connect(audioCtx.destination);
    
    // Connect drone
    droneOsc.connect(droneGain);
    droneGain.connect(audioCtx.destination);

    // Start oscillators
    sweepOsc.start();
    sweepOsc.stop(audioCtx.currentTime + 1);
    
    droneOsc.start();
    droneOsc.stop(audioCtx.currentTime + 4);

  } catch (e) {
    console.error("Web Audio API not supported", e);
  }
};
