# kenya-university-comparer
HACK A MIL 9-Day Trello-Style Task Board
Day 1 – Aug 12:
•	Setting up: Trello Board (columns: Backlog, Doing, Testing, Done)
•	Create Firebase project (Firestore + Hosing + Auth)
•	Create Expo React Native Project + connect to firebase
•	Draft basic UI wireframes (Home, detail, compare)
Day 2 – Aug 13:
•	Build a Home Screen (Search + List universities)
•	Setup Firestore rules & seed test data (manually first)
•	Scraper initial setup to pull .ac.ke data
Day 3 – Aug 14:
•	Build University detail screen
•	Integrate data fetch from Firestore
•	Scraper outputs basic CSV of universities
Day 4 – Aug 15:
•	Build Comparison screen
•	Hook into Firestore to pull selected universities
•	Begin web version setup (Expo Web or Next.js)
Day 5 – Aug 16:
•	Implement Scholarship and reviews section
•	Restrict review posting to ac.ke verified users
•	First full end to end test (data → app → compare)
Day 6 – Aug 17:
•	Styling pass for mobile & web
•	Integrate scraper with Firestore Admin SDK
•	Start internal testing on actual phones
Day 7 – Aug 18:
•	Web hosting setup (Firebase Hosting or Vercel)
•	Prepare Google Play Console account
•	Build Android APK (Expo EAS) for first Play Store test
Day 8 – Aug 19:
•	Submit early version to Play Store (review takes 3–5 days)
•	Add marketing screenshots for Play Store
•	Fix bugs found during testing
Day 9 – Aug 20:
•	Polish UI, finalize data population from scraper
•	Record demo video for KeNIC submission
•	Write short pitch deck showing .ke value

Day 1 Goals
🎯 By end of day, we have the project scaffolding, Firebase backend ready, and basic UI wireframes to guide development.
1. Project & Repo Setup
•	 Create a GitHub repo for the project (kenya-university-comparer).
•	 Initialize Expo React Native project:
bash
Copy code
npx create-expo-app kenya-university-comparer
cd kenya-university-comparer
npx expo start
•	 Add .gitignore (ignore node_modules, /.expo, .env).
•	 Commit initial code to GitHub.

2. Firebase Backend Setup
•	 Go to Firebase Console → create a project kenya-university-comparer.
•	 Enable:
o	Firestore (Native mode)
o	Firebase Hosting (for web app later)
o	Firebase Authentication (Email/Password for MVP, Google if time allows)
•	 Add Android, iOS, and Web apps in Firebase → get config.
•	 Install Firebase SDK in your RN project:
bash
Copy code
npm install firebase
•	 Create firebaseConfig.js and connect to Firestore.


3. Data Prep for MVP
•	 Create a Firestore collection: universities.
•	 Manually add 3–5 sample docs:
json
Copy code
{
  "name": "Kenyatta University",
  "domain": "ku.ac.ke",
  "location": "Nairobi",
  "programs": ["BCom", "BSc Computer Science", "BA Education"],
  "tuition": "140000-200000",
  "accreditation": true,
  "grad_rate": 82
}
•	 Keep this small for now — scraper will expand it later.

4. UI Wireframes
•	 Draw quick 3 screens on paper/whiteboard/Figma:
1.	Home/Search Screen (search bar + university list)
2.	Detail Screen (stats, programs, scholarships, reviews)
3.	Compare Screen (side-by-side layout)
•	 This will guide coding tomorrow.

5. Team Alignment
•	 Decide if web version will be Expo Web (fast, single codebase) or Next.js (more powerful, separate UI).
•	 Assign today’s tasks to team members.

