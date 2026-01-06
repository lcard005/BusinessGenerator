# CLAUDE.md - IdeaForge Codebase Guide

## Project Overview

**IdeaForge** is an AI-powered business idea generator that synthesizes user skills and real-time market data into validated business opportunities. The application uses Google's Gemini AI with search capabilities to analyze market trends from sources like Reddit, Product Hunt, and TechCrunch.

**AI Studio Link**: https://ai.studio/apps/drive/1ESmufineVO2MCy1zbaev83bS42fC-U0-

### Core Functionality
- Multi-step onboarding form to collect user profile (skills, industry, capital, risk tolerance)
- AI-powered business idea generation using Gemini 3 Flash with Google Search integration
- Dashboard for saving and managing generated ideas
- Real-time market trend analysis and confidence scoring

---

## Technology Stack

### Frontend
- **React 19.2.3** - UI framework with hooks and functional components
- **TypeScript 5.8.2** - Type safety and better developer experience
- **Vite 6.2.0** - Build tool and dev server
- **TailwindCSS (via CDN)** - Utility-first CSS framework
- **Lucide React 0.562.0** - Icon library

### AI/Backend
- **@google/genai 1.34.0** - Google Gemini AI SDK
- **Gemini 3 Flash Preview** - AI model for business idea generation with search capabilities

### Build & Development
- **@vitejs/plugin-react** - React support for Vite
- **ESM modules** - Modern JavaScript module system
- **TypeScript module resolution**: `bundler` mode

---

## Codebase Structure

```
/home/user/BusinessGenerator/
├── components/               # React components
│   ├── Dashboard.tsx        # Saved ideas management dashboard
│   ├── Hero.tsx             # Landing page hero section
│   ├── IdeaCard.tsx         # Individual business idea display card
│   ├── Navbar.tsx           # Top navigation bar
│   └── OnboardingForm.tsx   # 4-step user profile collection form
├── services/
│   └── geminiService.ts     # Gemini AI integration and API calls
├── App.tsx                  # Main application component and state management
├── index.tsx                # React application entry point
├── index.html               # HTML entry with Tailwind CDN and importmap
├── types.ts                 # TypeScript type definitions
├── vite.config.ts           # Vite configuration with env variable setup
├── tsconfig.json            # TypeScript compiler configuration
├── package.json             # Dependencies and scripts
├── metadata.json            # AI Studio metadata
├── .gitignore               # Git ignore patterns
└── README.md                # Basic setup instructions
```

---

## Key Type Definitions

Located in `types.ts`:

### UserProfile
```typescript
interface UserProfile {
  skills: string[];              // User's technical/business skills
  industry: string;              // Primary industry focus
  experienceYears: number;       // Years of experience
  availableTime: number;         // Hours per week
  capital: number;               // Available startup capital
  riskTolerance: 'Conservative' | 'Moderate' | 'Aggressive';
  businessModels: string[];      // Preferred models (SaaS, Services, etc.)
  geographicFocus: 'Local' | 'National' | 'Global';
}
```

### GeneratedIdea
```typescript
interface GeneratedIdea {
  id: string;
  name: string;
  oneLiner: string;
  problemStatement: string;
  solutionOverview: string;
  targetCustomer: string;
  marketOpportunity: string;
  revenueModel: string;
  competitiveLandscape: string;
  mvpScope: string;
  actionPlan: string[];          // 30-day action plan steps
  whyItFits: string;             // Personalized fit explanation
  confidenceScore: number;       // AI confidence percentage
  createdAt: string;             // ISO timestamp
}
```

### AppState
```typescript
enum AppState {
  LANDING = 'LANDING',
  ONBOARDING = 'ONBOARDING',
  GENERATING = 'GENERATING',
  RESULTS = 'RESULTS',
  DASHBOARD = 'DASHBOARD'
}
```

---

## Architecture & State Management

### Application Flow
1. **LANDING** → Hero page with "Start" CTA
2. **ONBOARDING** → 4-step form collecting user profile
3. **GENERATING** → Loading state with animated progress indicators
4. **RESULTS** → Display 3 AI-generated business ideas
5. **DASHBOARD** → View and manage saved ideas

### State Management Pattern
- **Centralized state** in `App.tsx` using React hooks
- **useState** for local component state
- **useEffect** for side effects and persistence
- **localStorage** for persisting saved ideas (`ideaforge_saved` key)
- **Props drilling** for passing state and callbacks to child components

