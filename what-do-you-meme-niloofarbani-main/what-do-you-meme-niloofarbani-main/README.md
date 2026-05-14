[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-24ddc0f5d75046c5622901739e7c5dd533143b0c8e959d652212380cedb1ea36.svg)](https://classroom.github.com/a/AVMm0VzU)
# Exam #N: "Meme Game"
## Student: s324965 Bani Niloofar 

# Meme Game Application

## Overview

This project is a Meme Game application built using React for the frontend and Node.js with Express for the backend. The game allows registered and anonymous users to participate in meme captioning rounds and view their game history and scores.

## Server-side

### HTTP APIs

1. **POST /api/auth/login**
   - **Description**: Logs in a user.
   - **Parameters**: { username, password }
   - **Response**: { user }

2. **POST /api/auth/logout**
   - **Description**: Logs out the current user.
   - **Response**: 200 OK

3. **POST /api/game/start**
   - **Description**: Starts a new game for a registered user.
   - **Response**: { gameId }

4. **POST /api/game/start-anonymous**
   - **Description**: Starts a new game for an anonymous user.
   - **Response**: { gameId }

5. **GET /api/game/:gameId/round**
   - **Description**: Gets the next round for the specified game.
   - **Response**: { round }

6. **POST /api/game/:gameId/round/:roundId/submit**
   - **Description**: Submits a caption for the current round.
   - **Parameters**: { captionId }
   - **Response**: { result }

7. **GET /api/game/history**
   - **Description**: Retrieves the game history for the logged-in user.
   - **Response**: { games }

8. **GET /api/game/:gameId/summary**
   - **Description**: Retrieves the summary of a specific game.
   - **Response**: { gameSummary }

### Database Tables

1. **users**
   - **Purpose**: Stores user credentials.
   - **Columns**: id, username, password

2. **memes**
   - **Purpose**: Stores meme URLs.
   - **Columns**: id, url

3. **captions**
   - **Purpose**: Stores caption texts.
   - **Columns**: id, text

4. **meme_captions**
   - **Purpose**: Links memes to captions and indicates the best match.
   - **Columns**: id, meme_id, caption_id, is_best_match

5. **games**
   - **Purpose**: Stores game sessions.
   - **Columns**: id, user_id, score, completed

6. **rounds**
   - **Purpose**: Stores rounds of games.
   - **Columns**: id, game_id, meme_id, selected_caption_id, score, start_time

## Client-side

### Routes

1. **/** (Home)
   - **Description**: Welcome page with a link to start the game.

2. **/login**
   - **Description**: Login page for registered users.

3. **/game**
   - **Description**: Game page where users can start and play the game.

4. **/profile**
   - **Description**: Profile page displaying the user's game history. (Accessible only to logged-in users)

### Main React Components

1. **App**
   - **Description**: Main component that sets up routes and provides the Redux store.

2. **Home**
   - **Description**: Displays a welcome message and a link to start the game.

3. **LoginPage**
   - **Description**: Displays the login form for users.

4. **GamePage**
   - **Description**: Manages the game state and renders the game component.

5. **ProfilePage**
   - **Description**: Displays the logged-in user's game history.

6. **Header**
   - **Description**: Navigation bar with links to Home, Game, Profile, and Login/Logout.

7. **Footer**
   - **Description**: Displays the footer text.

8. **PrivateRoute**
   - **Description**: Protects routes that should only be accessible to logged-in users.

9. **Game**
   - **Description**: Displays the current round of the game.

10. **Captions**
    - **Description**: Displays the captions for selection during a game round.

11. **GameActions**
    - **Description**: Displays game control buttons for navigating rounds and ending the game.

12. **GameSummary**
    - **Description**: Displays the summary of the game after completion.

13. **Meme**
    - **Description**: Displays the meme image for the current round.

14. **Login**
    - **Description**: Handles user login.

15. **Logout**
    - **Description**: Handles user logout.

16. **Profile**
    - **Description**: Displays the user's game history and total score.

## Overall

### Screenshots

#### During Game Round

![Game Round](./screenshots/game_round.png)
![Game Summary](./screenshots/game_summary.png)

### Registered Users

- **Username**: user1
- **Password**: password1

- **Username**: user2
- **Password**: password2
