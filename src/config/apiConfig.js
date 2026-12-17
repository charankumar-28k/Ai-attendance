/**
 * 1. CENTRALIZED API & WEBSOCKET CONFIGURATION
 * Replace these endpoints when connecting to the live Python/FastAPI backend.
 */
export const API_CONFIG = {
  BASE_URL: 'https://api.smartattend.local',
  ENDPOINTS: {
    STUDENTS: '/api/students',
    ATTENDANCE: '/api/attendance',
    UNREGISTERED: '/api/unregistered',
    ALERTS: '/api/alerts',
    UPLOAD_CSV: '/api/students/upload',
  },
  WS_LIVE_URL: 'wss://api.smartattend.local/ws/live',
  CAMERAS: {
    IN_STREAM_URL:
      'https://lh3.googleusercontent.com/aida/ALJJyrANN2Ga2EHsa0DSx8aYLEDRc8PkiLXDI3Tfn4NPncQYa9Wx2bSbnRpc_jNmOFQ5Medv6YfkcbgH6zlZXSOrIUw7o3IBy90i-35fjorVNYCcaHlDfTRgPm4detoEGOqXqXDxHi6qhO-ISaifmU06WDJAYf1I-UL0Dkb-oyrahcqA_BwkOQ0t7Hl5TJmb4_i08EXQm9JcYwbLRsrTsGQvvEK92VKIzibSmKTCM3TlVV-hWkiA3Zc',
    OUT_STREAM_URL:
      'https://lh3.googleusercontent.com/aida/ALJJyrDIyG-TFzLLpuzX8dgLYS21ekxlggpbGyjQNMZU5LswtrPIDfhK4fvlqI4gzM8DXHyqCsuz94aph2Ln1HdUq4CvFIap9NFJyUfbMpn-zwt8d6xNTQfdl_ESltn1FRZ5J5KVr2fQ2ffZddqQG_uR1KUIkv0yBifzZT0_Gt7w1yr6sdEZNJsU7eiC_FEFkXOEkwI4Zv41nWxZg0a4n-3BG9P_bAuwSNhO3pXM9HmmCEjTCDxSTWw',
  },
};
