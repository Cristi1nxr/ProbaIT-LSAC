# Vlog IT

Proba IT LSAC

## Ce poti face pe site

- iti faci cont (Sign Up) si te loghezi (Sign In)
- ai o pagina de profil cu numele si poza ta
- iti schimbi numele si poza de profil (Edit Profile) - (ATENTIE! poza o alegi dintre cele 3 poze puse deja pe site)
- pui un vlog cu un link de Google Drive (Create Post)
- iti vezi vlogurile si le poti sterge

## Tehnologii

- Frontend: React + Vite
- Backend: Node.js + Express
- Baza de date: MongoDB (mongoose)

## Cum pornesti proiectul

Ai nevoie de Node.js instalat

Backend:

```
cd backend/backend
npm install
npm run dev
```

Serverul merge pe portul 9999.

Frontend (in alt terminal):

```
cd frontend
npm install
npm run dev
```

Site-ul se deschide pe http://localhost:5173

## Structura

- `backend/backend/server.js` - serverul si routes (sign up, login, edit profile, vloguri)
- `frontend/src/pages` - paginile site-ului
- `frontend/src/components` - navbar-ul
- `frontend/src/assets` - pozele din design
- `frontend/public` - pozele de profil
