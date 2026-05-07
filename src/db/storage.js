export const SettingsStore = {
  getGeminiApiKey() {
    return localStorage.getItem('aelar_gemini_api_key') || '';
  },
  
  setGeminiApiKey(key) {
    localStorage.setItem('aelar_gemini_api_key', key.trim());
  },
  
  hasGeminiApiKey() {
    return !!this.getGeminiApiKey();
  },

  getGoogleClientId() {
    return localStorage.getItem('aelar_google_client_id') || '';
  },
  
  setGoogleClientId(id) {
    localStorage.setItem('aelar_google_client_id', id.trim());
  },

  getSpreadsheetId() {
    return localStorage.getItem('aelar_spreadsheet_id') || '';
  },
  
  setSpreadsheetId(id) {
    localStorage.setItem('aelar_spreadsheet_id', id.trim());
  },

  getCosmologySheets() {
    const data = localStorage.getItem('aelar_cosmology_sheets');
    return data ? JSON.parse(data) : null;
  },
  
  setCosmologySheets(sheets) {
    localStorage.setItem('aelar_cosmology_sheets', JSON.stringify(sheets));
  },

  getGeminiModel() {
    return localStorage.getItem('aelar_gemini_model') || 'gemini-2.0-flash';
  },

  setGeminiModel(model) {
    localStorage.setItem('aelar_gemini_model', model.trim());
  }
};
