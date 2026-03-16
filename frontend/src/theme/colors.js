// ABS Brand Colors
export const brandColors = {
  // Azure Blue - Main brand color
  primary: '#163F58',
  
  // Sky Blue - Accent brand color
  secondary: '#3AB9CE',
  
  // White - Background and text color
  white: '#FFFFFF',
}

// Color variations for different use cases
export const colorVariants = {
  // Primary color variations
  primaryLight: '#1F5475',
  primaryDark: '#0F2B3D',
  primaryLighter: '#2C6B90',
  primaryDarker: '#091A26',
  
  // Secondary color variations
  secondaryLight: '#67CDE0',
  secondaryDark: '#2A8FA1',
  secondaryLighter: '#A0E2EE',
  secondaryDarker: '#1C6775',
  
  // White variations
  whiteOff: '#F8F9FA',
  whiteGray: '#F1F3F4',
  whiteDark: '#E8EAED',
}

// Semantic colors using brand colors
export const semanticColors = {
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',
  
  // Text colors
  textPrimary: '#1F2937',
  textSecondary: '#6B7280',
  textTertiary: '#9CA3AF',
  
  // Background colors
  backgroundPrimary: '#FFFFFF',
  backgroundSecondary: '#F9FAFB',
  backgroundTertiary: '#F3F4F6',
}

// Export all colors for easy access
export const colors = {
  ...brandColors,
  ...colorVariants,
  ...semanticColors,
}

// Default export for convenience
export default colors 