### Key State Variables (App.tsx)
```typescript
const [state, setState] = useState<AppState>(AppState.LANDING);
const [profile, setProfile] = useState<UserProfile | null>(null);
const [ideas, setIdeas] = useState<GeneratedIdea[]>([]);
const [savedIdeas, setSavedIdeas] = useState<GeneratedIdea[]>([]);
const [loading, setLoading] = useState(false);
```

---

## Component Architecture

### Component Patterns
- **Functional components** with TypeScript
- **Props interfaces** for type safety
- **React.FC** type annotation with explicit props
- **Hooks** for state and lifecycle management

### Component Responsibilities

#### App.tsx
- **Central orchestrator** - manages global state and routing
- **Persistence** - localStorage integration for saved ideas
- **API coordination** - calls geminiService for idea generation
- **State transitions** - controls AppState flow

#### OnboardingForm.tsx
- **Multi-step form** - 4-step wizard with progress bar
- **Form validation** - inline validation and required fields
- **Local state** - manages form data before submission
- **Skills management** - dynamic skill addition/removal

#### IdeaCard.tsx
- **Presentational component** - displays single business idea
- **Bookmark functionality** - save/unsave ideas
- **Confidence scoring** - visual display of AI confidence
- **Action plan display** - numbered list of next steps

#### Dashboard.tsx
- **Saved ideas management** - displays user's bookmarked ideas
- **CRUD operations** - view and remove saved ideas

#### Hero.tsx
- **Landing page** - initial entry point with branding
- **CTA** - starts onboarding flow

#### Navbar.tsx
- **Navigation** - home and dashboard links
- **Persistent header** - shown across all app states

---

## Styling Conventions

### TailwindCSS Approach
- **Utility-first** - inline utility classes
- **No custom CSS files** - all styling in JSX
- **Consistent design system**:
  - Primary accent: `#f7c030` (yellow/gold)
  - Background: `#ffffff` (white)
  - Text: `#000000` (black)
  - Neutral: `#f4f4f5`, `#e7e7e7` (light grays)

### Design Patterns
```typescript
// Rounded corners: 2rem-3rem for cards, 0.75rem-1rem for buttons
className="rounded-[2rem]"
className="rounded-xl"

// Consistent padding: 6-12 units for cards
className="p-8 md:p-12"

// Hover effects: translate-y + shadow
className="hover:shadow-xl hover:-translate-y-1 transition-all duration-300"

// Typography hierarchy
className="text-5xl font-bold"      // Headlines
className="text-4xl font-bold"      // Subheadlines
className="text-2xl font-bold"      // Card titles
className="text-xs font-bold uppercase tracking-widest"  // Labels
```

### Font
- **Hanken Grotesk** - loaded from Google Fonts in index.html
- Weights: 300, 400, 500, 600, 700, 800

---

## External Service Integration

### Gemini AI Service (services/geminiService.ts)

#### Configuration
```typescript
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
```

#### API Call Pattern
```typescript
const response = await ai.models.generateContent({
  model: "gemini-3-flash-preview",
  contents: prompt,
  config: {
    tools: [{ googleSearch: {} }],           // Enables web search
    responseMimeType: "application/json",    // Structured output
    responseSchema: { /* schema */ }         // Type-safe responses
  }
});
```

#### Key Features
- **Google Search integration** - accesses Reddit, Product Hunt, TechCrunch
- **Structured JSON output** - schema-validated responses
- **Type safety** - response conforms to GeneratedIdea interface
- **Error handling** - try/catch with fallback empty array

---

## Environment Variables

### Required Configuration
Create `.env.local` in project root:
```bash
GEMINI_API_KEY=your_api_key_here
```

### Vite Configuration (vite.config.ts)
```typescript
define: {
  'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
  'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
}
```

**Note**: Both `API_KEY` and `GEMINI_API_KEY` are exposed for compatibility.

---

## Development Workflows

### Initial Setup
```bash
# Install dependencies
npm install

# Set up environment
# Create .env.local and add GEMINI_API_KEY

# Start development server
npm run dev
```

### Available Scripts
```json
{
  "dev": "vite",           // Start dev server on port 3000
  "build": "vite build",   // Production build
  "preview": "vite preview" // Preview production build
}
```

### Dev Server Configuration
- **Port**: 3000
- **Host**: 0.0.0.0 (accessible on network)
- **Hot reload**: Enabled via Vite

