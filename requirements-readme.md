# Face Recognition Photo Sharing App

This Django application allows users to register with profile pictures, upload group photos, and automatically see photos they appear in through face recognition technology.

## Features

- User registration with email, full name, and profile picture
- Face recognition to match users with group photos
- Personal galleries showing only photos where a user appears
- Admin dashboard for system monitoring
- RESTful API for frontend integration

## Requirements

- Python 3.8+
- Face recognition libraries (dlib, face_recognition)
- Django 4.2+
- Django REST Framework
- Pillow for image processing
- OpenCV for advanced image processing

## Installation

1. Clone the repository
2. Create a virtual environment:
   ```
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```
   pip install -r requirements.txt
   ```
4. Run migrations:
   ```
   python manage.py makemigrations
   python manage.py migrate
   ```
5. Create a superuser:
   ```
   python manage.py createsuperuser
   ```
6. Run the development server:
   ```
   python manage.py runserver
   ```

## API Endpoints

### Users

- `POST /api/users/register/` - Register a new user
- `POST /api/users/login/` - User login
- `POST /api/users/logout/` - User logout
- `GET/PUT /api/users/profile/` - Get or update user profile

### Images

- `GET/POST /api/images/group/` - List or upload group images
- `GET /api/images/gallery/` - View personal gallery images
- `GET /api/images/gallery/count/` - Get count of images in personal gallery

### Recognition

- `GET /api/recognition/matches/` - List face matches
- `GET /api/recognition/matches/stats/` - Get face matching statistics

## Frontend Integration

The API is designed to be consumed by any frontend technology. Set up CORS in the Django settings to allow requests from your frontend application.

## License

This project is licensed under the MIT License - see the LICENSE file for details.