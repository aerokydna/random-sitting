# Random Sitting App Blueprint

## Overview

A simple, modern web application for randomly assigning seats. Users can input a list of names, define the seating grid dimensions (rows and columns), and generate a random seat assignment, which is then displayed visually. The application supports Korean as its default language and is designed to be fully responsive across various devices.

## Design and Features

### Style and Design
- **Layout**: The application will use a responsive flexbox or CSS Grid layout to ensure it works well on both desktop and mobile devices. Media queries will be used to adjust the layout for smaller screens, ensuring readability and usability.
- **Color Palette**: A clean and modern color scheme will be used.
  - Background: A light, neutral color.
  - Seats: Cards with a subtle box-shadow to appear "lifted".
  - Text: Clear, legible font.
- **Typography**: Modern sans-serif fonts will be used for readability.
- **Interactivity**: Buttons and input fields will have clear focus states and smooth transitions.

### Features
- **Mobile-Friendly Name Input**: Instead of a comma-separated list, users can add names one by one using an input field and an 'Add' button. Added names appear in a list, and each name can be individually removed. This provides a much better user experience on mobile devices.
- **Table Type Selection**: A dropdown menu for users to select from a list of pre-defined table layouts (e.g., '4-person rectangular', '5-person round').
- **Random Assignment**: A "Assign Seats" button that triggers the shuffling and assignment logic based on the list of names.
- **Visual Display**: A dynamically generated layout of "seat" elements, arranged in either a grid or a circle depending on the selected table type. Unassigned seats will be visually distinct.
- **Automatic Grouping**: If the number of names entered exceeds the capacity of the selected table, the application will automatically create multiple table groups (e.g., two 4-person tables for 8 people).
- **Error Handling**: The application will provide feedback if the list of names is empty.

## Localization

- The application will provide full Korean language support for all user-facing texts, including titles, labels, placeholders, button texts, and alert messages.

## Current Plan

- Create the basic HTML structure for the user interface.
- Style the application using modern CSS, focusing on a clean and responsive layout.
- Implement the core JavaScript logic for name parsing, seat generation, and random assignment.
- Link the HTML, CSS, and JavaScript files.
- Localize all user-facing text to Korean.
- Implement a table selection feature, allowing users to choose from pre-defined layouts.
- Add support for both grid and circular seat rendering.
- Implement automatic multi-table grouping when the number of people exceeds a single table's capacity.