---

## TypeScript Configuration

### Key Settings
```json
{
  "target": "ES2022",
  "module": "ESNext",
  "moduleResolution": "bundler",
  "jsx": "react-jsx",
  "allowImportingTsExtensions": true,
  "noEmit": true
}
```

### Path Aliases
```json
{
  "paths": {
    "@/*": ["./*"]  // Import any file with @/ prefix
  }
}
```

**Usage example**: `import { UserProfile } from '@/types'`

---

## Git Conventions

### Ignored Files (.gitignore)
- `node_modules/`
- `dist/` and `dist-ssr/`
- `*.local` (environment files)
- `.DS_Store` and editor configs

### Branch Strategy
- Working branch: `claude/claude-md-mk2v0it4j2cxsa99-HXM3K`
- Main branch: (to be determined)

### Recent Commits
```
d0c1bb4 feat: Initialize IdeaForge project structure
2abb9b4 Initial commit
```

---

## AI Assistant Guidelines

### When Making Changes

#### 1. Read Before Edit
- **Always read files before editing** to understand context
- Check component dependencies and prop interfaces
- Review related components that might be affected

#### 2. Type Safety
- **Maintain strict TypeScript types** defined in types.ts
- Don't use `any` - define proper interfaces
- Ensure components have proper props interfaces
- Validate Gemini response schemas match TypeScript types

#### 3. State Management
- **Centralize state in App.tsx** - don't create parallel state management
- Use props drilling for simple cases
- Ensure localStorage sync for savedIdeas
- Test state transitions between AppState values

#### 4. Component Development
- **Follow functional component pattern** with React.FC
- Use hooks appropriately (useState, useEffect, useCallback)
- Keep components focused on single responsibility
- Extract reusable logic into custom hooks if needed

#### 5. Styling
- **Maintain design system consistency**:
  - Use existing color palette (`#f7c030`, `#000000`, `#f4f4f5`)
  - Follow spacing patterns (p-6, p-8, p-12)
  - Use consistent border radius (rounded-xl, rounded-[2rem])
  - Apply hover effects with transitions
- Don't introduce custom CSS files
- Keep TailwindCSS utility classes inline

#### 6. API Integration
- **Respect Gemini API patterns** in geminiService.ts
- Maintain structured output with responseSchema
- Keep Google Search tool enabled for market research
- Handle errors gracefully with user-friendly messages

#### 7. Testing Changes
- **Test the full user flow**: Landing → Onboarding → Generation → Results → Dashboard
- Verify localStorage persistence works
- Check responsive design (mobile, tablet, desktop)
- Ensure loading states display correctly
- Test error scenarios (API failures, network issues)

### Common Modifications

#### Adding a New Component
```typescript
// 1. Create component file in components/
import React from 'react';

interface NewComponentProps {
  // Define props
}

export const NewComponent: React.FC<NewComponentProps> = ({ prop1 }) => {
  return (
    <div className="component-container">
      {/* JSX */}
    </div>
  );
};

// 2. Import in App.tsx
import { NewComponent } from './components/NewComponent';

// 3. Add to render logic
{state === AppState.NEW_STATE && <NewComponent />}
```

#### Adding a New Field to UserProfile
```typescript
// 1. Update types.ts
export interface UserProfile {
  // ... existing fields
  newField: string;
}

// 2. Update OnboardingForm.tsx default state
const [profile, setProfile] = useState<UserProfile>({
  // ... existing fields
  newField: ''
});

// 3. Add form input in appropriate step
<input
  value={profile.newField}
  onChange={(e) => setProfile({...profile, newField: e.target.value})}
/>

// 4. Update geminiService.ts prompt
const prompt = `
  ...
  - New Field: ${profile.newField}
  ...
`;
```

#### Modifying AI Response Structure
```typescript
// 1. Update types.ts GeneratedIdea interface
export interface GeneratedIdea {
  // ... existing fields
  newField: string;
}

// 2. Update geminiService.ts responseSchema
responseSchema: {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      // ... existing properties
      newField: { type: Type.STRING }
    },
    required: [/* ... */, "newField"]
  }
}

// 3. Update IdeaCard.tsx to display new field
<div>
  <h4>New Field Label</h4>
  <p>{idea.newField}</p>
</div>
```

### Common Pitfalls to Avoid

