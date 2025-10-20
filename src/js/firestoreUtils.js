// src/js/firestoreUtils.js
import { doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "./firebase"; // تأكد أن عندك export db من firebase.js

export const updateUserProgress = async (uid, course, progressData) => {
  try {
    const userRef = doc(db, "users", uid); // collection "users"
    await setDoc(
      userRef,
      { [course]: progressData }, // مثلا writing: {chunkIndex, currentQuestion, ...}
      { merge: true } // merge = لا يمسح البيانات الأخرى
    );
  } catch (error) {
    console.error("Error updating progress:", error);
  }
};

export const getUserProgress = async (uid, course) => {
  try {
    const userRef = doc(db, "users", uid);
    const docSnap = await getDoc(userRef);
    if (docSnap.exists()) {
      return docSnap.data()[course] || null;
    } else {
      return null;
    }
  } catch (error) {
    console.error("Error fetching progress:", error);
    return null;
  }
};
