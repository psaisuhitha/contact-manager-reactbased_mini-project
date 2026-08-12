# Contact Manager

A small React project built to practice: props, JSX, lists/map, hooks,
custom hooks, conditional rendering, child→parent communication, and
controlled forms.

## Run locally

```bash
npm install
npm run dev
```

Open the printed localhost link in your browser.

## Deploy

```bash
npm install -g vercel
vercel
```

Or push this folder to a GitHub repo and import it on vercel.com.

## Folder structure

```
contact-manager/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              # React entry point
    ├── App.jsx               # Parent component - holds all shared state
    ├── index.css             # All styles
    ├── hooks/
    │   └── useLocalStorage.js
    ├── utils/
    │   └── tabColor.js
    └── components/
        ├── ContactForm.jsx   # Controlled form (add contact)
        ├── SearchBar.jsx     # Controlled input (search)
        ├── ContactList.jsx   # Maps over contacts
        └── ContactCard.jsx   # Single contact row
```

## Where each concept lives

| Concept                     | File                                  |
|------------------------------|----------------------------------------|
| Custom hook                  | `hooks/useLocalStorage.js`            |
| Controlled form               | `components/ContactForm.jsx`          |
| Controlled input              | `components/SearchBar.jsx`            |
| Child → parent communication  | `onAddContact`, `onDelete` props      |
| map() + key                   | `components/ContactList.jsx`          |
| Conditional rendering         | empty state, error message            |
| Lifting state up              | `App.jsx`                             |
