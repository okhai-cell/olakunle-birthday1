OLAKUNLE'S BIRTHDAY COLLAGE

WHAT IT DOES
1. He opens the link and taps "Open your surprise". The song starts playing.
2. Four romantic riddles act as locks (answers: heart, love, magic, you).
3. When all four open, the collage page appears: tilted polaroid-style cards, a letter from you,
   a candle to blow out, and floating doodles in the background. There is no money form yet.

STEP 1: ADD THE SONG
I can't include the song file. Get the MP3 of the song and save it in this folder
(next to index.html) with the exact name:  magic.mp3
If the file is missing the page still works, just without music.

STEP 2: ADD PHOTOS (OPTIONAL)
Put your photos in the "photos" folder (for example 1.jpg, 2.jpg). Then
in VS Code, open script.js and find PHOTOS near the top, and remove the // from the example line, like:
  { src:"photos/1.jpg", caption:"Our first picture" },
Add one line per photo. If a photo is missing, it just doesn't show.

STEP 3: PERSONALIZE
In script.js, between "EDIT THIS PART" and "END EDIT" you can change:
- FROM (your name), the riddles and answers, the card captions, and the letter.
- Answers are lowercase, for example answers:["heart","my heart"].

STEP 4: TEST AND SHARE
- Double-click index.html to open it in Chrome and play through it on your phone.
- To get a link for him: drag this whole folder onto netlify.com/drop.
  Note: a link with a copyrighted song inside may get taken down, so keep it private between the two of you.

FILES IN THIS FOLDER
index.html  - the page structure (open this one in Chrome)
style.css   - all the colors, fonts, layout and animation
script.js   - the riddles, music, collage and everything that moves. Your edits go here.
photos/     - put your photos here
magic.mp3   - YOU add this (the song). See Step 1.
Keep all files together in the same folder or the page will not work.

IF YOU SEE A BLANK SCREEN OR A "page did not load" MESSAGE
You opened index.html from inside the zip. Right-click the zip, choose Extract All (or Unzip),
then open the extracted folder. In VS Code use File > Open Folder and pick that folder.
Backup: all-in-one.html has everything in a single file and works on its own.