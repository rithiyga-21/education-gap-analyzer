# Education Gap Analyzer PWA

A comprehensive, personalized learning platform built with React, Firebase, and TensorFlow.js that helps students identify knowledge gaps, receive adaptive practice recommendations, and predict exam performance.

## 🌟 Features

### Core Functionality
- **Multi-Format Score Upload**: Manual entry, CSV import, and photo OCR capabilities
- **Gap Analysis Engine**: Calculates performance percentages with configurable thresholds
- **Adaptive Question Bank**: Difficulty adjusts based on user answers with 10 questions per weak topic
- **Study Schedule Generator**: Smart scheduling considering weak topics and exam dates
- **Predictive Analytics**: Machine learning models predicting exam scores with confidence intervals

### Visualizations
- Heat maps for topic/time analysis
- Spider/radar charts for subject strength distribution
- Line graphs with prediction overlays and trend lines
- Bar charts comparing subjects and performance areas
- Color-coded indicators (red/yellow/green for weak/average/strong)
- Trend analysis with improvement tracking

### Advanced Features
- Learning style detection (VARK model)
- Time-to-mastery estimator with milestone markers (25/50/75/100%)
- Parent/teacher dashboard with role-based access
- Smart study schedule with spaced repetition (SM-2 algorithm)
- PWA offline-first architecture with service workers & IndexedDB
- i18n support (English, Hindi, Tamil, Telugu)
- Gamification (streak tracking, achievement badges, confetti animations)
- Study group matching by weak areas and location
- Concept dependency mapping as DAG with lock/unlock prerequisites

## 📁 Project Structure

```
education-gap-analyzer/
├── src/
│   ├── components/
│   │   ├── ScoreUpload.jsx          # Multi-format score input
│   │   ├── GapAnalysisVisualization.jsx  # Visualizations
│   │   ├── AdaptiveQuestionBank.jsx # Practice questions
│   │   ├── StudyScheduleGenerator.jsx    # Schedule creation
│   │   └── PredictiveAnalytics.jsx  # Exam predictions
│   ├── config/
│   │   └── firebase.js              # Firebase init
│   ├── services/
│   │   └── firestoreService.js      # Firebase operations
│   ├── utils/
│   │   ├── gapAnalysis.js           # Gap analysis logic
│   │   └── csvParser.js             # CSV parsing
│   ├── models/
│   │   └── mlModel.js               # TensorFlow.js models
│   ├── i18n/
│   │   └── config.js                # i18next configuration
│   ├── db/                          # IndexedDB for offline
│   ├── App.js                       # Main app component
│   └── index.js                     # Entry point
├── public/
│   ├── index.html                   # PWA manifest
│   ├── service-worker.js            # Service worker
│   └── manifest.json                # PWA manifest
├── tailwind.config.js               # Tailwind CSS config
├── postcss.config.js                # PostCSS config
└── README.md                        # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Firebase project (free tier OK)

### Installation

1. **Navigate to project directory**
```bash
cd education-gap-analyzer
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure Firebase**
Copy `.env.example` to `.env` and add your Firebase credentials:
```bash
cp .env.example .env
```

Edit `.env` with your Firebase project details:
```env
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_storage_bucket
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
REACT_APP_FIREBASE_DATABASE_URL=your_database_url
```

4. **Start development server**
```bash
npm start
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Build for production**
```bash
npm run build
```

## 🔥 Firebase Setup

### Firestore Collections

```
users/
├── {userId}/
│   ├── profile (document)
│   │   ├── email
│   │   ├── languagePreference
│   │   ├── learningStyle
│   │   └── role (student/teacher/parent)
│   ├── settings (document)
│   ├── assessments/ (collection)
│   │   └── {assessmentId} (document)
│   │       ├── subject
│   │       ├── topics {topic: score}
│   │       └── date
│   └── achievements/ (collection)

questionBank/
├── {subject}/
│   └── {topic}/
│       └── {difficulty}/ 
│           └── questions (documents)

resources/
├── {resourceId}
│   ├── title
│   ├── url
│   ├── type (video/article/interactive)
│   ├── relevance
│   └── ratings

dependencies/
├── {subject}/prerequisites

studyGroups/
├── {groupId}
│   ├── members
│   ├── topics
│   └── location

predictions/
├── {userId}/
│   └── {predictionId}
│       ├── predictedScore
│       ├── confidence
│       └── date
```

### Security Rules

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
      
      match /{document=**} {
        allow read, write: if request.auth.uid == userId;
      }
    }
    
    match /questionBank/{document=**} {
      allow read: if request.auth != null;
      allow write: if request.auth.token.claims.role == 'teacher';
    }
    
    match /resources/{document=**} {
      allow read: if request.auth != null;
    }
  }
}
```

## 🧠 Data Science Functions

