# Frontend Technical Assessment  
**Position:** Frontend Engineer  
**Duration:** 60–90 minutes  

---

## 1. Objective

This assessment evaluates your ability to build a small frontend application with clean structure, proper state handling, and attention to user experience.

---

## 2. Requirements

Build a simple **User Dashboard** application.

### Data Source
Use the following API:
```

[https://jsonplaceholder.typicode.com/users](https://jsonplaceholder.typicode.com/users)

```

---

## 3. Features

### 3.1 User List
Display a list of users including:
- Name  
- Email  
- Company  

---

### 3.2 Search
- Implement search by user name  
- Apply input debounce (~300ms)

---

### 3.3 User Detail
- Clicking a user should display detailed information  
- You may use a modal, drawer, or separate section  

---

### 3.4 Loading and Error Handling
- Show a loading state while fetching data  
- Handle API errors gracefully  

---

## 4. Technical Guidelines

- Use React (functional components and hooks preferred)  
- You may use `fetch` or any HTTP client  
- Styling is optional (basic layout is sufficient)  
- Avoid overusing heavy libraries unless necessary  

---

## 5. Optional Enhancements

- Pagination or infinite scrolling  
- Data caching (avoid unnecessary refetching)  
- Responsive layout  
- Clear separation of concerns (components, hooks, services)  

## 6. Submission

Please provide:
- Source code (Git repository or archive)  
- Instructions to run the project locally  
