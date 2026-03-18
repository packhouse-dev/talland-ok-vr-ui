# **App Name**: SurgiCheck VR

## Core Features:

- Main Menu & Difficulty Selection: Provide a central menu for users to select one of three difficulty levels (Easy, Medium, Expert) to begin their training simulation.
- Item Grabbing Simulation: Implement an interactive element (button click or list item selection) that simulates the physical act of grabbing a surgical item within the VR environment.
- Level 1: Single Item View: Display one surgical item at a time with a placeholder image, its full name, and 'Collect and place in basket to proceed.' instructions. A prominent 'Simulate Grab' button triggers progression.
- Level 2: Dynamic Capped Checklist: Show a progress header '[X] / 11 PRODUCTS GATHERED' and a dynamically updated checklist of up to 5 uncollected items. Collecting an item updates the count, shows a checkmark, fades out, and loads the next item.
- Level 3: Implicit List & Manual Input: Present a minimalist UI with a large question mark icon and 'Collect necessary products...' instructions. Features an empty 'My List (Populates on Success)' container and a developer button to simulate external VR item collection.
- Surgical Item Checklist Management: Maintain and track the complete list of 11 specific surgical items and their collected status throughout the training session.
- Smooth UI Animations: Ensure fluid and smooth CSS-driven transitions and animations for all state changes, list updates, item entries/exits, and success feedback.

## Style Guidelines:

- Primary interactive color: A professional and clean mid-tone blue (#2275BA) for buttons and active elements, conveying a medical and sterile feel.
- Background color: A very light, subtly cool grey-blue (#F4F6F8) serving as the main panel's internal background, complementing the sterile aesthetic.
- Accent color: A vibrant yet analogous blue-cyan (#1AC3DE) for highlights, alerts, and other distinct UI elements that require emphasis, without compromising the overall medical theme.
- Font: 'Inter' (sans-serif) for all text elements. Its modern, objective, and neutral aesthetic is perfectly suited for a clear and professional medical interface.
- Use a consistent set of clean, minimalist line-based icons for clarity and immediate recognition, especially for actions like 'grab' and 'checkmark'.
- The main panel features a translucent 'glassmorphism' background effect, allowing partial visibility of the VR environment behind it, ensuring it blends seamlessly into the VR experience without obstructing it entirely. Fixed position with structured grid/flexbox for internal components.
- All UI interactions and state changes will incorporate subtle, smooth CSS animations. This includes fades for item collection, slide-ins for new list items, and reactive feedback for button presses, enhancing user experience without distraction.