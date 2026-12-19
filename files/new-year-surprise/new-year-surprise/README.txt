New Year Surprise Website
=========================

1. Edit your texts, captions and messages in the CONFIG object at the top of script.js.

2. PHOTOS
   - Put your photos in the "images" folder (next to index.html).
   - Any file name works, e.g. images/our-trip.jpg. Use lowercase names without spaces.
   - Each photo needs one block in CONFIG.photos in script.js:
       { src: "images/our-trip.jpg", caption: "Our trip", message: "Your message here." }
   - Blocks appear in the order you list them. Delete a block to remove a photo.
   - Photos in portrait or landscape both work. Around 1200px wide keeps the site fast.

3. Add your song and album cover: see assets/README.txt.

4. Test locally: run `python -m http.server` in this folder and open http://localhost:8000

5. Publish free on GitHub Pages: create a public repository, upload everything in this
   folder, then go to Settings > Pages > Deploy from a branch > main > / (root).

6. Make a QR code from your GitHub Pages link using any free QR generator.
