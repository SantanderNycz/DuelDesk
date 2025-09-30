# DeskDuel Design Guidelines

## Design Approach
**Reference-Based Approach** drawing from Tinder's swipe mechanics, gaming UX patterns, and playful social platforms. Focus on creating an energetic, safe, and engaging experience that emphasizes fun competition over aggression.

## Core Design Principles
1. **Playful Safety**: Bright, friendly visuals that reinforce non-violent, humorous desk competition
2. **Energetic Clarity**: Bold visual feedback for all interactions while maintaining clear information hierarchy
3. **Competitive Fun**: Game-like elements that feel rewarding without being intimidating

## Color Palette

### Light Mode
- **Primary**: 280 65% 55% (vibrant purple - main brand color for buttons, accents)
- **Secondary**: 200 85% 50% (bright blue - for secondary actions, highlights)
- **Success/Victory**: 145 65% 45% (energetic green)
- **Warning/Challenge**: 35 90% 55% (bold orange, not aggressive)
- **Background**: 0 0% 98% (soft white)
- **Surface**: 0 0% 100% (pure white for cards)
- **Text Primary**: 240 20% 15% (deep charcoal)
- **Text Secondary**: 240 10% 45% (muted gray)

### Dark Mode
- **Primary**: 280 70% 60% (lighter purple for visibility)
- **Secondary**: 200 80% 55% (brighter blue)
- **Success/Victory**: 145 60% 50%
- **Warning/Challenge**: 35 85% 60%
- **Background**: 240 15% 8% (deep purple-tinted dark)
- **Surface**: 240 12% 12% (elevated dark cards)
- **Text Primary**: 0 0% 95% (off-white)
- **Text Secondary**: 240 5% 65%

## Typography
- **Primary Font**: 'Inter' or 'DM Sans' (clean, modern, excellent for UI)
- **Accent Font**: 'Fredoka' or 'Poppins' (playful for headings and battle results)
- **Headings**: Bold weights (700-800), larger sizes for impact
- **Body**: Regular (400) and Medium (500) weights
- **Labels/Stats**: Semibold (600) for emphasis

## Layout System
**Spacing Units**: Consistently use Tailwind units of **2, 4, 6, 8, 12, 16, 20** for padding, margins, and gaps. This creates rhythmic, predictable layouts.

## Component Library

### Profile Cards (Swipe Interface)
- Large card (max-w-md) with rounded-2xl borders and shadow-2xl
- Avatar section at top with gradient overlay showing user name
- Skill bars or radar chart visualization below
- Bio text with playful tone
- Bottom action buttons (swipe left/right) with clear icons

### Navigation
- Bottom tab bar for mobile (Home/Swipe, Matches, Chat, Leaderboard, Profile)
- Floating action buttons for key actions
- Minimal top bar with logo and notifications icon

### Match/Duel Components
- **Match Notification**: Modal with celebratory animation, both avatars, "It's a Duel!" message
- **Duel Simulator**: Split-screen view showing both opponents, animated skill comparison, probability meter, dramatic "FIGHT" button
- **Results Card**: Winner highlighted, move-by-move breakdown, stats gained/lost, rematch option

### Chat Interface
- Message bubbles with rounded corners
- User avatar thumbnails next to messages
- Input field with emoji support
- Opponent's current stats visible in chat header

### Leaderboard
- Ranked list cards with position medals (gold/silver/bronze for top 3)
- User avatars, names, win counts, win rates
- Highlight current user's position
- Filter options (all-time, monthly, weekly)

### Skill Visualizations
- **Radar Chart**: Seven-point chart for all skills
- **Progress Bars**: Individual skill bars with labels and values
- **Stat Cards**: Icon + skill name + numerical value in grid layout

### Forms & Inputs
- Rounded input fields with focus states in primary color
- Date/time pickers for scheduling with calendar widget
- Toggle switches for settings (dark mode, notifications)

## Animations
**Use sparingly but impactfully**:
- Swipe gestures with card rotation and fade
- Match celebration with confetti or sparkle effects (brief)
- Duel simulation with skill bar animations
- Victory/defeat transitions
- Chat message pop-in animations
- Leaderboard rank changes with subtle highlights

## Images
- **Profile Avatars**: Generated via DiceBear API or similar, consistent illustrated style
- **Background Patterns**: Subtle desk-themed geometric patterns (optional, very light)
- **Icons**: Heroicons for UI elements, custom game-style icons for skills
- No large hero images needed - app is content-first, not marketing

## Safety & Moderation UI
- Clear report button on profiles and chat
- Toast notifications for moderation actions
- Friendly warning messages with playful tone
- Block/unmatch options easily accessible

## Unique Features
- **Skill Icons**: Custom icons for each skill (balance = scales, agility = lightning, etc.)
- **Battle Log**: Comic-book style panels showing duel progression
- **Achievement Badges**: Earned for milestones, displayed on profiles
- **Desk Customization**: Optional profile backgrounds showing desk setups

## Responsive Strategy
- Mobile-first design (primary use case)
- Tablet: Side-by-side layouts for matches and chat
- Desktop: Three-column layout (sidebar navigation, main content, activity feed)

## Accessibility
- High contrast ratios for text (WCAG AA minimum)
- Focus indicators on all interactive elements
- Screen reader labels for icon buttons
- Reduced motion option for animations