# Stack Underflow

Stack Underflow is a premium, frontend-only Q&A application built with React Native and Expo. It provides a modern, high-end user experience for browsing, asking, and answering technical questions.

## 🚀 Setup Instructions

### Prerequisites
- **Node.js**: v18 or newer.
- **Package Manager**: npm or yarn.
- **Expo Go** (Optional): Download on iOS/Android to test on a physical device.

### Installation & Run
1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd StackUnderflow
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Start the development server**:
    ```bash
    npm run start
    ```

4.  **View the application**:
    - Press **w** to open in your web browser.
    - Scan the QR code with **Expo Go** (Android) or **Camera** (iOS).

---

## 💡 My Approach

### 1. Modern UI/UX Architecture
Instead of a basic implementation, I prioritized a **Premium Design System**:
- **Custom Theme**: Implemented an iOS-inspired design system with vibrant tints, surface elevations, and full **Dark Mode** support.
- **Component-Driven**: Built reusable, high-fidelity components like `QuestionCard` (with status tracking) and a "threaded" `CommentItem`.
- **Navigation Polish**: Used a combination of Tab navigation and a custom Floating Action Button (FAB) for a responsive, "app-first" feel.

### 2. In-Memory State & Scale
Leveraged the **React Context API** to simulate a real-world data flow without a backend:
- `AuthContext`: Handles a mock authentication flow where any username/password combination allows entry.
- `StoreContext`: Manages the lifecycle of Questions and Comments, including filtering, posting, and real-time updates.

### 3. Clean & Modular Code
- **Custom SF Symbols Mapping**: Created a unified `IconSymbol` component that bridges iOS SF Symbols to Material Icons for cross-platform consistency.
- **File Structure**: Organized with a clear separation between routes (`app/`), business logic (`context/`), and presentation (`components/`).
- **Cleanup**: Removed all unused boilerplate files to deliver a lean, focused codebase.

---

## 🛠 Assumptions & Known Limitations

- **Data Persistence**: As requested, all data is stored in memory. Refreshing the application will reset it to the initial seeded mock data.
- **Mock Security**: The login flow is illustrative. While it requires both a username and password, it does not perform backend validation.
- **Ownership Logic**: "Editing" and "Status Changes" are strictly enforced based on the `userId` in the session.
- **Platform Specifics**: The UI is optimized for Mobile (iOS/Android) and Web, utilizing `KeyboardAvoidingView` and platform-specific safe area handling.

---

## ✅ Deliverables Met
- [x] **Login**: Functional mock login (accepts any credentials).
- [x] **Questions**: Create, browse, view details, and filter by status.
- [x] **Ownership**: Only authors can edit their questions or change their status.
- [x] **Discussions**: Threaded comment system with inline editing for authors.
- [x] **Clean Repository**: Exactly two commits (Setup & Final Implementation) with a clean file structure.
