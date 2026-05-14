// imports
import express from 'express';
import session from 'express-session';
import cors from 'cors';
import passport from 'passport';
import authRouter from './routers/authRouter.mjs';
import gameRouter from './routers/gameRouter.mjs';
import { errorHandler } from './errors/errorHandler.mjs';
import dbPromise from './db/db.mjs';
import './db/setupDatabase.mjs';

// init express
const app = express();
const port = 3001;

// Middleware setup
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(session({ secret: 'secret', resave: false, saveUninitialized: true }));
app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use('/api/auth', authRouter);
app.use('/api/game', gameRouter); 

// Error handling middleware
app.use(errorHandler);

// activate the server
const startServer = async () => {
  try {
    const db = await dbPromise;
    console.log('Database connected');
    
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.error('Failed to connect to the database', error);
    process.exit(1);
  }
};
startServer();
