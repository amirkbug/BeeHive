# BeeHive Backend

Django REST Framework backend for the BeeHive analytics application.

## Tech Stack

- Python
- Django
- Django REST Framework
- SQLite (Development)
- PostgreSQL (Production)

## Requirements

- Python 3.10+
- pip
- Git

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd backend
```

### 2. Create a virtual environment

**Windows:**

```bash
python -m venv .venv
.venv\Scripts\activate
```

**Linux / macOS:**

```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure environment variables

Create a `.env` file in the project root and configure the required environment variables.

### 5. Apply migrations

```bash
python manage.py migrate
```

### 6. Run the development server

```bash
python manage.py runserver
```

The development server will be available at:

http://127.0.0.1:8000/

## Development

To create new migrations:

```bash
python manage.py makemigrations
```

To apply migrations:

```bash
python manage.py migrate
```

To run tests:

```bash
python manage.py test
```