### Gap Analysis Algorithm
```javascript
calculateGapAnalysis(assessments, thresholds = { weak: 60, strong: 80 })
```
- Categorizes topics into weak (<60%), average (60-80%), strong (>80%)
- Calculates subject-wise average scores
- Generates trend analysis from historical data

### Predictive Models
- **Linear Regression**: Predicts exam scores based on practice trends
- **Learning Style Classification**: Detects VARK preference from interaction patterns
- **Confidence Intervals**: 70-95% confidence with bounds estimation

### ML Pipeline
```javascript
// Initialize TensorFlow.js
initializeTensorFlow()

// Train regression model
trainLinearRegressionModel(xData, yData)

// Get predictions with confidence
predictExamScore(model, [currentScore, practiceFreq, improvementRate, daysToExam])
```

## 📊 API Reference

### Score Management
```javascript
// Upload assessment
uploadAssessment(userId, assessmentData)
// assessmentData: { subject, topics: {topic: score}, date }

// Get all assessments
getAssessments(userId)

// Update assessment
updateAssessment(userId, assessmentId, updates)
```

### Gap Analysis
```javascript
// Calculate gaps
calculateGapAnalysis(assessments, thresholds)
// Returns: { subject: { weak, average, strong, avgScore } }

// Get color indicator
getColorIndicator(score) // returns 'text-red-600' | 'text-yellow-600' | 'text-green-600'

// Analyze trends
calculateTrendAnalysis(assessments)
// Returns: { topic: { trend, improvement, latestScore } }

// Generate recommendations
generateQuestionRecommendations(gapAnalysis, questionCount)
```

### Question Bank
```javascript
// Get questions
getQuestionBank(subject, topic, difficulty)

// Get resources
getResources(subject, topic)
```

## 🧪 Testing

### Unit Tests
```bash
npm test
```

### Test Coverage
```bash
npm test -- --coverage
```

### E2E Testing (with Cypress)
```bash
npm run test:e2e
```

### Accessibility Testing
```bash
npm run test:a11y
```

## 📦 Deployment

### Firebase Hosting
```bash
# Build
npm run build

# Deploy
firebase deploy
```

### Environment Variables
Create `.env.production`:
```env
REACT_APP_FIREBASE_API_KEY=production_key
# ... other Firebase config
```

### Performance Targets
- Lighthouse: 90+ score
- First Contentful Paint (FCP): <1.5s
- Largest Contentful Paint (LCP): <2.5s
- Cumulative Layout Shift (CLS): <0.1
- Time to Interactive (TTI): <3s

## 🌍 Localization

Supported languages:
- English (en)
- हिंदी (hi)
- தமிழ் (ta)
- తెలుగు (te)

Add new language in `src/i18n/config.js`:
```javascript
const resources = {
  newLang: {
    translation: { ... }
  }
}
```

## ♿ Accessibility

- ARIA labels on all interactive elements
- Keyboard navigation support (Tab, Enter, Arrow keys)
- Screen reader compatibility (tested with NVDA/JAWS)
- Color contrast: WCAG AA compliance
- Focus management and visual indicators

## 📱 PWA Features

- **Offline Support**: Service worker caches essential assets
- **IndexedDB**: Local assessment storage
- **Background Sync**: Sync assessments when back online
- **Install Prompt**: Add to home screen capability
- **Responsive Design**: Mobile-first approach

## 🎨 Customization

### Color Scheme
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#3B82F6',      // Blue
  success: '#10B981',      // Green
  warning: '#FBBF24',      // Yellow
  danger: '#EF4444'        // Red
}
```

### Thresholds
Modify in components:
```javascript
const thresholds = { weak: 60, strong: 80 };
```

## 🐛 Troubleshooting

### Firebase Connection Issues
1. Check `.env` configuration
2. Verify Firebase project settings
3. Check browser console for errors

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Service Worker Issues
1. Clear browser cache
2. Unregister old service workers in DevTools
3. Hard refresh (Ctrl+Shift+R)

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Firebase Docs](https://firebase.google.com/docs)
- [TensorFlow.js Guide](https://js.tensorflow.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Recharts Examples](https://recharts.org)

## 📄 License

MIT License - feel free to use, modify, and distribute

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/YourFeature`
3. Commit changes: `git commit -m 'Add YourFeature'`
4. Push branch: `git push origin feature/YourFeature`
5. Open pull request

## 📞 Support

For issues, questions, or feature requests:
- Open an issue on GitHub
- Contact the development team
- Check existing documentation

## 🗺️ Roadmap

- [x] Core gap analysis engine
- [x] Multi-format score upload
- [x] Visualizations (charts, graphs)
- [x] Predictive analytics
- [x] Study schedule generator
- [ ] Advanced video integration (YouTube/Khan Academy)
- [ ] Collaborative filtering
- [ ] Parent notification system
- [ ] Mobile-native app
- [ ] Real-time study groups
- [ ] AI chat tutor
- [ ] Certificate generation
- [ ] Blockchain credentials

---

**Made with ❤️ to help students achieve their academic goals**
