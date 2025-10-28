# Riddle Esports Landing Page - Customization Guide

## Overview
This landing page has been created as the official historical record of Riddle Esports. It features a documentary-style design with clear sections for documenting your journey, achievements, and legacy.

## How to Customize Content

The page is built with placeholder content that you can easily replace with your actual history and achievements. All placeholders are marked with `[Placeholder: ...]` or `[...]` format.

### Section-by-Section Guide

#### 1. Hero Section & Founder's Statement
**Location:** Top of the page
**What to customize:**
- The founder's message is already written in a professional tone
- You can modify the text in the bordered box to include more specific personal statements
- Consider adding specific motivations or important context

#### 2. Origin Story Section
**Location:** "The Beginning" section
**Subsections to fill in:**

**The Vision**
- What problem were you solving?
- What gap in the esports landscape did you identify?
- What made you decide to create Riddle Esports?

**Foundation**
- When was Riddle Esports officially established?
- What were the first steps taken?
- What resources did you start with?
- Who were the first people to believe in the vision?

**Early Challenges**
- What obstacles did you face in the early days?
- How did you overcome them?
- What lessons were learned?

**First Breakthrough**
- What was the first major milestone?
- When did you know Riddle Esports was here to stay?

#### 3. Timeline Section
**Location:** "Timeline of Achievement" section
**What to customize:**

Each timeline event has:
- **Date field:** Replace `[Year/Month]` with actual dates
- **Event title:** Replace with specific event names
- **Description:** Add details about what happened and why it mattered

**Suggested timeline events to include:**
- Official founding date
- First team formation
- First tournament participation
- First major win
- Sponsorship acquisitions
- Team expansions
- Major competitive achievements
- Current state

**How to add more events:**
Copy this template and add it to the timeline:

```jsx
<div className="relative pl-8 md:pl-20">
  <div className="absolute left-0 md:left-8 -translate-x-1/2 w-4 h-4 rounded-full bg-zinc-900 dark:bg-zinc-50 border-4 border-zinc-50 dark:border-zinc-900"></div>
  <div className="bg-white dark:bg-black p-6 rounded-lg border border-zinc-200 dark:border-zinc-800">
    <div className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 mb-2">
      [Your Date]
    </div>
    <h3 className="text-xl font-bold mb-2 text-zinc-900 dark:text-zinc-50">
      [Your Event Title]
    </h3>
    <p className="text-zinc-700 dark:text-zinc-300">
      [Your event description]
    </p>
  </div>
</div>
```

#### 4. Achievements Section
**Location:** "Major Achievements" section
**What to customize:**

Each achievement card has:
- **Number field:** `[#]` - Replace with a statistic (e.g., "15" tournaments, "3" championships)
- **Title:** Replace `[Achievement Title]` with the achievement name
- **Description:** Explain what was achieved

**Examples of achievements to highlight:**
- Tournament victories (with count)
- Championship titles
- Team count or roster size
- Games competed in
- Sponsorships secured
- Community size/followers
- Awards or recognition received

**To add more achievement cards:**
Copy this template:

```jsx
<div className="border border-zinc-200 dark:border-zinc-800 rounded-lg p-6 bg-zinc-50 dark:bg-zinc-900">
  <div className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">
    [#]
  </div>
  <h3 className="text-lg font-semibold mb-2 text-zinc-900 dark:text-zinc-50">
    [Achievement Title]
  </h3>
  <p className="text-zinc-600 dark:text-zinc-400">
    [Description]
  </p>
</div>
```

#### 5. Team History Section
**Location:** "Team Evolution" section
**What to customize:**

Each team era card includes:
- **Game/Division Name:** Replace with the actual game or division
- **Year Range:** Add the time period this team was active
- **Peak Achievement:** Highest rank or title achieved
- **Key Players:** List important players and their roles
- **Notable Results:** List tournament results, league placements, etc.

**To add more team eras:**
Copy the team card template from the existing ones in the code.

#### 6. Footer
**Location:** Bottom of the page
**What to customize:**
- Replace `[contact information]` with your actual contact email or method
- The year automatically displays the current year via `{new Date().getFullYear()}`

## Design Notes

### Color Scheme
The page uses a professional neutral palette:
- Light mode: White backgrounds with zinc accents
- Dark mode: Black backgrounds with zinc accents
- Both modes feature strong contrast for readability

### Typography
- Headlines use bold, large fonts for impact
- Body text is readable and well-spaced
- Documentary-style presentation emphasizes content over decoration

### Responsive Design
The page is fully responsive:
- Mobile-first approach
- Layouts adapt from single column (mobile) to multi-column (desktop)
- All sections are readable on any device

## Quick Start

1. **View the page:** Open http://localhost:3000 in your browser
2. **Edit content:** Open `app/page.tsx` in your code editor
3. **Find placeholders:** Search for `[Placeholder` or `[` to find content to replace
4. **Save changes:** The page will automatically reload with your updates

## Important Notes

### Purpose of This Page
Remember, this page serves to:
- Document the true history of Riddle Esports
- Establish a clear record of your work and achievements
- Prevent others from taking credit for your accomplishments
- Preserve the legacy you've built

### Content Tips
- Be specific with dates and achievements
- Include verifiable information where possible
- Document everything chronologically
- Don't be modest - this is your record of accomplishment
- Include context that shows your leadership and vision

### Deployment
When you're ready to publish:
1. Run `npm run build` to create a production build
2. Deploy to your hosting platform (Vercel, Netlify, etc.)
3. Point your Riddle.no domain to the deployed site

## Need Help?

The page is built with:
- **Next.js 16** - React framework
- **Tailwind CSS 4** - Styling
- **TypeScript** - Type safety

All code is in `app/page.tsx` and can be edited directly. The design system uses Tailwind utility classes for easy customization.
