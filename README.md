# PDF Annotator Full-Stack Application

A full-stack web application that allows users to upload PDF files, highlight text within the document, and persist these highlights for later viewing. Each PDF and its highlights are uniquely tracked using UUIDs, and the application supports user authentication.

## Features

### User Authentication
- Register and login using email and password
- JWT-based authentication for secure session handling

### PDF Upload & Viewer
- Upload PDF files from the local system
- Display uploaded PDFs in-browser with pagination and zoom support
- Each uploaded PDF is assigned a unique UUID
- Metadata such as filename, user ID, and UUID is stored in MongoDB

### Text Highlighting
- Select and highlight text on any page of a PDF
- Highlights store metadata including:
  - PDF UUID
  - Page number
  - Selected text
  - Text position or bounding box
  - Timestamp (optional)
- Highlights are persisted in MongoDB and associated with the user's account

### Dashboard / My Library
- List of previously uploaded PDFs for logged-in users
- Open, rename, or delete PDFs
- Access previously saved highlights automatically when a PDF is reopened

## Tech Stack

**Frontend:**
- React.js
- React Router
- PDF.js for PDF rendering
- Axios for API calls

**Backend:**
- Node.js & Express.js
- MongoDB with Mongoose
- JWT for authentication
- Multer for file uploads
- UUID for unique PDF and highlight tracking

## API Endpoints

### Authentication
- `POST /auth/signup` - Register a new user
- `POST /auth/login` - Login user and return JWT
- `GET /auth/verify` - Verify JWT token

### PDF Management
- `POST /pdf/upload` - Upload a PDF and store it on the server
- `GET /pdf/list` - Fetch all uploaded PDFs for the logged-in user
- `GET /pdf/:uuid` - Get PDF metadata
- `PUT /pdf/:uuid` - Rename PDF
- `DELETE /pdf/:uuid` - Delete PDF

### Highlights
- `POST /highlight` - Create a new highlight
- `GET /highlight/:pdfUuid` - Retrieve highlights for a specific PDF
- `PUT /highlight/:id` - Update highlight
- `DELETE /highlight/:id` - Delete highlight

## Installation

### Backend
```bash
cd backend
npm install