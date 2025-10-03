# Post Management System

A React-based web application for managing blog posts or articles. This application allows users to create, read, update, and delete posts with features like search, filtering, and pagination. Data is persisted locally using the browser's local storage.

## Features

- **Post Management**: Create, view, edit, and delete posts
- **Search and Filter**: Search posts by title, author, or content; filter by tags
- **Pagination**: Navigate through posts with pagination controls
- **Responsive Design**: Built with Bootstrap for mobile-friendly UI
- **Local Storage**: Persists data in the browser's local storage
- **Form Validation**: Client-side validation for post creation and editing
- **Seed Data**: Comes with 10 sample posts for demonstration

## Tech Stack

- **Frontend**: React 19
- **Routing**: React Router DOM
- **Styling**: Bootstrap 5
- **State Management**: React Hooks (useState, useEffect)
- **Persistence**: Browser Local Storage
- **Utilities**: UUID for unique IDs, Custom hooks and validators
- **Build Tool**: Create React App

## Installation

1. Clone the repository or navigate to the project directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Start the development server:
   ```
   npm start
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

- **Home/List Posts**: View all posts with search, filter, and pagination.
- **Create Post**: Add a new post with title, author, content, and tags.
- **View Post**: Click on a post card to view full details.
- **Edit Post**: Modify existing posts.
- **Delete Post**: Remove posts with confirmation.

## Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Navigation header
│   ├── PostCard.jsx        # Post preview card
│   ├── PostForm.jsx        # Form for creating/editing posts
│   └── Pagination.jsx      # Pagination component
├── pages/
│   ├── PostList.jsx        # List of posts with search/filter
│   ├── PostCreate.jsx      # Create new post page
│   ├── PostEdit.jsx        # Edit existing post page
│   └── PostView.jsx        # View post details page
├── hooks/
│   └── useLocalStorage.js  # Custom hook for local storage
├── utils/
│   └── validators.js       # Form validation utilities
├── App.js                  # Main app component with state
├── routes.jsx              # React Router configuration
└── index.css               # Global styles
```

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### `npm test`

Launches the test runner in interactive watch mode.

### `npm run build`

Builds the app for production to the `build` folder.

### `npm run eject`

**Note: This is a one-way operation.**

Ejects from Create React App for advanced configuration.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests
5. Submit a pull request

## License

This project is licensed under the MIT License.
