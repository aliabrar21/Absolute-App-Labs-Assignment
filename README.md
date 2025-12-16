# React Role-Based Task Management System

##  Project Overview

This is a **Role-Based Task Management System** built using **React**. The application supports two roles: **Admin** and **User**. It allows admins to create and assign tasks to users, while users can view and complete the tasks assigned to them. All data is stored using **localStorage**


---
## Github and live URLs
- GitHub : https://github.com/aliabrar21/Absolute-App-Labs-Assignment
- Frontend : https://absolute-app-labs-assignment.vercel.app/

----
##  Features

###  Authentication

* Login using **Username & Password**
* Role selection: **Admin / User**
* Role-based redirection after login

### Admin Features

* Create tasks (To-Do items)
* Assign tasks to users
* View all tasks
* Drag & Drop tasks to reassign users

### User Features

* View only tasks assigned to them
* Mark tasks as **Completed**

### Storage

* Users and tasks are stored in **localStorage**

```

## Technologies Used

* React
* Context API (Authentication)
* react-dnd (Drag & Drop)
* HTML5 Backend
* CSS
* localStorage

## Default Login Credentials

### Admin

```
Username: admin
Password: admin123
Role: Admin
```

### Users

```
Username: user1 | user2
Password: user123
Role: User
```

## Start the project:

```
npm start
```

## Open browser:

```
http://localhost:3000
```

## Key Concepts Used

* React Hooks (`useState`, `useEffect`, `useContext`)
* Role-based conditional rendering
* Drag and Drop using `react-dnd`
* State synchronization with localStorage
