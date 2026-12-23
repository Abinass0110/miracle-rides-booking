# Miracle Rides Booking

Create a responsive travel booking website named MIRACLE RIDES.

Vehicles:
AARON – Coach Van – 22 seats
PRINCY – Eicher Van – 20 seats
NK – Car – 5 seats
GK LITHANYA SRI – Tata Sumo – 10 seats.

Include vehicle cards with images and a booking form collecting customer name, phone, pickup, destination, date, time, passengers and vehicle.

WhatsApp booking number: 9360828279. Submit booking details directly to WhatsApp.

Add Home, Vehicles, Booking and Contact sections. Use a premium blue-white design. Make everything simple, attractive and functional.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/13fcd72e-733c-55ce-adc7-0c327bc21e9b).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Firebase / Firestore

The booking form saves validated submissions to the `bookings` collection before opening WhatsApp, and Firebase Analytics is initialized in supported browsers. In Firebase project `travels-4dba3`, create the default Cloud Firestore database, then deploy the included create-only rules:

```sh
npx firebase-tools login
npx firebase-tools deploy --only firestore:rules --project travels-4dba3
```

The rules allow public booking submissions but deny client reads, updates and deletes. Enable Firebase App Check before production to help reduce automated submissions.

Enable **Email/Password** and **Google** under Firebase Console → Authentication → Sign-in method. Add the production website domain under Authentication → Settings → Authorized domains before using Google sign-in in production; add `localhost` there for local testing if it is not already listed.
