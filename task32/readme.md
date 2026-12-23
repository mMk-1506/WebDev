# Task: Identifying APIs for To-Do List App with Express.js

A complete API planning and design specification for a **To-Do List** application using **Express.js** and **RESTful** conventions. All endpoint definitions, request/response payloads, identifier generation logic, design rationale, and implementation risks are documented directly in this repository file so no external links are required.

---

## Table of Contents
1. [RESTful Design Principles](#restful-design-principles)
2. [Planned API Endpoints & Specifications](#planned-api-endpoints--specifications)
   - [1. Create a Task (`POST /api/tasks`)](#1-create-a-task-post-apitasks)
   - [2. Get All Tasks (`GET /api/tasks`)](#2-get-all-tasks-get-apitasks)
   - [3. Get Single Task by ID (`GET /api/tasks/:id`)](#3-get-single-task-by-id-get-apitasksid)
   - [4. Update a Task (`PUT /api/tasks/:id` & `PATCH /api/tasks/:id`)](#4-update-a-task-put-apitasksid--patch-apitasksid)
   - [5. Delete a Task (`DELETE /api/tasks/:id`)](#5-delete-a-task-delete-apitasksid)
3. [Request Body Structures & Validation Rules](#request-body-structures--validation-rules)
4. [Unique Identifier Generation Logic](#unique-identifier-generation-logic)
5. [CRUD Operations Overview](#crud-operations-overview)
6. [Reasoning Behind Each Identified API](#reasoning-behind-each-identified-api)
7. [Potential Implementation Challenges](#potential-implementation-challenges)
8. [Submission Packaging Notes](#submission-packaging-notes)

---

## RESTful Design Principles

- **Noun-Based Resource URIs:** The collection is represented as a plural noun (`/api/tasks`), and individual records are addressed by identifier (`/api/tasks/:id`) rather than verb-based RPC routes.
- **HTTP Method Semantics:** Standard verbs map directly to state transitions: `POST` (create), `GET` (read), `PUT` (full replacement), `PATCH` (partial update), and `DELETE` (removal).
- **Statelessness:** Each request is self-contained with its own parameters, query strings, and JSON body; the server does not rely on client-coupled session state between calls.
- **Consistent JSON Payloads & Status Codes:**
  - `200 OK` — Successful read, update, or delete
  - `201 Created` — Task successfully created
  - `400 Bad Request` — Invalid payload, missing required field, or malformed task ID
  - `404 Not Found` — No task exists for the requested `:id`
  - `500 Internal Server Error` — Unexpected server or database failure

---

## Planned API Endpoints & Specifications

Base Path: `/api/tasks` (example local origin: `http://localhost:5000/api/tasks`)

### 1. Create a Task (`POST /api/tasks`)
Creates a new to-do item and returns the persisted record with its generated ID.

- **Method & URL:** `POST /api/tasks`
- **Headers:** `Content-Type: application/json`
- **Request Body:**
  ```json
  {
    "title": "Submit API planning README",
    "description": "Include CRUD specs, schemas, and ID logic directly in README.md",
    "completed": false,
    "priority": "high",
    "dueDate": "2026-12-26"
  }
  ```
- **Expected Response (`201 Created`):**
  ```json
  {
    "message": "Task created successfully",
    "task": {
      "id": "6769b4e28f1a2c0012a4b901",
      "title": "Submit API planning README",
      "description": "Include CRUD specs, schemas, and ID logic directly in README.md",
      "completed": false,
      "priority": "high",
      "dueDate": "2026-12-26",
      "createdAt": "2026-12-24T00:00:00.000Z",
      "updatedAt": "2026-12-24T00:00:00.000Z"
    }
  }
  ```

### 2. Get All Tasks (`GET /api/tasks`)
Retrieves the list of tasks, optionally filtered by completion state, priority, or search text.

- **Method & URL:** `GET /api/tasks`
- **Optional Query Parameters:** `?completed=true|false`, `?priority=low|medium|high`, `?search=<keyword>`
- **Expected Response (`200 OK`):**
  ```json
  {
    "count": 1,
    "tasks": [
      {
        "id": "6769b4e28f1a2c0012a4b901",
        "title": "Submit API planning README",
        "description": "Include CRUD specs, schemas, and ID logic directly in README.md",
        "completed": false,
        "priority": "high",
        "dueDate": "2026-12-26",
        "createdAt": "2026-12-24T00:00:00.000Z",
        "updatedAt": "2026-12-24T00:00:00.000Z"
      }
    ]
  }
  ```

### 3. Get Single Task by ID (`GET /api/tasks/:id`)
Retrieves one task by its unique identifier.

- **Method & URL:** `GET /api/tasks/:id`
- **Path Parameter:** `id` — Unique task identifier
- **Expected Response (`200 OK`):**
  ```json
  {
    "task": {
      "id": "6769b4e28f1a2c0012a4b901",
      "title": "Submit API planning README",
      "description": "Include CRUD specs, schemas, and ID logic directly in README.md",
      "completed": false,
      "priority": "high",
      "dueDate": "2026-12-26",
      "createdAt": "2026-12-24T00:00:00.000Z",
      "updatedAt": "2026-12-24T00:00:00.000Z"
    }
  }
  ```
- **Error Responses:** `400 Bad Request` (invalid ID format), `404 Not Found` (ID not found)

### 4. Update a Task (`PUT /api/tasks/:id` & `PATCH /api/tasks/:id`)
Updates an existing task. Use `PATCH` for targeted partial updates (such as toggling `completed`) and `PUT` for full replacement of the task representation.

- **Methods & URLs:** `PUT /api/tasks/:id` | `PATCH /api/tasks/:id`
- **Path Parameter:** `id` — Unique task identifier
- **Request Body (`PATCH` — partial update example):**
  ```json
  {
    "completed": true
  }
  ```
- **Request Body (`PUT` — full replacement example):**
  ```json
  {
    "title": "Submit API planning README (final)",
    "description": "Verified all 9 rubric items",
    "completed": true,
    "priority": "high",
    "dueDate": "2026-12-26"
  }
  ```
- **Expected Response (`200 OK`):**
  ```json
  {
    "message": "Task updated successfully",
    "task": {
      "id": "6769b4e28f1a2c0012a4b901",
      "title": "Submit API planning README (final)",
      "description": "Verified all 9 rubric items",
      "completed": true,
      "priority": "high",
      "dueDate": "2026-12-26",
      "createdAt": "2026-12-24T00:00:00.000Z",
      "updatedAt": "2026-12-24T00:15:00.000Z"
    }
  }
  ```
- **Error Responses:** `400 Bad Request` (validation error or invalid ID), `404 Not Found`

### 5. Delete a Task (`DELETE /api/tasks/:id`)
Permanently removes a task by its unique identifier.

- **Method & URL:** `DELETE /api/tasks/:id`
- **Path Parameter:** `id` — Unique task identifier
- **Expected Response (`200 OK`):**
  ```json
  {
    "deleted": true,
    "id": "6769b4e28f1a2c0012a4b901"
  }
  ```
- **Error Responses:** `400 Bad Request` (invalid ID format), `404 Not Found`

---

## Request Body Structures & Validation Rules

| Field | Type | Required on `POST` | Required on `PUT` | Allowed on `PATCH` | Constraints / Defaults |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `title` | `string` | Yes | Yes | Yes | Non-empty trimmed string (e.g., 1–120 chars) |
| `description` | `string` | No | No | Yes | Optional text; defaults to `""` |
| `completed` | `boolean` | No | Yes | Yes | Defaults to `false` |
| `priority` | `string` | No | No | Yes | Enum: `"low"`, `"medium"`, `"high"`; default `"medium"` |
| `dueDate` | `string` | No | No | Yes | ISO date string (`YYYY-MM-DD`) or `null` |

---

## Unique Identifier Generation Logic

- **Primary Strategy (Database / Mongoose `ObjectId`):** When backed by MongoDB/Mongoose, each task receives a 12-byte BSON `ObjectId` (24-character hexadecimal string) generated automatically on insert. It combines a 4-byte Unix timestamp, a 5-byte random process/client value, and a 3-byte counter, giving collision resistance plus approximate creation ordering.
- **Alternative Strategy (UUID v4 / `crypto.randomUUID()`):** For stateless/in-memory prototypes or SQL stores without `ObjectId`, generate a 128-bit UUID v4 (`crypto.randomUUID()`) on the server during `POST /api/tasks`.
- **Client vs. Server Authority:** IDs are generated **server-side** (never trusted from client input) to prevent collisions and spoofing. Route middleware validates `:id` format before querying and returns `400` on malformed IDs or `404` when absent.

---

## CRUD Operations Overview

| CRUD Operation | HTTP Verb | Endpoint | Purpose in To-Do App |
| :--- | :--- | :--- | :--- |
| **Create** | `POST` | `/api/tasks` | Adds a new task from the React creation form |
| **Read (Collection)** | `GET` | `/api/tasks` | Loads all tasks (with optional filters) for the main list |
| **Read (Single)** | `GET` | `/api/tasks/:id` | Fetches details for editing, inspection, or deep linking |
| **Update** | `PUT` / `PATCH` | `/api/tasks/:id` | Edits task fields or toggles completion status |
| **Delete** | `DELETE` | `/api/tasks/:id` | Removes completed or unwanted tasks |

---

## Reasoning Behind Each Identified API

- **`POST /api/tasks`:** Separates creation from listing and returns `201 Created` with the canonical server record (including generated `id` and timestamps) so React can update state immediately.
- **`GET /api/tasks`:** Supports initial hydration and query-based filtering (`completed`, `search`) without introducing separate RPC endpoints like `/getCompletedTasks`.
- **`GET /api/tasks/:id`:** Enables direct item lookup and error handling (`404`) when a stale or bookmarked ID is requested.
- **`PUT /api/tasks/:id` and `PATCH /api/tasks/:id`:** Distinguishes full form saves (`PUT`) from lightweight checkbox toggles (`PATCH`), reducing accidental overwrites.
- **`DELETE /api/tasks/:id`:** Uses an explicit resource identifier so deletion is idempotent in intent and cleanly verifiable (`200` on removal, `404` if already gone).

---

## Potential Implementation Challenges

- **Malformed or Non-Existent IDs:** Unvalidated `:id` parameters can trigger unhandled cast errors (`500`) instead of clean `400`/`404` responses.
- **Partial vs. Full Update Ambiguity:** Clients sending incomplete bodies to `PUT` can accidentally wipe optional fields unless controllers enforce schema rules.
- **CORS & Environment Configuration:** Browser clients hosted on a separate origin require explicit `Access-Control-Allow-Origin` configuration and matching base URLs.
- **Validation Drift:** Frontend form checks and backend request validators must stay aligned on required fields, enums, and types.
- **Concurrency & Duplicate Submissions:** Rapid double-clicks on "Add Task" can create duplicate records unless buttons are disabled during requests or idempotency keys are used.

---

## Submission Packaging Notes

1. Place this `README.md` directly inside your task submission folder alongside your project files (do not rely solely on external links).
2. Compress the folder into `YourName_Task(number).zip` (excluding `node_modules/` and `.env`).
3. Upload the `.zip` archive and any deployed link on the submission portal.