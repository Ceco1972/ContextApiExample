// Git / GitHub quick commands for this project:
// 1) from project root:
//    cd "c:\Coding Exercises\ContextApiExample\context-api-example-app"
// 2) (first-time only) configure git:
//    git config --global user.name "Your Name"
//    git config --global user.email "you@example.com"
// 3) init repo and set main branch:
//    git init -b main
// 4) (optional) create .gitignore with node_modules/, build/, .env
// 5) add & commit:
//    git add .
//    git commit -m "Initial commit"
// 6A) Create & push with GitHub CLI:
//    gh repo create <OWNER/REPO-NAME> --public --source=. --remote=origin --push
// 6B) Or add remote & push manually:
//    git remote add origin https://github.com/USERNAME/REPO.git
//    git push -u origin main
// Replace USERNAME/REPO-NAME and OWNER as appropriate.

import { useState, createContext } from 'react';

export const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
});
 
export default function ThemeContextProvider({ children }) {
  const [theme, setTheme] = useState('light');
 
  const toggleTheme = () => {
    setTheme((prevTheme) => {
      return prevTheme === 'light' ? 'dark' : 'light';
    });
  };
 
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
