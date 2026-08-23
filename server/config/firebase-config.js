import { initializeApp, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import dotenv from "dotenv";

dotenv.config();

let serviceAccount;

if (process.env.FIREBASE_PROJECT_ID) {
  // Render / production
  serviceAccount = {
    project_id: process.env.FIREBASE_PROJECT_ID,
    client_email: process.env.FIREBASE_CLIENT_EMAIL,
    private_key: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n"),
  };
} else {
  // Local development
  const { default: localServiceAccount } = await import(
    "./serviceAccountKey.json",
    {
      with: { type: "json" },
    }
  );

  serviceAccount = localServiceAccount;
}

const app = initializeApp({
  credential: cert(serviceAccount),
});

const auth = getAuth(app);

export default auth;