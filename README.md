This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.



## VENDOR DASHBOARD

# Next.js Multi-Step Signup Application 

http://localhost:3000/auth/signup

A modern, responsive multi-step signup form built with Next.js 14, featuring the new App Router, SHADCN UI components, and a scalable folder structure for enterprise applications.

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have the following installed on your system:

- **Node.js 18.18 or later** - [Download Node.js](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn** - Package manager
- **Git** - [Download Git](https://git-scm.com/downloads)
- A modern code editor like **Visual Studio Code**

### Installation & Setup

1. **Clone the repository:**

git clone https://github.com/your-username/nextjs-multi-step-signup.git
cd nextjs-multi-step-signup

2. **Install dependencies:**
npm install

or
yarn install

3. **Install SHADCN UI components:**
npx shadcn-ui@latest add button input card label textarea select checkbox badge scroll-area

4. **Run the development server:**
npm run dev

or
yarn dev

5. **Open your browser and navigate to:**
http://localhost:3000


---

## 🏗️ Understanding Next.js 14 & App Router

### What is Next.js?

Next.js is a powerful React framework that provides production-ready features out of the box. It's designed to make building full-stack web applications simple and efficient.

### Key Features & Capabilities

**🔥 App Router (Next.js 14)**
- **File-system based routing**: URLs are determined by your folder structure
- **Server Components**: Components that render on the server for better performance
- **Client Components**: Interactive components that run in the browser
- **Automatic code splitting**: Only loads necessary code for each page
- **Built-in optimizations**: Image optimization, font optimization, and more

**📁 How Routing Works**
- Each folder in the `app` directory represents a route segment
- `page.js` files make routes publicly accessible
- `layout.js` files create shared UI between routes
- Special files like `loading.js`, `error.js` provide enhanced UX

**🎯 Server vs Client Components**
- **Server Components** (default): Render on server, better for SEO and performance
- **Client Components**: Use `'use client'` directive, handle user interactions
- Automatic optimization between server and client rendering

---

## 📂 Project Structure & Architecture

### Current Folder Structure

src/
├── app/ # Next.js App Router directory
│ ├── auth/ # Authentication related pages
│ │ └── signup/ # Multi-step signup flow
│ │ └── page.js # Main signup page
│ └── dashboard/ # Dashboard pages (future)
├── components/ # Reusable UI components
│ ├── ui/ # SHADCN UI components
│ │ ├── button/
│ │ ├── card/
│ │ ├── form/
│ │ ├── input/
│ │ └── progress/
│ ├── forms/ # Form-specific components
│ │ ├── signup/ # Signup form components
│ │ │ ├── SignupForm.js # Main form container
│ │ │ └── StepIndicator.js # Progress indicator
│ │ └── steps/ # Individual form steps
│ │ ├── MobileStep.js # Step 1: Mobile number
│ │ ├── OTPStep.js # Step 2: OTP verification
│ │ ├── PasswordStep.js # Step 3: Password creation
│ │ ├── BusinessDetailsStep.js # Step 4: Business info
│ │ ├── TermsStep.js # Step 5: Terms & conditions
│ │ └── PreviewStep.js # Step 6: Review & submit
│ ├── layout/ # Layout components
│ │ ├── header/ # Header components
│ │ ├── footer/ # Footer components
│ │ └── sidebar/ # Sidebar navigation
│ └── common/ # Shared components
├── hooks/ # Custom React hooks
│ ├── useSignupForm.js # Signup form state management
│ └── useTimer.js # OTP timer functionality
├── lib/ # Utility libraries
│ ├── utils/ # Utility functions
│ │ ├── validation.js # Form validation logic
│ │ └── api.js # API communication
│ ├── validations/ # Validation schemas
│ └── constants/ # Application constants
│ └── signup.js # Signup related constants
├── store/ # State management
└── styles/ # Global styles and themes
└── globals.css # Global CSS with Tailwind


### Architecture Principles

**🏛️ Separation of Concerns**
- **Components**: Reusable UI elements
- **Hooks**: Business logic and state management
- **Utils**: Pure functions and helpers
- **Constants**: Application-wide constants

**🔄 Component Hierarchy**
- **Pages**: Route-level components
- **Layout**: Shared UI structure
- **Forms**: Complex form logic
- **UI**: Basic reusable components

---

## 🛣️ Roadmap & Future Development

### Current Implementation
✅ **Sign-up Flow** - Multi-step form with validation  
✅ **Responsive Design** - Mobile-first approach  
✅ **Component Architecture** - Scalable folder structure  

### Planned Features

#### 1. **Header Component**
components/layout/header/
├── Header.js # Main header component
├── UserMenu.js # User dropdown menu
├── Logo.js # Company logo
└── Navigation.js # Main navigation links


#### 2. **Dashboard Layout**
app/dashboard/
├── layout.js # Dashboard layout with sidebar
├── page.js # Dashboard home page
├── profile/
│ └── page.js # User profile page
├── documents/
│ └── page.js # Document management
└── grievances/
└── page.js # Grievances management


#### 3. **Post-Signup Flows**

**Document Upload Flow**
components/forms/documents/
├── DocumentUploadForm.js # Main document form
├── FileUploader.js # Drag & drop uploader
├── DocumentPreview.js # File preview component
└── DocumentList.js # Uploaded documents list


**Business Profile Setup**
components/forms/business-profile/
├── BusinessProfileForm.js # Business details form
├── CompanyInfo.js # Company information
├── BankDetails.js # Banking information
└── ContactInfo.js # Contact details


#### 4. **Sidebar Navigation**
components/layout/sidebar/
├── Sidebar.js # Main sidebar component
├── SidebarItem.js # Individual nav items
├── SidebarSection.js # Grouped nav sections
└── MobileSidebar.js # Mobile responsive sidebar


#### 5. **Footer Component**
components/layout/footer/
├── Footer.js # Main footer
├── FooterLinks.js # Footer navigation
├── SocialLinks.js # Social media links
└── Copyright.js # Copyright information


### Implementation Guidelines

**Adding New Pages:**
1. Create folder in `app/` directory
2. Add `page.js` for the route
3. Add `layout.js` for shared UI (optional)
4. Create components in `components/` directory

**Adding New Components:**
1. Create component in appropriate subfolder
2. Follow naming convention (PascalCase)
3. Export from index.js if multiple components
4. Add to Storybook for documentation (future)

**Adding New API Routes:**
1. Create `route.js` in `app/api/` directory
2. Export named functions (GET, POST, etc.)
3. Handle errors appropriately
4. Add authentication middleware


## BRANCH
1. The main will be our Production branch.
2. There will be two other branches: Test and Develop.
3. Develop --> Test --> Main
4. For Development base branch will be Develop.