1. **Don't break type safety** - all components must type-check
2. **Don't bypass AppState** - all navigation should go through setState
3. **Don't lose localStorage sync** - always test saved ideas persistence
4. **Don't modify index.html importmap** without testing - ESM dependencies are fragile
5. **Don't forget mobile responsiveness** - test with `md:` and `lg:` breakpoints
6. **Don't skip error handling** - especially for Gemini API calls
7. **Don't modify vite.config.ts env variables** without updating .env.local docs

### Debugging Tips

#### Gemini API Issues
```typescript
// Check in geminiService.ts
try {
  const ideas: GeneratedIdea[] = JSON.parse(response.text || "[]");
  console.log("Parsed ideas:", ideas); // Add logging
  return ideas.map(idea => ({
    ...idea,
    createdAt: new Date().toISOString()
  }));
} catch (error) {
  console.error("Failed to parse Gemini response:", error);
  console.error("Raw response:", response.text); // Debug raw response
  return [];
}
```

#### State Issues
```typescript
// Add in App.tsx
useEffect(() => {
  console.log("Current state:", state);
  console.log("Current profile:", profile);
  console.log("Current ideas:", ideas);
  console.log("Saved ideas:", savedIdeas);
}, [state, profile, ideas, savedIdeas]);
```

#### LocalStorage Issues
```javascript
// Check in browser console
localStorage.getItem('ideaforge_saved')
JSON.parse(localStorage.getItem('ideaforge_saved'))
```

---

## Security Considerations

### API Key Handling
- **Never commit** `.env.local` to git
- API key is exposed in client-side bundle via Vite define
- **Not suitable for production** - consider backend proxy for production use

### Input Validation
- User inputs from onboarding form are passed to AI prompt
- No SQL injection risk (no database)
- Consider sanitizing user inputs if adding direct display features

### Dependencies
- Regular updates recommended
- Run `npm audit` periodically
- Keep Gemini SDK updated for security patches

---

## Performance Considerations

### Bundle Size
- TailwindCSS loaded via CDN (not bundled)
- React/dependencies loaded via ESM CDN in index.html
- Minimal bundle size, fast initial load

### Optimization Opportunities
- Consider lazy loading Dashboard component
- Implement React.memo for IdeaCard if rendering many ideas
- Add loading skeletons instead of generic loading spinner
- Cache Gemini responses for identical profiles (with expiry)

### Gemini API
- Flash model selected for speed vs Gemini Pro
- 3 ideas generated per request (balance quality/cost)
- Google Search adds latency but improves quality

---

## Future Enhancement Ideas

### Potential Features
1. **Export functionality** - PDF/CSV export of business ideas
2. **Idea refinement** - Regenerate specific sections
3. **Collaboration** - Share ideas with team members
4. **Market validation** - Real-time market size estimation
5. **Comparison view** - Side-by-side idea comparison
6. **Progress tracking** - Track implementation of action plans
7. **Templates** - Industry-specific onboarding templates
8. **Analytics** - Track which ideas get saved most

### Technical Improvements
1. **Backend API** - Move Gemini calls to server-side
2. **Authentication** - User accounts and cloud sync
3. **Database** - Persistent storage (Supabase, Firebase)
4. **Testing** - Unit tests with Vitest, E2E with Playwright
5. **CI/CD** - Automated testing and deployment
6. **Error boundaries** - Better error handling with React error boundaries
7. **Analytics** - Track user behavior with privacy-friendly analytics
8. **A/B testing** - Experiment with different prompts and UI patterns

---

## Questions & Issues

### Getting Help
- **GitHub Issues**: https://github.com/user/BusinessGenerator/issues
- **AI Studio Support**: Check AI Studio documentation
- **Gemini API Docs**: https://ai.google.dev/

### Known Limitations
1. API key must be manually configured in .env.local
2. No user authentication or multi-user support
3. Ideas stored only in browser localStorage (not synced)
4. Gemini API rate limits may apply
5. Limited to 3 ideas per generation

---

## Changelog

### v0.0.0 (Initial Release)
- ✅ Multi-step onboarding form
- ✅ Gemini AI integration with Google Search
- ✅ Business idea generation with 12-field structure
- ✅ Confidence scoring
- ✅ Save/unsave ideas functionality
- ✅ Dashboard for saved ideas management
- ✅ LocalStorage persistence
- ✅ Responsive design with Tailwind
- ✅ Loading states and error handling

---

**Last Updated**: 2026-01-06
**Maintained By**: AI Assistant
**Project Status**: Active Development
