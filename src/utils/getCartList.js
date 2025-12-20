import { collection, getDocs } from "firebase/firestore";
import { auth, db } from "../hooks/firebase";

export async function getCartList() {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("User not authenticated");
  }

  const cartItemsRef = collection(db, "carts", user.uid, "items");

  const snapshot = await getDocs(cartItemsRef);

  const cartList = snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  return cartList;
}
