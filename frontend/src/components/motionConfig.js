export const fadeInUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay },
  },
})

export const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, delay },
  },
})

export const scaleIn = (delay = 0) => ({
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, delay, ease: [0.34, 1.56, 0.64, 1] },
  },
})

// Viewport settings for scroll-triggered animations
// Triggers when element is 5% visible or 200px before entering viewport
export const viewportSettings = {
  once: true,
  amount: 0.05, // Trigger when only 5% is visible
  margin: '0px 0px -200px 0px', // Trigger 200px before element enters viewport
}

// For elements that should animate immediately if already in viewport
export const viewportSettingsImmediate = {
  once: true,
  amount: 0, // Trigger immediately when any part is visible
  margin: '0px 0px -300px 0px', // Very aggressive - trigger 300px before
}

