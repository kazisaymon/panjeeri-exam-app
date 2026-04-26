# পরীক্ষাকেন্দ্র (Exam Center)
#Live Demo :https://panjeeri-exam-app.vercel.app/login

A Bengali exam portal built with **Next.js**, **React**, **Redux Toolkit**, and **TailwindCSS**, following **Atomic Design** principles.

## 🚀 Features

- **Authentication** – Register & Login with name + email (Redux only, no backend)
- **Exam List** – Browse all available exams with stats
- **Exam Flow** – Take timed multiple-choice exams with live countdown
- **Results** – Instant score, percentage, grade, and per-question review
- **Responsive** – Works on mobile and desktop

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 |
| UI | React 18 |
| State | Redux Toolkit |
| Styling | TailwindCSS |
| Design | Atomic Design Pattern |

## 📁 Atomic Design Structure

```
src/components/
├── atoms/          # Button, Input, Label, Badge, ErrorMessage
├── molecules/      # FormField, QuestionOption, NavBar
├── organisms/      # LoginForm, RegisterForm, ExamCard, QuestionCard
├── templates/      # AuthTemplate, MainTemplate
```

## 🛠️ Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📱 Pages

| Route | Description |
|-------|-------------|
| `/login` | Login page |
| `/register` | Registration page |
| `/exams` | Exam list (protected) |
| `/exam/[id]` | Take an exam (protected) |
| `/result/[id]` | View results (protected) |

## 🗂️ Redux Store

- **authSlice** – `users[]`, `currentUser`, `isAuthenticated`
- **examSlice** – `exams[]` (dummy data), `results[]`, `currentExam`

## 📝 How to Use

1. Go to `/register` → Enter name and email
2. Go to `/login` → Enter the same name and email
3. Browse exams at `/exams`
4. Click an exam → Answer questions → Submit
5. View your score and review answers
