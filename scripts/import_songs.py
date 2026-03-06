import firebase_admin
from firebase_admin import credentials, firestore
import json

# 1. Initialize Firebase Admin SDK
cred = credentials.Certificate("serviceAccountKey.json")
firebase_admin.initialize_app(cred)
db = firestore.client()

# 2. Load your song data
# Ensure this filename matches the one you downloaded earlier
with open('songs_dataset.json', 'r') as f:
    f.seek(0) # Reset file pointer to the start
    songs_data = json.load(f)

# 3. Import data into a collection named 'songs'
collection_name = "songs"
print(f"Starting import to collection: {collection_name}...")

for song_id, song_info in songs_data.items():
    # Use the UUID key from the JSON as the document ID
    doc_ref = db.collection(collection_name).document(song_id)
    doc_ref.set(song_info)
    print(f"Imported: {song_info['title']} ({song_id})")

print("Import complete!")
