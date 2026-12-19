// Some mobile file viewers disable persistent storage for local documents.
const temporary = new Map();
export const storage = {
  getItem(key) {
    if (temporary.has(key)) return temporary.get(key);
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  setItem(key, value) {
    try {
      window.localStorage.setItem(key, value);
      temporary.delete(key);
      return true;
    } catch {
      temporary.set(key, value);
      return false;
    }
  },
};
