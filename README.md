# Recruitment Management API

A RESTful API for a recruitment management system developed with **Node.js**, **Express**, and **PostgreSQL**.

This project was created as part of a Server-Side Programming course, with the goal of practicing backend development, REST API design, and relational database integration.

---

## Features

- Complete CRUD operations for Companies.
- Complete CRUD operations for Candidates. *(Coming soon)*
- PostgreSQL relational database integration.
- RESTful architecture.
- JSON request and response handling.
- Error handling with appropriate HTTP status codes.

---

## Technologies

- Node.js
- Express.js
- JavaScript (ES6+)
- PostgreSQL
- pg (node-postgres)
- dotenv
- Nodemon

---

##  Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/recruitment-management-api.git
```

### 2. Navigate to the project folder

```bash
cd recruitment-management-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and add:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=recrutamento_db
```

### 5. Run the server

```bash
npm run dev
```

The API will be available at:

```text
http://localhost:3000
```

---

##  API Endpoints

### Companies

| Method | Endpoint | Description |
|----------|-----------------|--------------------------|
| GET | `/empresas` | Get all companies |
| GET | `/empresas/:id` | Get company by ID |
| POST | `/empresas` | Create a new company |
| PUT | `/empresas/:id` | Update a company |
| DELETE | `/empresas/:id` | Delete a company |

### Candidates

| Method | Endpoint | Description |
|----------|-------------------|----------------------------|
| GET | `/candidatos` | Get all candidates |
| GET | `/candidatos/:id` | Get candidate by ID |
| POST | `/candidatos` | Create a new candidate |
| PUT | `/candidatos/:id` | Update a candidate |
| DELETE | `/candidatos/:id` | Delete a candidate |

> **Note:** Candidate endpoints are currently under development.

---

##  Database

This project uses a PostgreSQL relational database.

Current main entities:
- Companies
- Candidates

The API communicates with the database using the `pg` package and connection pooling.

---

##  Learning Goals

This project was developed to practice:
- REST API development.
- CRUD operations.
- SQL queries (`SELECT`, `INSERT`, `UPDATE`, `DELETE`).
- Express.js routing.
- PostgreSQL integration.
- Backend project organization.

---

## Authors

Developed by:

- Gabriel Scatolino
- *(Add the names of your teammates here.)*

---

## License

This project was developed for educational purposes.