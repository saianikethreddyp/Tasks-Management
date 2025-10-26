## 🚀 Live API Base URL (Backend Hosted on Render)
https://tasks-management-teso.onrender.com

---

### 🔐 User Authentication APIs

| Name    | Method | Route                                                            | Description                 |
|---------|--------|------------------------------------------------------------------|-----------------------------|
| Signup  | POST   | https://tasks-management-teso.onrender.com/users/signup         | Register a new user         |
| Login   | POST   | https://tasks-management-teso.onrender.com/users/login          | Login user & get token      |
| Logout  | POST   | https://tasks-management-teso.onrender.com/users/logout         | Logout user                 |
| Profile | GET    | https://tasks-management-teso.onrender.com/users/profile        | Get logged-in user details  |

---

### ✅ Task APIs (Protected Routes)

| Name     | Method | Route                                                                 | Description                     |
|----------|--------|------------------------------------------------------------------------|----------------------------------|
| Get Tasks| GET    | https://tasks-management-teso.onrender.com/tasks/get                  | Fetch all user tasks           |
| Insert   | POST   | https://tasks-management-teso.onrender.com/tasks/insert               | Create a new task              |
| Delete   | DELETE | https://tasks-management-teso.onrender.com/tasks/delete/:id           | Delete a task by ID           |

---

### 🔧 Note

These task routes require **JWT authentication**. Send your token in headers:
