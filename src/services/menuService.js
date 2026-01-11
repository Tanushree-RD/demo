import { db, storage } from '../firebase/firebase';
import { collection, addDoc, doc, updateDoc, arrayUnion, setDoc, getDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export const createItem = async (itemData) => {
    try {
        const { name, price, tags, imageFile } = itemData;
        let imageUrl = "";

        // 1. Upload Image if exists
        if (imageFile) {
            const storageRef = ref(storage, `menu-items/${Date.now()}_${imageFile.name}`);
            const snapshot = await uploadBytes(storageRef, imageFile);
            imageUrl = await getDownloadURL(snapshot.ref);
        }

        // 2. Add Item to 'Items' Collection
        // Use addDoc to let Firestore generate a unique Auto-ID
        const itemDocRef = await addDoc(collection(db, "Items"), {
            name,
            price,
            tags,
            imageUrl,
            createdAt: new Date()
        });

        const itemId = itemDocRef.id;

        // 3. Update 'Tags' Collection
        // For each tag, either create the document or update existing one
        const updateTagsPromises = tags.map(async (tagName) => {
            // Standardize tag ID (e.g., "Non-Veg" -> "Non-Veg" or lowercase "non-veg" depending on preference)
            // Using title case as provided in UI
            const tagId = tagName;
            const tagRef = doc(db, "Tags", tagId);

            const tagSnap = await getDoc(tagRef);

            if (tagSnap.exists()) {
                // If tag exists, add itemId to the list
                await updateDoc(tagRef, {
                    itemIds: arrayUnion(itemId)
                });
            } else {
                // If tag doesn't exist, create it
                await setDoc(tagRef, {
                    itemIds: [itemId]
                });
            }
        });

        await Promise.all(updateTagsPromises);

        console.log("Item created successfully with ID:", itemId);
        return itemId;

    } catch (error) {
        console.error("Error creating item:", error);
        throw error;
    }
};
